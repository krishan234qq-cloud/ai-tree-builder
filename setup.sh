#!/bin/bash
echo "==================================================="
echo "  AI Tree Builder - Setup & Build Environment"
echo "==================================================="
echo ""
echo "This script will download required resources and build the application."
echo "Please ensure you have Node.js installed before continuing."
echo ""
read -p "Press [Enter] to continue..."

echo ""
echo "[1/3] Cleaning up old builds and caches..."
rm -rf dist node_modules

echo ""
echo "[2/3] Downloading required packages..."
npm install

echo ""
echo "[3/3] Compiling the standalone application..."
npm run build

echo ""
echo "==================================================="
echo "SUCCESS! Your application is ready in the 'dist' folder."
echo "==================================================="