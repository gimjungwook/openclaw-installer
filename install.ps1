# OpenClaw Windows Installer
$ErrorActionPreference = "Stop"

Write-Host ""
Write-Host "🦞 OpenClaw 설치를 시작합니다..." -ForegroundColor Cyan
Write-Host ""

# Node.js 체크
$nodeExists = Get-Command node -ErrorAction SilentlyContinue

if ($nodeExists) {
    $nodeVersion = node -v
    Write-Host "✓ Node.js가 이미 설치되어 있습니다: $nodeVersion" -ForegroundColor Green
} else {
    Write-Host "→ Node.js를 설치합니다..." -ForegroundColor Yellow
    
    # winget으로 설치 시도
    $wingetExists = Get-Command winget -ErrorAction SilentlyContinue
    
    if ($wingetExists) {
        winget install OpenJS.NodeJS.LTS --accept-package-agreements --accept-source-agreements
        
        # PATH 새로고침
        $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
    } else {
        Write-Host "✗ winget을 찾을 수 없습니다." -ForegroundColor Red
        Write-Host ""
        Write-Host "Node.js를 수동으로 설치해주세요:" -ForegroundColor Yellow
        Write-Host "  https://nodejs.org" -ForegroundColor White
        Write-Host ""
        Write-Host "설치 후 이 스크립트를 다시 실행하세요."
        exit 1
    }
    
    Write-Host "✓ Node.js 설치 완료" -ForegroundColor Green
}

Write-Host ""

# OpenClaw 설치
Write-Host "→ OpenClaw를 설치합니다..." -ForegroundColor Yellow
npm install -g openclaw

Write-Host ""
Write-Host "════════════════════════════════════════" -ForegroundColor Green
Write-Host "✓ OpenClaw 설치 완료!" -ForegroundColor Green
Write-Host "════════════════════════════════════════" -ForegroundColor Green
Write-Host ""
Write-Host "다음 명령어로 설정을 시작하세요:"
Write-Host ""
Write-Host "  openclaw init" -ForegroundColor Yellow
Write-Host ""
