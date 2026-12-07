# Update Luna fork ke versi upstream terbaru + pasang ulang semua fitur custom.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root

$tag = (git tag --list 'v*' --sort=-v:refname | Select-Object -First 1).Trim()
if (-not $tag) { throw 'Tag update tidak ditemukan. Jalankan git fetch upstream --tags dulu.' }
Write-Host "=== Update ke $tag ==="

git fetch upstream --tags --prune
if ($LASTEXITCODE -ne 0) { throw 'Gagal fetch upstream.' }

git merge $tag --no-edit
if ($LASTEXITCODE -ne 0) { throw 'Merge gagal/konflik. Selesaikan konflik manual dulu.' }

foreach ($nama in @('terjemahan-id.ps1','pasang-watermark.ps1','pasang-fitur-lanjutan.ps1','pasang-log-rapi.ps1','pasang-av-compat.ps1')) {
  $path = Join-Path $root $nama
  if (Test-Path -LiteralPath $path) {
    Write-Host "--- $nama ---"
    & $path
  } else {
    Write-Host "Lewati $nama (tidak ada)"
  }
}

Write-Host '=== Dependency ==='
# Matikan dulu proses Luna supaya DLL av/yt-dlp tidak terkunci saat uninstall.
$procsDep = Get-CimInstance Win32_Process | Where-Object {
  ($_.ExecutablePath -and $_.ExecutablePath.StartsWith($root)) -or
  ($_.Name -eq 'cmd.exe' -and $_.CommandLine -like '*luna-start.log*')
}
foreach ($p2 in $procsDep) { Stop-Process -Id $p2.ProcessId -Force -ErrorAction SilentlyContinue }
Start-Sleep -Seconds 3
& uv pip install --python .venv\Scripts\python.exe -r requirements.txt
if ($LASTEXITCODE -ne 0) { throw 'Gagal install requirements.txt' }
& uv pip install --python .venv\Scripts\python.exe -r requirements-whisper.txt
if ($LASTEXITCODE -ne 0) { throw 'Gagal install requirements-whisper.txt' }

Write-Host '=== Restart Luna ==='
$procs = Get-CimInstance Win32_Process | Where-Object {
  ($_.ExecutablePath -and $_.ExecutablePath.StartsWith($root)) -or
  ($_.Name -eq 'cmd.exe' -and $_.CommandLine -like '*luna-start.log*')
}
foreach ($p in $procs) { Stop-Process -Id $p.ProcessId -Force -ErrorAction SilentlyContinue }
Start-Sleep -Seconds 3
Start-Process -FilePath 'cmd.exe' -ArgumentList '/c','start.bat > D:\TEMP\opencode\luna-start.log 2>&1' -WorkingDirectory $root -WindowStyle Hidden
Start-Sleep -Seconds 20
try {
  $r = Invoke-WebRequest 'http://localhost:8000/' -UseBasicParsing -TimeoutSec 10
  Write-Host "Server OK: $($r.StatusCode)"
} catch { throw "Server tidak merespons: $($_.Exception.Message)" }

Write-Host '=== Push fork ==='
git push origin main
if ($LASTEXITCODE -ne 0) { throw 'Gagal push ke fork.' }

Write-Host 'SELESAI. Semua fitur custom terpasang kembali.'
