$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$html = [IO.File]::ReadAllText((Join-Path $root 'index.html'))
$license = [IO.File]::ReadAllText((Join-Path $root 'LICENSE')).Replace("`r`n", "`n")
$html = $html.Replace('<!doctype html>', "<!doctype html>`n<!--`n$license`n-->")
$html = [regex]::Replace($html, '<script src="([\w-]+\.js)"></script>', {
    param($match)
    "<script>`n" + [IO.File]::ReadAllText((Join-Path $root $match.Groups[1].Value)) + "`n</script>"
})
[IO.File]::WriteAllText((Join-Path $root 'Noel-Particle-Christmas.html'), $html, (New-Object Text.UTF8Encoding $false))
Write-Host 'Built standalone HTML.'
