@echo off
title SpeakDaily - English Fluency Platform
echo ========================================================
echo   Starting SpeakDaily Local Web Server...
echo   Speak Better. Think Clearer. Grow Every Day.
echo ========================================================
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
pause
