@echo off
title FORESTWATCH AI - Startup Launcher
echo ===================================================
echo FORESTWATCH AI: Environmental Intelligence Platform
echo Starting FastAPI Backend and Vite React Frontend...
echo ===================================================

:: Start FastAPI Backend
start "ForestWatch Backend [Port 8001]" cmd /k "py -m uvicorn backend.main:app --host 0.0.0.0 --port 8001 --reload"

:: Start Vite Frontend
start "ForestWatch Frontend [Port 5173]" cmd /k "cd frontend && npm run dev"

echo.
echo Systems are booting up!
echo Frontend will be accessible at: http://localhost:5173
echo Backend API Swagger Docs at:    http://localhost:8001/docs
echo.
timeout /t 3 >nul
start http://localhost:5173
