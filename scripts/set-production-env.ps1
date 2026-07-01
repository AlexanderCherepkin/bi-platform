#Requires -Version 7
param(
    [Parameter(Mandatory = $true)]
    [string]$BackendUrl,

    [string]$ServiceUser = "admin",
    [string]$ServicePass = "admin123"
)

$ErrorActionPreference = "Stop"

if (-not ($BackendUrl -match "^https?://")) {
    Write-Error "BackendUrl must start with http:// or https://"
}

$wsUrl = $BackendUrl -replace "^http://", "ws://" -replace "^https://", "wss://"

$vars = @(
    @{ Name = "API_URL"; Value = $BackendUrl },
    @{ Name = "NEXT_PUBLIC_API_URL"; Value = $BackendUrl },
    @{ Name = "NEXT_PUBLIC_WS_URL"; Value = $wsUrl },
    @{ Name = "API_USER"; Value = $ServiceUser },
    @{ Name = "API_PASS"; Value = $ServicePass }
)

foreach ($v in $vars) {
    Write-Host "Setting $($v.Name) ..."
    # Remove existing value silently if present
    try { vercel env rm $($v.Name) production --yes | Out-Null } catch {}
    $v.Value | vercel env add $($v.Name) production
}

Write-Host "Triggering production deployment ..."
vercel --prod --yes

Write-Host "Done. Vercel production URL will update shortly."
