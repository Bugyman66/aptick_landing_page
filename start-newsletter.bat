@echo off
echo Starting Aptick Newsletter System...
echo.
echo Starting Mock API Server on port 3001...
start cmd /k "npm run mock-api"
timeout /t 3
echo Starting Frontend on port 5173...
start cmd /k "npm run dev"
echo.
echo ✅ Both servers should now be running:
echo 📧 Mock API Server: http://localhost:3001
echo 🌐 Frontend: http://localhost:5173
echo.
echo The newsletter form will now send emails to support@virtualconnekt.com.ng
pause