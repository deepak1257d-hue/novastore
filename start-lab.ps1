
$ErrorActionPreference = "Stop"

Set-Location $PSScriptRoot

Write-Host "Starting NovaStore local security lab..." -ForegroundColor Cyan

$ports = @(3000, 3001, 8080)

foreach ($port in $ports) {
    $existing = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue

    if ($existing) {
        Write-Host "Port $port is already occupied. Check the existing process." -ForegroundColor Yellow
        exit 1
    }
}

if (-not (Test-Path ".\node_modules\express")) {
    Write-Host "Express is missing. Run npm install first." -ForegroundColor Red
    exit 1
}

Write-Host "Starting application..." -ForegroundColor Green
npm start
