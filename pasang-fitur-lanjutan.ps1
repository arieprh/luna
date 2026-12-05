# Pasang ulang router fitur lanjutan (template, thumbnail, caption) setelah update upstream.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$app = Join-Path $root 'luna\app.py'
$teks = Get-Content -LiteralPath $app -Raw -Encoding UTF8
if ($teks -notmatch 'STUDIO_EXTRAS_PATCH_START') {
  $blok = @'

# STUDIO_EXTRAS_PATCH_START (fork arieprh)
from . import studio_extras  # noqa: E402

app.include_router(studio_extras.router)
# STUDIO_EXTRAS_PATCH_END
'@
  [System.IO.File]::AppendAllText($app, "`n" + $blok + "`n", [System.Text.UTF8Encoding]::new($false))
  Write-Host 'Router fitur lanjutan dipasang kembali.'
} else {
  Write-Host 'Router fitur lanjutan sudah ada.'
}
$ignore = Join-Path $root '.gitignore'
$isi = Get-Content -LiteralPath $ignore -Raw -Encoding UTF8
if ($isi -notmatch 'studio_templates') {
  [System.IO.File]::AppendAllText($ignore, "`nstudio_templates/`n", [System.Text.UTF8Encoding]::new($false))
  Write-Host '.gitignore diperbarui.'
}
