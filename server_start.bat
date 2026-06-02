@echo off
title Qey OSINT Server
cls

echo Checking administrator privileges...
echo -------------------------------------

:: Проверка прав администратора. Если их нет, скрипт перезапустится с запросом прав.
net session >nul 2>&1
if %errorLevel% == 0 (
    goto :runServer
) else (
    echo [System] This script requires Administrator privileges to bind to Port 80.
    echo [System] Requesting access...
    powershell -Command "Start-Process '%~f0' -Verb RunAs"
    exit /b
)

:runServer
cls
echo Starting Qey OSINT Platform Server...
echo -------------------------------------
echo Host IP: 192.168.0.102
echo Port:    80
echo URL:     http://192.168.0.102/
echo -------------------------------------

:: Переходим в рабочую директорию, где лежит твой main.py
cd C:\Qey

:: Запуск через модуль python (исправляет ошибку "uvicorn не является командой")
python -m uvicorn search.main:app --host 192.168.0.102 --port 80

pause