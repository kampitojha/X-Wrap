# Fix Authentication Error - PowerShell Script
Write-Host "🔧 Fixing Authentication Error..." -ForegroundColor Cyan

# Step 1: Check if server is running on port 3000
Write-Host "`n📋 Step 1: Checking if server is running..." -ForegroundColor Yellow
$port3000 = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue
if ($port3000) {
    Write-Host "⚠️  Server is running on port 3000. Please stop it first (Ctrl+C in the terminal where npm run dev is running)" -ForegroundColor Red
    Write-Host "   After stopping, run this script again." -ForegroundColor Yellow
    Read-Host "Press Enter after stopping the server..."
}

# Step 2: Generate Prisma Client
Write-Host "`n📋 Step 2: Generating Prisma Client..." -ForegroundColor Yellow
npx prisma generate
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Prisma generate failed. Make sure server is stopped." -ForegroundColor Red
    exit 1
}
Write-Host "✅ Prisma client generated successfully!" -ForegroundColor Green

# Step 3: Push database schema
Write-Host "`n📋 Step 3: Pushing database schema..." -ForegroundColor Yellow
npx prisma db push
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Database push failed." -ForegroundColor Red
    exit 1
}
Write-Host "✅ Database schema pushed successfully!" -ForegroundColor Green

# Step 4: Verify .env file
Write-Host "`n📋 Step 4: Verifying .env file..." -ForegroundColor Yellow
if (Test-Path .env) {
    $envContent = Get-Content .env -Raw
    if ($envContent -match "NEXTAUTH_SECRET=" -and $envContent -notmatch "NEXTAUTH_SECRET=\"\"") {
        Write-Host "✅ NEXTAUTH_SECRET is set" -ForegroundColor Green
    } else {
        Write-Host "⚠️  NEXTAUTH_SECRET might be missing or empty" -ForegroundColor Yellow
    }
    if ($envContent -match "DATABASE_URL=") {
        Write-Host "✅ DATABASE_URL is set" -ForegroundColor Green
    } else {
        Write-Host "❌ DATABASE_URL is missing!" -ForegroundColor Red
    }
} else {
    Write-Host "❌ .env file not found!" -ForegroundColor Red
}

Write-Host "`n✅ All steps completed!" -ForegroundColor Green
Write-Host "`n🚀 Now start the server with: npm run dev" -ForegroundColor Cyan

