# Pasang ulang shim PyAV setelah update upstream.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$file = Join-Path $root 'luna\clipper\transcriber.py'
$teks = Get-Content -LiteralPath $file -Raw -Encoding UTF8
if ($teks -notmatch 'LUNA_AV_COMPAT_START') {
  $anchor = "from .config import ("
  $i = $teks.IndexOf($anchor)
  if ($i -lt 0) { throw 'Anchor config import tidak ditemukan.' }
  $end = $teks.IndexOf(")", $i)
  $insert = $end + 1
  $blok = @"

# LUNA_AV_COMPAT_START (fork arieprh)
try:
    import av as _luna_av

    _luna_av_open_asli = _luna_av.open

    def _luna_av_open(file, *args, metadata_errors=None, **kwargs):
        if metadata_errors is not None:
            try:
                return _luna_av_open_asli(file, *args, metadata_errors=metadata_errors, **kwargs)
            except TypeError as exc:
                if "metadata_errors" not in str(exc):
                    raise
        return _luna_av_open_asli(file, *args, **kwargs)

    _luna_av.open = _luna_av_open
except Exception:
    pass
# LUNA_AV_COMPAT_END
"@
  $teks = $teks.Insert($insert, $blok)
  [System.IO.File]::WriteAllText($file, $teks, [System.Text.UTF8Encoding]::new($false))
  Write-Host 'Shim PyAV dipasang.'
} else {
  Write-Host 'Shim PyAV sudah ada.'
}
