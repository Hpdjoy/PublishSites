@echo off
echo ========================================
echo   PublishSites - Setup Script
echo ========================================
echo.
echo [1/3] Installing dependencies...
call npm install
echo.
echo [2/3] Setting up database...
call npx prisma db push
echo.
echo [3/3] Starting development server...
echo.
echo  Visit http://localhost:3000
echo  Dashboard: http://localhost:3000/dashboard
echo ========================================
call npm run dev
