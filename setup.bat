@echo off
title AI Tree Builder - Setup ^& Build
echo ===================================================
echo   AI Tree Builder - Setup ^& Build Environment
echo ===================================================
echo.
echo This script will download all required resources and build the .exe file.
echo Please ensure you have Node.js installed on your PC before continuing.
echo.
pause

echo.
echo [1/3] Cleaning up old builds and caches...
if exist dist rmdir /s /q dist
if exist node_modules rmdir /s /q node_modules

echo.
echo [2/3] Downloading required packages (Electron, Builder, etc.)...
call npm install

echo.
echo [3/3] Compiling the standalone Windows application...
call npm run build

echo.
echo ===================================================
echo SUCCESS! Your portable .exe is ready in the "dist" folder.
echo ===================================================
pause