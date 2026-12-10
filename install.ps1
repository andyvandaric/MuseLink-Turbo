# MuseLink-Turbo - one-line installer for Windows
#   irm https://raw.githubusercontent.com/andyvandaric/MuseLink-Turbo/main/install.ps1 | iex
# Downloads the latest release's muse-connector.exe, verifies its SHA256
# against the release's SHA256SUMS.txt, installs it into
# %LOCALAPPDATA%\MuseLink-Turbo and launches it.
# Set MUSELINK_INSTALL_NO_LAUNCH=1 to skip the launch.
$ErrorActionPreference = 'Stop'
$repo = 'andyvandaric/MuseLink-Turbo'
$base = "https://github.com/$repo/releases/latest/download"

if (Get-Process muse-connector -ErrorAction SilentlyContinue) {
    Write-Host 'MuseLink-Turbo is currently running. Quit it from the tray icon first, then run this installer again.'
    return
}

$dir = Join-Path $env:LOCALAPPDATA 'MuseLink-Turbo'
New-Item -ItemType Directory -Force -Path $dir | Out-Null
$exe = Join-Path $dir 'muse-connector.exe'
$tmp = Join-Path $env:TEMP 'muse-connector-download.exe'

Write-Host 'Fetching SHA256SUMS.txt ...'
$sumsRaw = (Invoke-WebRequest -UseBasicParsing "$base/SHA256SUMS.txt").Content
$sums = if ($sumsRaw -is [byte[]]) { [System.Text.Encoding]::UTF8.GetString($sumsRaw) } else { [string]$sumsRaw }
$line = ($sums -split "`n" | Where-Object { $_ -match 'muse-connector\.exe' } | Select-Object -First 1)
if (-not $line) { throw 'SHA256SUMS.txt has no muse-connector.exe entry.' }
$expected = ($line -split '\s+')[0].ToLower()

Write-Host 'Downloading muse-connector.exe ...'
Invoke-WebRequest -UseBasicParsing "$base/muse-connector.exe" -OutFile $tmp
$actual = (Get-FileHash $tmp -Algorithm SHA256).Hash.ToLower()
if ($actual -ne $expected) {
    Remove-Item $tmp -Force -ErrorAction SilentlyContinue
    throw "SHA256 mismatch: expected $expected, got $actual. Nothing was installed."
}
Move-Item $tmp $exe -Force
$ver = (Get-Item $exe).VersionInfo.ProductVersion
Write-Host "MuseLink-Turbo $ver installed to $exe (SHA256 verified)."
if ($env:MUSELINK_INSTALL_NO_LAUNCH -ne '1') {
    Start-Process $exe
    Write-Host 'MuseLink-Turbo launched.'
}