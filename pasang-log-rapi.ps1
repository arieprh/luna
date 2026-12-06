# Rapikan log Luna setelah update upstream.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$app = Join-Path $root 'luna\app.py'
$teks = Get-Content -LiteralPath $app -Raw -Encoding UTF8
if ($teks -notmatch 'LOG_QUIET_PATCH_START') {
  $blok = @'

# LOG_QUIET_PATCH_START (fork arieprh)
@app.on_event("startup")
async def _luna_quiet_connection_errors():
    import asyncio

    def _handler(loop, context):
        exc = context.get("exception")
        if isinstance(exc, (ConnectionResetError, ConnectionAbortedError)):
            return
        pesan = (str(context.get("message") or "") + " " + str(exc or "")).lower()
        if "connection lost" in pesan or "winerror 10054" in pesan or "connection reset" in pesan:
            return
        loop.default_exception_handler(context)

    asyncio.get_running_loop().set_exception_handler(_handler)
# LOG_QUIET_PATCH_END
'@
  [System.IO.File]::AppendAllText($app, "`n" + $blok + "`n", [System.Text.UTF8Encoding]::new($false))
  Write-Host 'Filter log dipasang kembali.'
}
$start = Join-Path $root 'luna\start.py'
$t = Get-Content -LiteralPath $start -Raw -Encoding UTF8
if ($t -notmatch '--no-access-log') {
  $t = $t -replace '"luna.app:app", "--host", HOST, "--port", str\(port\)', '"luna.app:app", "--host", HOST, "--port", str(port), "--log-level", "info", "--no-access-log"'
  [System.IO.File]::WriteAllText($start, $t, [System.Text.UTF8Encoding]::new($false))
  Write-Host 'Access log dimatikan.'
}
