# Terjemahan Indonesia Luna - jalankan ulang SETELAH update dari repo upstream.
# Aman dijalankan berulang kali (hanya menambah baris jika belum ada).
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
foreach ($f in @('luna\templates\index.html', 'luna\templates\studio.html')) {
  $path = Join-Path $root $f
  $text = Get-Content -LiteralPath $path -Raw -Encoding UTF8
  if ($text -notmatch 'i18n-id\.js') {
    $tag = '<script src="/assets/ui/i18n-id.js"></script>'
    if ($text -match '</body>') {
      $text = $text -replace '</body>', "$tag`n</body>"
    } else {
      $text = $text + "`n$tag`n"
    }
    [System.IO.File]::WriteAllText($path, $text, [System.Text.UTF8Encoding]::new($false))
    Write-Host "Ditambahkan: $f"
  } else {
    Write-Host "Sudah ada: $f"
  }
}
Write-Host 'Selesai. Muat ulang halaman Luna (Ctrl+F5).'
