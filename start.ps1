$rootDir = "D:\Web\furniture-app"
$apiDir = "$rootDir\api"
$xamppDir = "C:\xampp"
$phpPath = "$xamppDir\php\php.exe"

Write-Host "Starting Furniture App..." -ForegroundColor Yellow
Write-Host ""

# Kill old PHP processes to avoid port conflicts
Get-Process php -ErrorAction SilentlyContinue | Stop-Process -Force

# 1. Start MySQL
Write-Host "[1/3] Starting MySQL..." -ForegroundColor Cyan
Start-Process powershell "-NoExit -Command & '$xamppDir\mysql\bin\mysqld' --defaults-file='$xamppDir\mysql\bin\my.ini' --standalone --console"
Start-Sleep -Seconds 3

# 2. Import database
Write-Host "[2/3] Importing database..." -ForegroundColor Cyan
& "$xamppDir\mysql\bin\mysql" -u root -e "SOURCE $rootDir\database.sql" 2>$null
Write-Host "      Database ready." -ForegroundColor Green

# 3. Start PHP API (using XAMPP PHP with MySQL support)
Write-Host "[3/3] Starting PHP API on port 8080..." -ForegroundColor Cyan
Start-Process powershell "-NoExit -Command Write-Host '[PHP] API server running on http://localhost:8080' -ForegroundColor Green; & '$phpPath' -S localhost:8080 -t '$apiDir'"

# 4. Start Vite frontend
Write-Host "      Starting Vite frontend on port 5173..." -ForegroundColor Cyan
Start-Process powershell "-NoExit -Command cd '$rootDir'; Write-Host '[Vite] Frontend running on http://localhost:5173' -ForegroundColor Green; npm run dev"

Write-Host ""
Write-Host "  Frontend: http://localhost:5173" -ForegroundColor Green
Write-Host "  API:      http://localhost:8080" -ForegroundColor Green
Write-Host ""
Write-Host "  Close the server windows to stop." -ForegroundColor Gray
