
$ErrorActionPreference = "Stop"

$ports = @(3000, 3001, 8080)

Write-Host "Stopping NovaStore local security lab..." -ForegroundColor Cyan

foreach ($port in $ports) {
    $connections = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue

    foreach ($connection in $connections) {
        $processId = $connection.OwningProcess
        $process = Get-Process -Id $processId -ErrorAction SilentlyContinue

        if ($process -and $process.ProcessName -eq "node") {
            Stop-Process -Id $processId -Force
            Write-Host "Stopped Node.js process on port $port" -ForegroundColor Green
        }
    }
}

Write-Host "NovaStore shutdown completed." -ForegroundColor Cyan
