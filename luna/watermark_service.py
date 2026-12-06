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


FONT = {
    "Poppins": "Poppins-Bold.ttf",
    "Poppins ExtraBold": "Poppins-ExtraBold.ttf",
    "Montserrat": "Montserrat-Bold.ttf",
    "Anton": "Anton-Regular.ttf",
    "Bebas Neue": "BebasNeue-Regular.ttf",
    "Archivo Black": "ArchivoBlack-Regular.ttf",
}


def _font(name: str) -> str:
    file = FONT.get(name or "", FONT["Poppins"])
    path = os.path.join(os.path.dirname(__file__), "assets", "fonts", file)
    if not os.path.isfile(path):
        path = os.path.join(os.path.dirname(__file__), "assets", "fonts", FONT["Poppins"])
    return path.replace("\\", "/").replace(":", "\\:")


def _warna(value: str, fallback: str) -> str:
    v = (value or "").strip()
    return v if re.fullmatch(r"#[0-9a-fA-F]{6}", v) else fallback


def terapkan(project_id: str, video_path: str) -> bool:
    layers = muat(project_id)
    if not layers or not os.path.isfile(video_path):
        return False

    W, H, durasi = _probe(video_path)
    ffmpeg = getattr(ffmpeg_setup, "FFMPEG", None) or shutil.which("ffmpeg") or "ffmpeg"

    gambar = []
    for layer in layers:
        if str(layer.get("kind") or "") == "text":
            continue
        path = path_gambar(project_id, str(layer.get("id") or ""))
        if path:
            gambar.append((layer, path))
    if not gambar and not any(str(l.get("kind") or "") == "text" for l in layers):
        return False

    cmd = [ffmpeg, "-hide_banner", "-loglevel", "error", "-y", "-i", video_path]
    for _, img in gambar:
        cmd += ["-loop", "1", "-t", str(max(durasi, 1)), "-i", img]

    filters = []
    base = "0:v"
    indeks_gambar = {id(layer): i for i, (layer, _) in enumerate(gambar, start=1)}

    for layer in layers:
        if str(layer.get("kind") or "") == "text":
            teks = str(layer.get("text") or "").strip()
            if layer.get("uppercase"):
                teks = teks.upper()
            if not teks:
                continue
            temp = os.path.join(_assets(project_id), f"text_{uuid.uuid4().hex[:10]}.txt")
            with open(temp, "w", encoding="utf-8") as fh:
                fh.write(teks)
            font = _font(str(layer.get("font") or ""))
            ukuran = max(6, int(W * max(0.005, min(1.0, float(layer.get("size", 0.06))))))
            warna = _warna(str(layer.get("color") or ""), "#FFFFFF") + "@" + str(
                max(0.05, min(1.0, float(layer.get("opacity", 1)))))
            stroke = max(0, int(float(layer.get("stroke", 0))))
            stroke_color = _warna(str(layer.get("strokeColor") or ""), "#000000").lstrip("#")
            x = int(max(0, min(1, float(layer.get("x", 0.5)))) * W)
            y = int(max(0, min(1, float(layer.get("y", 0.12)))) * H)
            op = max(0.05, min(1.0, float(layer.get("opacity", 1))))
            teksfile = temp.replace(chr(92), "/").replace(":", chr(92) + ":")
            if str(layer.get("style") or "") == "viral":
                garis = [g for g in teks.split("\n") if g.strip()]
                if not garis:
                    continue
                tepi = max(6, int(ukuran * 0.22))
                dalam = max(3, tepi - 4)
                xpos = "x=(w-text_w)/2"
                ypos = f"y={y}-text_h/2"
                enable = ""
                if layer.get("start") not in (None, "") or layer.get("end") not in (None, ""):
                    a = float(layer.get("start") or 0)
                    b = float(layer.get("end") or 99999)
                    enable = f":enable='between(t,{a},{b})'"
                tag = len(filters)
                filters.append(
                    f"[{base}]drawtext=fontfile='{font}':textfile='{teksfile}':fontsize={ukuran}"
                    f":fontcolor=black@0:borderw=0:box=1:boxcolor=#FFD400@1:boxborderw={tepi}:{xpos}:{ypos}{enable}[vk1{tag}]"
                )
                filters.append(
                    f"[vk1{tag}]drawtext=fontfile='{font}':textfile='{teksfile}':fontsize={ukuran}"
                    f":fontcolor=black@0:borderw=0:box=1:boxcolor=#0A0A0A@0.82:boxborderw={dalam}:{xpos}:{ypos}{enable}[vk2{tag}]"
                )
                base = f"vk2{tag}"
                tinggi_baris = int(ukuran * 1.08)
                for i, baris in enumerate(garis):
                    warna_baris = (
                        _warna(str(layer.get("line2Color") or ""), "#FFD400")
                        if i == 1 else _warna(str(layer.get("color") or ""), "#FFFFFF")
                    ) + "@" + str(op)
                    file_baris = os.path.join(
                        _assets(project_id), f"baris_{uuid.uuid4().hex[:10]}.txt"
                    )
                    with open(file_baris, "w", encoding="utf-8") as fh:
                        fh.write(baris)
                    fb = file_baris.replace(chr(92), "/").replace(":", chr(92) + ":")
                    label = f"outtext{len(filters)}"
                    filters.append(
                        f"[{base}]drawtext=fontfile='{font}':textfile='{fb}':fontsize={ukuran}"
                        f":fontcolor={warna_baris}:borderw={stroke}:bordercolor=0x{stroke_color}"
                        f":{xpos}:y={y + i * tinggi_baris}-text_h/2{enable}[{label}]"
                    )
                    base = label
                continue
            bagian = [
                f"fontfile='{font}'",
                f"textfile='{teksfile}'",
                f"fontsize={ukuran}",
                f"fontcolor={warna}",
                f"borderw={stroke}",
                f"bordercolor=0x{stroke_color}",
                f"x={x}-text_w/2",
                f"y={y}-text_h/2",
            ]
            if layer.get("box"):
                bagian += ["box=1", "boxcolor=white@0.85", "boxborderw=8"]
            if layer.get("start") not in (None, "") or layer.get("end") not in (None, ""):
                a = float(layer.get("start") or 0)
                b = float(layer.get("end") or 99999)
                bagian += [f"enable='between(t,{a},{b})'"]
            filters.append(f"[{base}]drawtext={':'.join(bagian)}[outtext{len(filters)}]")
            base = f"outtext{len(filters)-1}"
            continue

        nomor = indeks_gambar.get(id(layer))
        if not nomor:
            continue
        latar = bool(layer.get("background") or layer.get("frame"))
        op = max(0.05, min(1.0, float(layer.get("opacity", 1))))
        if latar:
            skala = f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}"
        else:
            lebar = max(8, int(W * max(0.02, min(1.0, float(layer.get("size", 0.18))))))
            skala = f"scale={lebar}:-2"
        filters.append(f"[{nomor}:v]{skala},format=rgba,colorchannelmixer=aa={op}[lm{nomor}]")
        if latar:
            xexpr, yexpr = "0", "0"
        else:
            cx = int(float(layer.get("x", 0.5)) * W)
            cy = int(float(layer.get("y", 0.12)) * H)
            xexpr = f"{cx}-w/2" + ("+10*sin(2*PI*t/6)" if layer.get("animated") else "")
            yexpr = f"{cy}-h/2"
        enable = ""
        if layer.get("start") or layer.get("end"):
            a = float(layer.get("start") or 0)
            b = float(layer.get("end") or durasi or 9999)
            enable = f":enable='between(t,{a},{b})'"
        filters.append(f"[{base}][lm{nomor}]overlay=x='{xexpr}':y='{yexpr}'{enable}[out{nomor}]")
        base = f"out{nomor}"

    tmp = video_path + ".wm.mp4"
    cmd += ["-filter_complex", ";".join(filters), "-map", f"[{base}]", "-map", "0:a?",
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
