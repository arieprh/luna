"""Fitur tambahan Studio (fork arieprh): template overlay + generator thumbnail."""
import json
import os
import re
import shutil
import subprocess
import tempfile
import time
import uuid
from typing import Any, Dict, List, Optional

from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from pydantic import BaseModel

from . import ffmpeg_setup, studio_service, watermark_service

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TPL_DIR = os.path.join(BASE_DIR, "studio_templates")
router = APIRouter()


def _folder(pid: str) -> Optional[str]:
    found = studio_service.find_studio_project(pid)
    return found[1] if found else None


def _slug(name: str) -> str:
    s = re.sub(r"[^a-zA-Z0-9_-]+", "-", (name or "").strip()).strip("-")
    return s[:60] or "template"


def _tpl_dir(name: str) -> str:
    return os.path.join(TPL_DIR, _slug(name))


def _index_path() -> str:
    return os.path.join(TPL_DIR, "index.json")


def _load_index() -> List[Dict[str, Any]]:
    try:
        with open(_index_path(), encoding="utf-8") as fh:
            data = json.load(fh)
        return data if isinstance(data, list) else []
    except Exception:
        return []


def _save_index(items: List[Dict[str, Any]]) -> None:
    os.makedirs(TPL_DIR, exist_ok=True)
    with open(_index_path(), "w", encoding="utf-8") as fh:
        json.dump(items, fh, ensure_ascii=False, indent=1)


class TemplateIn(BaseModel):
    name: str
    project_id: str


class ApplyTemplateIn(BaseModel):
    name: str
    project_id: str


class ThumbnailIn(BaseModel):
    time: float = 1.0
    text: str = ""
    font: str = "Anton"
    size: float = 0.08
    color: str = "#FFFFFF"
    stroke: int = 0
    strokeColor: str = "#000000"
    box: bool = False
    y: float = 0.08
    align: str = "center"
    aspect: str = "9:16"


@router.get("/api/templates")
def daftar_template():
    return {"templates": _load_index()}


@router.post("/api/templates")
def simpan_template(body: TemplateIn):
    pid = body.project_id
    if not _folder(pid):
        raise HTTPException(status_code=404, detail="Project tidak ditemukan")
    layers = watermark_service.muat(pid)
    if not layers:
        raise HTTPException(status_code=400, detail="Belum ada logo/teks untuk disimpan")
    tpl = _tpl_dir(body.name)
    os.makedirs(tpl, exist_ok=True)
    hasil = []
    for layer in layers:
        item = dict(layer)
        kind = str(item.get("kind") or "")
        if kind != "text":
            src = watermark_service.path_gambar(pid, str(item.get("id") or ""))
            if not src:
                continue
            ext = os.path.splitext(src)[1].lower() or ".png"
            nama = uuid.uuid4().hex[:10] + ext
            shutil.copyfile(src, os.path.join(tpl, nama))
            item.pop("id", None)
            item.pop("url", None)
            item["asset"] = nama
        hasil.append(item)
    with open(os.path.join(tpl, "layers.json"), "w", encoding="utf-8") as fh:
        json.dump(hasil, fh, ensure_ascii=False, indent=1)
    index = [x for x in _load_index() if x.get("name") != body.name]
    index.append({"name": body.name, "count": len(hasil), "saved_at": int(time.time())})
    _save_index(index)
    return {"ok": True, "name": body.name, "count": len(hasil)}


@router.delete("/api/templates/{name}")
def hapus_template(name: str):
    tpl = _tpl_dir(name)
    shutil.rmtree(tpl, ignore_errors=True)
    _save_index([x for x in _load_index() if x.get("name") != name])
    return {"ok": True}


@router.post("/api/templates/apply")
def pakai_template(body: ApplyTemplateIn):
    project_id = body.project_id
    if not _folder(project_id):
        raise HTTPException(status_code=404, detail="Project tidak ditemukan")
    tpl = _tpl_dir(body.name)
    path = os.path.join(tpl, "layers.json")
    if not os.path.isfile(path):
        raise HTTPException(status_code=404, detail="Template tidak ditemukan")
    with open(path, encoding="utf-8") as fh:
        layers = json.load(fh)
    hasil = []
    for layer in layers:
        item = dict(layer)
        aset = item.pop("asset", None)
        if aset:
            src = os.path.join(tpl, aset)
            if not os.path.isfile(src):
                continue
            res, err = watermark_service.simpan_gambar(project_id, aset, src, os.path.getsize(src))
            if err or not res:
                continue
            item["id"] = res["id"]
            item["url"] = res["url"]
        hasil.append(item)
    watermark_service.simpan(project_id, hasil)
    return {"ok": True, "layers": hasil}


def _video_proyek(pid: str) -> Optional[str]:
    found = studio_service.find_studio_project(pid)
    if not found:
        return None
    proj, folder = found
    for f in proj.get("files") or []:
        if f.get("type") == "video" and os.path.isfile(f.get("file_path") or ""):
            return f["file_path"]
    for root, _, files in os.walk(folder):
        for name in files:
            if name.lower().endswith((".mp4", ".mov", ".mkv", ".webm")):
                return os.path.join(root, name)
    return None


@router.post("/api/studio/{project_id}/thumbnail")
def buat_thumbnail(project_id: str, body: ThumbnailIn):
    folder = _folder(project_id)
    video = _video_proyek(project_id)
    if not folder or not video:
        raise HTTPException(status_code=404, detail="Video project tidak ditemukan")
    ffmpeg = getattr(ffmpeg_setup, "FFMPEG", None) or shutil.which("ffmpeg") or "ffmpeg"
    teks = (body.text or "").strip() or "THUMBNAIL"
    tf = os.path.join(folder, f".thumb_{uuid.uuid4().hex[:8]}.txt")
    with open(tf, "w", encoding="utf-8") as fh:
        fh.write(teks)
    name = f"thumbnail_{int(time.time())}.jpg"
    out = os.path.join(folder, name)
    font = watermark_service._font(body.font)
    warna = body.color if re.fullmatch(r"#[0-9a-fA-F]{6}", body.color or "") else "#FFFFFF"
    stroke_color = body.strokeColor if re.fullmatch(r"#[0-9a-fA-F]{6}", body.strokeColor or "") else "#000000"
    ukuran = max(12, int(1080 * max(0.02, min(0.2, float(body.size)))))
    if str(body.aspect) == "9:16":
        skala = "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920"
    else:
        skala = "scale=1080:-2"
    y = max(0.0, min(1.0, float(body.y)))
    align = str(body.align or "center")
    if align == "left":
        x = "x=w*0.06"
    elif align == "right":
        x = "x=w-text_w-w*0.06"
    else:
        x = "x=(w-text_w)/2"
    vf = f"{skala},drawtext=fontfile='{font}':textfile='{tf.replace(chr(92), '/').replace(':', chr(92)+':')}'"
    vf += f":fontsize={ukuran}:fontcolor={warna}@1:borderw={int(body.stroke)}:bordercolor=0x{stroke_color.lstrip('#')}"
    vf += f":{x}:y=(h-text_h)*{y}"
    if body.box:
        vf += ":box=1:boxcolor=white@0.86:boxborderw=18"
    cmd = [ffmpeg, "-hide_banner", "-loglevel", "error", "-y", "-ss", str(max(0, body.time)),
           "-i", video, "-frames:v", "1", "-vf", vf, "-q:v", "2", out]
    try:
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=180)
        if r.returncode != 0 or not os.path.isfile(out):
            raise HTTPException(status_code=500, detail=(r.stderr or "Gagal membuat thumbnail")[:200])
    finally:
        if os.path.exists(tf):
            os.remove(tf)
    return {"ok": True, "name": name, "url": f"/api/studio/{project_id}/thumbnail-file/{name}"}


@router.get("/api/studio/{project_id}/thumbnail-file/{name}")
def ambil_thumbnail(project_id: str, name: str):
    folder = _folder(project_id)
    if not folder:
        raise HTTPException(status_code=404, detail="Project tidak ditemukan")
    aman = os.path.basename(name)
    path = os.path.join(folder, aman)
    if not re.fullmatch(r"thumbnail_\d+\.jpg", aman) or not os.path.isfile(path):
        raise HTTPException(status_code=404, detail="Thumbnail tidak ditemukan")
    return FileResponse(path, media_type="image/jpeg")

class SocialIn(BaseModel):
    title: str = ""
    caption: str = ""


@router.post("/api/studio/{project_id}/social")
def buat_social(project_id: str, body: SocialIn):
    found = studio_service.find_studio_project(project_id)
    if not found:
        raise HTTPException(status_code=404, detail="Project tidak ditemukan")
    proj, _ = found
    files = proj.get("files") or []
    judul = body.title.strip() or (files[0].get("title") if files else "") or proj.get("workspace_name") or ""
    ket = body.caption.strip() or (files[0].get("caption") if files else "") or ""
    prompt = (
        "Kamu editor media sosial Indonesia. Buat teks posting untuk klip video pendek berikut.\n"
        f"Judul klip: {judul}\nRingkasan: {ket}\n\n"
        "Balas HANYA JSON dengan kunci: instagram_caption, tiktok_caption, youtube_title (maks 100 karakter), "
        "youtube_description, hashtags (array 3-6 tag). Bahasa Indonesia, natural, tidak clickbait berlebihan. "
        "youtube_title harus menyertakan #Shorts di akhir."
    )
    try:
        from .clipper.llm import call_llm
        raw = call_llm(prompt) or ""
    except Exception as e:  # noqa: BLE001
        raise HTTPException(status_code=502, detail=f"AI gagal: {e}") from None
    text = raw.strip()
    if "```" in text:
        text = re.sub(r"```[a-zA-Z]*", "", text).replace("```", "").strip()
    try:
        data = json.loads(text[text.index("{") : text.rindex("}") + 1])
    except Exception:
        raise HTTPException(status_code=502, detail="Jawaban AI bukan JSON yang valid") from None
    return {"ok": True, "data": data, "title": judul}
