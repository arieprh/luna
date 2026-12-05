# Pasang ulang endpoint + hook watermark setelah update dari repo upstream.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$app = Join-Path $root 'luna\app.py'
$teks = Get-Content -LiteralPath $app -Raw -Encoding UTF8
if ($teks -notmatch 'WATERMARK_PATCH_START') {
  $blok = @'
# WATERMARK_PATCH_START (fork arieprh)
@app.post("/api/studio/{project_id}/watermark")
async def api_studio_upload_watermark(
    project_id: str,
    request: Request,
    filename: str = Query("logo.png"),
):
    from . import watermark_service
    nama = os.path.basename(filename or "logo.png").strip() or "logo.png"
    fd, tmp = tempfile.mkstemp(prefix="luna_wm_", suffix=os.path.splitext(nama)[1])
    total = 0
    try:
        with os.fdopen(fd, "wb") as fh:
            async for chunk in request.stream():
                if not chunk:
                    continue
                total += len(chunk)
                if total > 30 * 1024 * 1024:
                    raise HTTPException(status_code=413, detail="Gambar maksimal 30 MB")
                fh.write(chunk)
        hasil, err = watermark_service.simpan_gambar(project_id, nama, tmp, total)
        if err:
            raise HTTPException(status_code=400, detail=err)
        return hasil
    finally:
        if os.path.exists(tmp):
            os.remove(tmp)


@app.get("/api/studio/{project_id}/watermark/{name}")
def api_studio_get_watermark(project_id: str, name: str):
    from . import watermark_service
    path = watermark_service.path_gambar(project_id, name)
    if not path:
        raise HTTPException(status_code=404, detail="Gambar tidak ditemukan")
    return FileResponse(path)


@app.get("/api/studio/{project_id}/watermarks")
def api_studio_get_watermarks(project_id: str):
    from . import watermark_service
    return {"layers": watermark_service.muat(project_id)}


@app.put("/api/studio/{project_id}/watermarks")
async def api_studio_put_watermarks(project_id: str, request: Request):
    from . import watermark_service
    try:
        body = await request.json()
    except Exception:
        body = {}
    layers = body.get("layers") if isinstance(body, dict) else None
    if not isinstance(layers, list):
        raise HTTPException(status_code=400, detail="layers harus berupa daftar")
    ok, err = watermark_service.simpan(project_id, layers)
    if not ok:
        raise HTTPException(status_code=404, detail=err or "Gagal menyimpan")
    return {"ok": True, "layers": layers}


_ekspor_asli = studio_service.export_studio_clip


def _ekspor_dengan_watermark(*args, **kwargs):
    hasil = _ekspor_asli(*args, **kwargs)
    try:
        from . import watermark_service
        if isinstance(hasil, tuple) and len(hasil) >= 3 and hasil[0] and not hasil[2]:
            pid = args[0] if args else kwargs.get("project_id", "")
            watermark_service.terapkan(pid, hasil[0])
    except Exception:
        pass
    return hasil


studio_service.export_studio_clip = _ekspor_dengan_watermark
# WATERMARK_PATCH_END
'@
  [System.IO.File]::AppendAllText($app, "`n" + $blok + "`n", [System.Text.UTF8Encoding]::new($false))
  Write-Host 'Watermark dipasang kembali.'
} else {
  Write-Host 'Watermark sudah terpasang.'
}
