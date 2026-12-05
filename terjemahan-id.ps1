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

# --- Pasang ulang endpoint cookies helpers setelah update upstream ---
$appPath = Join-Path $root 'luna\app.py'
$appText = Get-Content -LiteralPath $appPath -Raw -Encoding UTF8
if ($appText -notmatch 'COOKIES_FROM_BROWSER_PATCH_START') {
  $blok = @'
# COOKIES_FROM_BROWSER_PATCH_START (ditambahkan di fork arieprh)
class CookiesBrowserIn(BaseModel):
    browser: str = "edge"
    profile: str = ""


class CookiesTextIn(BaseModel):
    text: str = ""


@app.post("/api/settings/cookies-from-browser")
async def api_cookies_from_browser(body: CookiesBrowserIn):
    from . import cookies_from_browser
    return cookies_from_browser.ambil(body.browser, BASE_DIR, body.profile)


@app.post("/api/settings/cookies-text")
async def api_cookies_text(body: CookiesTextIn):
    from . import cookies_from_browser
    return cookies_from_browser.simpan_teks(body.text, BASE_DIR)


# COOKIES_FROM_BROWSER_PATCH_END
'@
  [System.IO.File]::AppendAllText($appPath, "`n" + $blok + "`n", [System.Text.UTF8Encoding]::new($false))
  Write-Host "Endpoint cookies ditambahkan: luna/app.py"
} else {
  Write-Host "Endpoint cookies sudah ada: luna/app.py"
}
