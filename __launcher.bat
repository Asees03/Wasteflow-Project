@echo off
start "EcoSync Backend" cmd.exe /k "cd /d C:\Users\ASUS\OneDrive\Desktop\FS PROJECT\backend && npm install && npm run dev"
start "EcoSync Frontend" cmd.exe /k "cd /d C:\Users\ASUS\OneDrive\Desktop\FS PROJECT\frontend && npm install && npm run dev -- --open"
