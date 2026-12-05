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
