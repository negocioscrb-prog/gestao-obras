# ============================================================
#  DEPLOY - App Gestao de Obras no Vercel
#  Execute este script no PowerShell como usuario normal
# ============================================================

$nodeDir = "C:\Users\Usuario\AppData\Roaming\fnm\node-versions\v24.15.0\installation"
$env:PATH = "$nodeDir;" + $env:PATH
$vercel = "$nodeDir\vercel.cmd"
$npm    = "$nodeDir\npm.cmd"

Set-Location "C:\Users\Usuario\projects\app-gestao-obras-web"

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  DEPLOY - App Gestao de Obras (Vercel)" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 1. Login
Write-Host "[1/3] Fazendo login no Vercel..." -ForegroundColor Yellow
Write-Host "      -> Abrira o navegador para criar conta/login em vercel.com" -ForegroundColor Gray
Write-Host ""
& $vercel login

# 2. Build
Write-Host ""
Write-Host "[2/3] Gerando build de producao..." -ForegroundColor Yellow
& $npm run build

# 3. Deploy
Write-Host ""
Write-Host "[3/3] Fazendo deploy no Vercel (producao)..." -ForegroundColor Yellow
& $vercel --prod --yes

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  DEPLOY CONCLUIDO!" -ForegroundColor Green
Write-Host "  A URL acima e o link do seu app." -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Para atualizar no futuro, execute:" -ForegroundColor Cyan
Write-Host "  cd C:\Users\Usuario\projects\app-gestao-obras-web" -ForegroundColor White
Write-Host "  vercel --prod" -ForegroundColor White