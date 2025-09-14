Param(
    [int]$Port = 8000
)

$ErrorActionPreference = 'Stop'

# Resolve project root (this script is in scripts/)
$ScriptRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$ProjectRoot = Split-Path -Parent $ScriptRoot
Set-Location $ProjectRoot

Write-Host "CropBot local server" -ForegroundColor Cyan
Write-Host "Project: $ProjectRoot" -ForegroundColor DarkCyan

# Check if port is already in use
try {
    $existing = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue
} catch {
    $existing = $null
}

if ($existing) {
    $pids = ($existing | Select-Object -ExpandProperty OwningProcess | Sort-Object -Unique)
    $procInfo = foreach ($pid in $pids) {
        try { Get-Process -Id $pid -ErrorAction SilentlyContinue } catch { $null }
    }
    $isPython = $false
    foreach ($p in $procInfo) { if ($p -and $p.ProcessName -match 'python') { $isPython = $true } }

    if ($isPython) {
        Write-Host "An existing Python server is already running on port $Port (PID(s): $($pids -join ', '))." -ForegroundColor Yellow
        Write-Host "Opening your browser..."
        Start-Process "http://127.0.0.1:$Port"
        exit 0
    } else {
        Write-Warning "Port $Port is in use by another process (PID: $($pids -join ', '))."
        Write-Host "Opening your browser anyway; if the page fails to load, close the other app using port $Port."
        Start-Process "http://127.0.0.1:$Port"
        exit 0
    }
}

# Locate Python
$python = $null
if (Get-Command python -ErrorAction SilentlyContinue) { $python = 'python' }
elseif (Get-Command py -ErrorAction SilentlyContinue) { $python = 'py' }

if (-not $python) {
    Write-Warning "Python was not found on this system."
    Write-Host "Opening the app directly from index.html (some features may require a local server)." -ForegroundColor Yellow
    Start-Process (Join-Path $ProjectRoot 'index.html')
    Write-Host "Tip: Install Python from https://www.python.org and re-run this script for the best experience." -ForegroundColor DarkYellow
    exit 0
}

# Start Python http.server
Write-Host "Starting server on http://127.0.0.1:$Port ..." -ForegroundColor Green
$proc = Start-Process -FilePath $python -ArgumentList "-m http.server $Port --bind 127.0.0.1" -WorkingDirectory $ProjectRoot -PassThru
Start-Sleep -Milliseconds 600
Start-Process "http://127.0.0.1:$Port"

Write-Host "Server PID: $($proc.Id)" -ForegroundColor DarkGreen
Write-Host "Press Enter to stop the server..." -ForegroundColor Gray
[void][System.Console]::ReadLine()

try {
    Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
    Write-Host "Server stopped." -ForegroundColor Green
} catch {
    Write-Host "Could not stop server (it may have already exited)." -ForegroundColor Yellow
}

