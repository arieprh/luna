"""Ambil cookies YouTube dari profil browser yang sudah login (via yt-dlp).

Dipakai oleh endpoint /api/settings/cookies-from-browser. File yang dihasilkan
tetap cookies.txt di root aplikasi dan tidak pernah dicetak ke log.
"""
import os
import subprocess
import sys
from typing import Any, Dict

from .cookies import inspect_cookies_file

BROWSER_UTAMA = ("chrome", "chromium", "edge", "firefox", "brave", "opera", "vivaldi")
URL_UJI = "https://www.youtube.com/"


def ambil(browser: str, base_dir: str, profile: str = "") -> Dict[str, Any]:
    name = (browser or "").strip().lower()
    if name not in BROWSER_UTAMA:
        return {
            "ok": False,
            "message": "Browser tidak dikenal. Pilih: " + ", ".join(BROWSER_UTAMA),
        }

    target = os.path.join(base_dir, "cookies.txt")
    sumber = f"{name}:{profile.strip()}" if profile.strip() else name
    cmd = [
        sys.executable, "-m", "yt_dlp",
        "--cookies-from-browser", sumber,
        "--cookies", target,
        "--skip-download",
        "--no-warnings",
        URL_UJI,
    ]
    try:
        proc = subprocess.run(cmd, capture_output=True, text=True, timeout=150)
    except subprocess.TimeoutExpired:
        return {"ok": False, "message": "yt-dlp timeout saat membaca profil browser."}
    except Exception as e:  # noqa: BLE001
        return {"ok": False, "message": f"Gagal menjalankan yt-dlp: {type(e).__name__}"}

    info = inspect_cookies_file(target)
    if proc.returncode != 0 and not info.get("has_youtube_auth"):
        pesan = (proc.stderr or proc.stdout or "").strip().splitlines()
        ringkas = pesan[-1][:220] if pesan else "yt-dlp gagal"
        if "Could not copy" in ringkas or "copy" in ringkas.lower():
            ringkas = ("Database cookie masih terkunci. Tutup browser sepenuhnya "
                       "(termasuk proses background), lalu coba lagi. Atau ekspor "
                       "dengan ekstensi lalu tempel di panel ini.")
        elif "decrypt" in ringkas.lower():
            ringkas = ("Cookie browser terenkripsi dan tidak bisa dibuka otomatis di sini. "
                       "Pakai ekstensi Get cookies.txt LOCALLY, lalu tempel di panel ini.")
        return {
            "ok": False,
            "browser": name,
            "message": f"Tidak bisa membaca cookies {name}: {ringkas}",
        }
    if not info.get("has_youtube_auth"):
        return {
            "ok": False,
            "browser": name,
            "message": (
                f"Cookies {name} terbaca, tapi tidak ada cookie login YouTube. "
                "Pastikan sudah login dan umur terverifikasi, lalu coba lagi."
            ),
        }
    return {
        "ok": True,
        "browser": name,
        "has_youtube_auth": True,
        "message": (
            f"Cookies dari {name} tersimpan. Akun YouTube terdeteksi. "
            "Coba lagi video yang 18+."
        ),
    }


def simpan_teks(text: str, base_dir: str) -> Dict[str, Any]:
    isi = (text or "").strip()
    if not isi:
        return {"ok": False, "message": "Tempel isi cookies.txt dulu."}
    if "Netscape HTTP Cookie File" not in isi and "\t" not in isi:
        return {"ok": False, "message": "Format bukan Netscape cookies.txt."}
    target = os.path.join(base_dir, "cookies.txt")
    with open(target, "w", encoding="utf-8", newline="") as fh:
        fh.write(isi if isi.endswith("\n") else isi + "\n")
    info = inspect_cookies_file(target)
    if not info.get("has_youtube_auth"):
        return {
            "ok": False,
            "message": "Tersimpan, tapi cookie login YouTube belum terdeteksi. Pastikan akun sudah login dan terverifikasi umur.",
        }
    return {"ok": True, "has_youtube_auth": True, "message": "Cookies tersimpan dan valid. Coba lagi video 18+."}
