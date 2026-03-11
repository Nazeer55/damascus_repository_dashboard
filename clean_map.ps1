$file = 'js\main.js'
$lines = Get-Content -Encoding UTF8 $file
# Keep lines 0-465 (before orphaned code) and 565 onward (after it)
$keep = @($lines[0..465]) + @($lines[565..($lines.Count - 1)])
[System.IO.File]::WriteAllLines($file, $keep, [System.Text.Encoding]::UTF8)
Write-Host "Done. Total lines: $($keep.Count)"
