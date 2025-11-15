@echo off
echo Killing existing processes on ports 5000 and 3000...

for /f "tokens=5" %%a in ('netstat -aon ^| find ":5000" ^| find "LISTENING"') do taskkill /F /PID %%a >nul 2>&1
for /f "tokens=5" %%a in ('netstat -aon ^| find ":3000" ^| find "LISTENING"') do taskkill /F /PID %%a >nul 2>&1

echo.
echo Starting Backend Server...
start "Backend Server - Port 5000" cmd /k "cd server && npm start"

timeout /t 3 /nobreak >nul

echo Starting Frontend Server...
start "Frontend Server - Port 3000" cmd /k "cd client && npm run dev"

echo.
echo Servers are starting!
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
pause
