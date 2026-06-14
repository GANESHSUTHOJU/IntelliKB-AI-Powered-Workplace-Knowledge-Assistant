@echo off
title IntelliKB API Gateway Server
echo ==========================================
echo Starting IntelliKB FastAPI Backend Server...
echo API docs will be at: http://localhost:8000/docs
echo ==========================================
backend\venv\Scripts\python -m uvicorn backend.app.main:app --reload --port 8000
pause
