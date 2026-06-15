# PowerShell script to start the full-stack project
# Navigate to project directory
Set-Location "C:\Users\patel\Desktop\project 1"

Write-Host "Installing server dependencies..." -ForegroundColor Green
Set-Location "server"
npm install

Write-Host "Installing client dependencies..." -ForegroundColor Green
Set-Location "..\client"
npm install

Write-Host "Starting server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'C:\Users\patel\Desktop\project 1\server'; npm start"

Write-Host "Starting client..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'C:\Users\patel\Desktop\project 1\client'; npm start"

Write-Host "Project is starting up!" -ForegroundColor Green
Write-Host "Server will be available at: http://localhost:3000" -ForegroundColor Cyan
Write-Host "Client will be available at: http://localhost:3001" -ForegroundColor Cyan

