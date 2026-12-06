@echo off
title Pasang Aplikasi Raport PAUD
echo ==============================================
echo   PASANG APLIKASI RAPORT PAUD
echo ==============================================
echo Pastikan Microsoft Excel TERPASANG dan semua jendela Excel ditutup.
echo.
pause
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0pasang.ps1"
echo.
pause
