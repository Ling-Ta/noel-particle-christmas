param([switch]$Offline)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$work = Join-Path $root '.build'
$version = '1.0.4370.26'
$expected = '1C0DACAC84B70109B3FD42F90C53A0BA942ABC3A87590D7A4E0CCD86E4A06CF4'
New-Item -ItemType Directory -Force $work,(Join-Path $root 'portable') | Out-Null
$package = Join-Path $work 'webview2.nupkg'
if (!(Test-Path -LiteralPath $package)) {
    if ($Offline) { throw 'The pinned WebView2 SDK package is not cached in .build.' }
    Invoke-WebRequest -Uri "https://api.nuget.org/v3-flatcontainer/microsoft.web.webview2/$version/microsoft.web.webview2.$version.nupkg" -OutFile $package
}
if ((Get-FileHash -LiteralPath $package -Algorithm SHA256).Hash -ne $expected) { throw 'WebView2 package checksum mismatch.' }
$sdk = Join-Path $work 'webview2'
if (!(Test-Path (Join-Path $sdk 'lib/net462/Microsoft.Web.WebView2.Core.dll'))) {
    Copy-Item -LiteralPath $package -Destination (Join-Path $work 'webview2.zip')
    Expand-Archive -LiteralPath (Join-Path $work 'webview2.zip') -DestinationPath $sdk -Force
}
& (Join-Path $PSScriptRoot 'build-web.ps1')
& (Join-Path $PSScriptRoot 'make-icon.ps1')
$compiler = Join-Path $env:WINDIR 'Microsoft.NET/Framework64/v4.0.30319/csc.exe'
if (!(Test-Path $compiler)) { throw 'The .NET Framework 4.x C# compiler is required.' }
$core = Join-Path $sdk 'lib/net462/Microsoft.Web.WebView2.Core.dll'
$forms = Join-Path $sdk 'lib/net462/Microsoft.Web.WebView2.WinForms.dll'
$loader = Join-Path $sdk 'runtimes/win-x64/native/WebView2Loader.dll'
$exe = Join-Path $root 'portable/Noel-Particle-Christmas.exe'
$args = @('/nologo','/codepage:65001','/target:winexe','/platform:x64','/optimize+','/debug-',
    "/out:$exe",'/reference:System.dll','/reference:System.Core.dll','/reference:System.Drawing.dll','/reference:System.Windows.Forms.dll',
    "/reference:$core","/reference:$forms",
    "/win32manifest:$(Join-Path $root 'desktop/app.manifest')",
    "/win32icon:$(Join-Path $root 'assets/noel.ico')",
    "/resource:$(Join-Path $root 'Noel-Particle-Christmas.html'),Noel.artwork.html",
    "/resource:$core,Noel.Microsoft.Web.WebView2.Core.dll",
    "/resource:$forms,Noel.Microsoft.Web.WebView2.WinForms.dll",
    "/resource:$loader,Noel.WebView2Loader.dll",
    "/resource:$(Join-Path $root 'assets/noel.ico'),Noel.icon.ico",
    "/resource:$(Join-Path $root 'LICENSE'),Noel.LICENSE.txt",
    "/resource:$(Join-Path $root 'third-party/WebView2-LICENSE.txt'),Noel.WebView2-LICENSE.txt",
    "/resource:$(Join-Path $root 'third-party/WebView2-NOTICE.txt'),Noel.WebView2-NOTICE.txt",
    (Join-Path $root 'desktop/Program.cs'))
& $compiler @args
if ($LASTEXITCODE -ne 0) { throw 'Windows compilation failed.' }
$hash = (Get-FileHash -LiteralPath $exe -Algorithm SHA256).Hash.ToLowerInvariant()
[IO.File]::WriteAllText((Join-Path $root 'portable/SHA256SUMS.txt'), "$hash  Noel-Particle-Christmas.exe`n", (New-Object Text.UTF8Encoding $false))
Write-Host 'Built portable/Noel-Particle-Christmas.exe and its SHA-256 checksum.'
