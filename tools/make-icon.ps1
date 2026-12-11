$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
$bitmap = New-Object Drawing.Bitmap 256,256
$g = [Drawing.Graphics]::FromImage($bitmap)
$g.SmoothingMode = [Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.Clear([Drawing.Color]::Transparent)
$bg = New-Object Drawing.SolidBrush ([Drawing.Color]::FromArgb(255,5,16,31))
$g.FillEllipse($bg,4,4,248,248)
$tree = New-Object Drawing.SolidBrush ([Drawing.Color]::FromArgb(255,83,206,229))
foreach ($layer in @(@(128,59,45,154),@(128,88,33,187),@(128,123,23,218))) {
    $points = [Drawing.Point[]]@([Drawing.Point]::new($layer[0],$layer[1]),[Drawing.Point]::new($layer[2],$layer[3]),[Drawing.Point]::new(256-$layer[2],$layer[3]))
    $g.FillPolygon($tree,$points)
}
$gold = New-Object Drawing.SolidBrush ([Drawing.Color]::FromArgb(255,255,220,157))
$star = for($i=0;$i -lt 10;$i++){ $r=if($i%2){10}else{23};$a=-[Math]::PI/2+$i*[Math]::PI/5;[Drawing.PointF]::new([single](128+[Math]::Cos($a)*$r),[single](45+[Math]::Sin($a)*$r)) }
$g.FillPolygon($gold,[Drawing.PointF[]]$star)
foreach($dot in @(@(106,124),@(151,153),@(84,181),@(132,198),@(178,196))){$g.FillEllipse($gold,$dot[0],$dot[1],10,10)}
$icon = [Drawing.Icon]::FromHandle($bitmap.GetHicon())
$stream = [IO.File]::Create((Join-Path $root 'assets/noel.ico'))
$icon.Save($stream);$stream.Dispose();$icon.Dispose();$g.Dispose();$bitmap.Dispose();$bg.Dispose();$tree.Dispose();$gold.Dispose()
Write-Host 'Built application icon.'
