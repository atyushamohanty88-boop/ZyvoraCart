@echo off
echo Starting FastAPI Backend Dev Server...
cd backend
call .venv\Scripts\activate
uvicorn app.main:app --reload --port 8000
pause
