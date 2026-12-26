param(
    [int]$DebounceSeconds = 15,
    [int]$PollSeconds = 3,
    [string]$Branch = "main"
)

$ErrorActionPreference = "Continue"
$repoRoot = Split-Path -Parent $PSScriptRoot
Set-Location $repoRoot

function Get-WorkspaceSnapshot {
    $lines = git status -uall --porcelain
    if (-not $lines) { return "" }

    $entries = foreach ($line in $lines) {
        $pathPart = $line.Substring(3).Trim('"')
        if ($pathPart -match ' -> (.+)$') {
            $pathPart = $Matches[1].Trim('"')
        }
        $fullPath = Join-Path $repoRoot $pathPart
        if (Test-Path $fullPath) {
            $mtime = (Get-Item $fullPath).LastWriteTimeUtc.Ticks
            "$line|$mtime"
        }
        else {
            "$line|deleted"
        }
    }
    return ($entries -join "`n")
}

Write-Host "Watching for changes in $repoRoot (branch: $Branch, debounce: ${DebounceSeconds}s)..." -ForegroundColor Cyan
Write-Host "Press Ctrl+C to stop." -ForegroundColor DarkGray

$lastSnapshot = ""
$lastChangeTime = $null

while ($true) {
    $snapshot = Get-WorkspaceSnapshot

    if ([string]::IsNullOrWhiteSpace($snapshot)) {
        $lastSnapshot = ""
        $lastChangeTime = $null
    }
    elseif ($snapshot -ne $lastSnapshot) {
        $lastSnapshot = $snapshot
        $lastChangeTime = Get-Date
        Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Changes detected. Waiting ${DebounceSeconds}s for edits to settle..." -ForegroundColor Yellow
    }
    elseif ($null -ne $lastChangeTime -and ((Get-Date) - $lastChangeTime).TotalSeconds -ge $DebounceSeconds) {
        Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Verifying lint & build before pushing..." -ForegroundColor Cyan

        npm run lint
        if ($LASTEXITCODE -ne 0) {
            Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Lint failed. Fix errors before auto-push can run." -ForegroundColor Red
            $lastChangeTime = $null
            Start-Sleep -Seconds $PollSeconds
            continue
        }

        npm run build
        if ($LASTEXITCODE -ne 0) {
            Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Build failed. Fix errors before auto-push can run." -ForegroundColor Red
            $lastChangeTime = $null
            Start-Sleep -Seconds $PollSeconds
            continue
        }

        $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
        git add -A
        git commit -m "chore: auto-deploy ($timestamp)"
        if ($LASTEXITCODE -eq 0) {
            git push origin $Branch
            if ($LASTEXITCODE -eq 0) {
                Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Pushed to origin/$Branch. GitHub Actions will now deploy to GitHub Pages." -ForegroundColor Green
            }
            else {
                Write-Host "[$(Get-Date -Format 'HH:mm:ss')] git push failed." -ForegroundColor Red
            }
        }

        $lastSnapshot = ""
        $lastChangeTime = $null
    }

    Start-Sleep -Seconds $PollSeconds
}
