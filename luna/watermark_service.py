"""Watermark/logo overlay layers for Luna Studio (fork arieprh).

Layers disimpan per project di studio_assets/watermarks.json dan diterapkan
saat ekspor, setelah render asli selesai.
"""
import hashlib
import json
import os
import re
import shutil
import subprocess
import uuid
from typing import Any, Dict, List, Optional, Tuple

from . import ffmpeg_setup, studio_service, vault_service

MAX_IMAGE_BYTES = 30 * 1024 * 1024
EXTENSII = {".png", ".jpg", ".jpeg", ".webp"}


def _folder(project_id: str):
    found = studio_service.find_studio_project(project_id)
    return found[1] if found else None


def _assets(project_id: str) -> Optional[str]:
    folder = _folder(project_id)
    if not folder:
        return None
    path = os.path.join(folder, studio_service.STUDIO_ASSETS_DIR, "watermarks")
    os.makedirs(path, exist_ok=True)
    return path


def _config_path(project_id: str) -> Optional[str]:
    folder = _folder(project_id)
    if not folder:
        return None
    return os.path.join(folder, studio_service.STUDIO_ASSETS_DIR, "watermarks.json")


def simpan_gambar(project_id: str, nama: str, upload_path: str, ukuran: int) -> Tuple[Optional[Dict[str, Any]], Optional[str]]:
    ext = os.path.splitext(os.path.basename(nama or ""))[1].lower()
    if ext not in EXTENSII:
        return None, "Format harus PNG, JPG, atau WEBP"
    if ukuran <= 0 or ukuran > MAX_IMAGE_BYTES:
        return None, "Ukuran gambar maksimal 30 MB"
    assets = _assets(project_id)
    if not assets:
        return None, "Project tidak ditemukan"
    name = uuid.uuid4().hex[:12] + ext
    target = os.path.join(assets, name)
    shutil.copyfile(upload_path, target)
    return {
        "id": name,
        "name": os.path.basename(nama),
        "url": f"/api/studio/{project_id}/watermark/{name}",
    }, None


def path_gambar(project_id: str, name: str) -> Optional[str]:
    assets = _assets(project_id)
    if not assets:
        return None
    aman = os.path.basename(name)
    if not re.fullmatch(r"[a-zA-Z0-9_-]+\.(png|jpg|jpeg|webp)", aman):
        return None
    path = os.path.join(assets, aman)
    return path if os.path.isfile(path) else None


def muat(project_id: str) -> List[Dict[str, Any]]:
    path = _config_path(project_id)
    if not path or not os.path.isfile(path):
        return []
    try:
        data = json.loads(open(path, encoding="utf-8").read())
        return data if isinstance(data, list) else []
    except Exception:
        return []


def simpan(project_id: str, layers: List[Dict[str, Any]]) -> Tuple[bool, Optional[str]]:
    path = _config_path(project_id)
    if not path:
        return False, "Project tidak ditemukan"
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(layers, fh, ensure_ascii=False, indent=1)
    _hapus_cache(project_id)
    return True, None


def _hapus_cache(project_id: str) -> None:
    folder = _folder(project_id)
    if not folder:
        return
    ekspor = os.path.join(folder, studio_service.STUDIO_EXPORTS_DIR)
    if not os.path.isdir(ekspor):
        return
    for name in os.listdir(ekspor):
        if name.endswith(".cache.json"):
            try:
                os.remove(os.path.join(ekspor, name))
            except OSError:
                pass


def _probe(path: str) -> Tuple[int, int, float]:
    ffprobe = shutil.which("ffprobe") or "ffprobe"
    try:
        r = subprocess.run(
            [ffprobe, "-v", "error", "-select_streams", "v:0",
             "-show_entries", "stream=width,height,duration", "-of", "json", path],
            capture_output=True, text=True, timeout=60,
        )
        stream = json.loads(r.stdout)["streams"][0]
        return int(stream.get("width") or 1080), int(stream.get("height") or 1920), float(stream.get("duration") or 0)
    except Exception:
        return 1080, 1920, 0.0


def terapkan(project_id: str, video_path: str) -> bool:
    layers = muat(project_id)
    if not layers or not os.path.isfile(video_path):
        return False
    gambar = []
    for layer in layers:
        p = path_gambar(project_id, str(layer.get("id") or ""))
        if p:
            gambar.append((layer, p))
    if not gambar:
        return False

    W, H, durasi = _probe(video_path)
    ffmpeg = getattr(ffmpeg_setup, "FFMPEG", None) or shutil.which("ffmpeg") or "ffmpeg"
    cmd = [ffmpeg, "-hide_banner", "-loglevel", "error", "-y", "-i", video_path]
    for _, img in gambar:
        cmd += ["-loop", "1", "-t", str(max(durasi, 1)), "-i", img]

    filters = []
    base = "0:v"
    bingkai = next(
        ((i, layer, img) for i, (layer, img) in enumerate(gambar, start=1)
         if layer.get("mode") == "frame" or layer.get("frame")),
        None,
    )
    if bingkai:
        nomor, _, _ = bingkai
        filters.append(
            f"[{nomor}:v]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}[latar]"
        )
        vw, vh = int(W * 0.78), int(H * 0.78)
        filters.append(
            f"[0:v]scale={vw}:{vh}:force_original_aspect_ratio=decrease[vidtengah]"
        )
        filters.append("[latar][vidtengah]overlay=(W-w)/2:(H-h)/2[base]")
        base = "base"

    for i, (layer, _) in enumerate(gambar, start=1):
        if bingkai and i == bingkai[0]:
            continue
        latar = bool(layer.get("background")) or bool(layer.get("frame"))
        op = max(0.05, min(1.0, float(layer.get("opacity", 1))))
        if latar:
            skala = f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}"
        else:
            lebar = max(8, int(W * max(0.02, min(1.0, float(layer.get("size", 0.18))))))
            skala = f"scale={lebar}:-2"
        filters.append(f"[{i}:v]{skala},format=rgba,colorchannelmixer=aa={op}[lm{i}]")
        if latar:
            xexpr, yexpr = "0", "0"
        else:
            x = int(float(layer.get("x", 0.5)) * W - W * max(0.02, min(1.0, float(layer.get("size", 0.18)))) / 2)
            y = int(float(layer.get("y", 0.12)) * H)
            xexpr = f"{x}+10*sin(2*PI*t/6)" if layer.get("animated") else str(x)
            yexpr = str(y)
        enable = ""
        if layer.get("start") or layer.get("end"):
            a = float(layer.get("start") or 0)
            b = float(layer.get("end") or durasi or 9999)
            enable = f":enable='between(t,{a},{b})'"
        filters.append(f"[{base}][lm{i}]overlay=x='{xexpr}':y='{yexpr}'{enable}[out{i}]")
        base = f"out{i}"

    tmp = video_path + ".wm.mp4"
    cmd += ["-filter_complex", ";".join(filters), "-map", f"[{base}]",
            "-c:a", "copy", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", tmp]
    try:
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=900)
        if r.returncode != 0 or not os.path.isfile(tmp) or os.path.getsize(tmp) < 1000:
            return False
        os.replace(tmp, video_path)
        return True
    except Exception:
        if os.path.exists(tmp):
            try:
                os.remove(tmp)
            except OSError:
                pass
        return False
