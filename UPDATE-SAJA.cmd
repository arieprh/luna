@echo off
cd /d "%~dp0"
powershell -ExecutionPolicy Bypass -File "UPDATE-SAJA.ps1"
echo.
echo Selesai. Tutup jendela ini.
pause
