param(
  [string]$Grade,
  [string]$Subject,
  [string]$SrcRoot,
  [string]$DstRoot
)
$manifest = Get-Content 'C:\Users\Admin\aschool-session-recovery\real-lessons-manifest.txt'
$prefix = "$Grade/$Subject/"
$names = $manifest | Where-Object { $_.StartsWith($prefix) } | ForEach-Object { $_.Substring($prefix.Length) }

$srcLessonsDir = Join-Path $SrcRoot "$Grade\$Subject\lessons"
$dstLessonsDir = Join-Path $DstRoot "$Grade\$Subject\lessons"
New-Item -ItemType Directory -Force -Path $dstLessonsDir | Out-Null

$items = Get-ChildItem -LiteralPath $srcLessonsDir
$map = @{}
foreach ($it in $items) { $map[$it.Name] = $it.FullName }

$ok = 0; $fail = 0
foreach ($n in $names) {
  if ($map.ContainsKey($n)) {
    $dst = Join-Path $dstLessonsDir $n
    try {
      Copy-Item -LiteralPath $map[$n] -Destination $dst -Recurse -Force -ErrorAction Stop
      $ok++
    } catch {
      $fail++
      Write-Output "FAIL: $n"
    }
  } else {
    $fail++
    Write-Output "NOTFOUND: $n"
  }
}
Write-Output "GROUP $Grade/$Subject DONE ok=$ok fail=$fail total=$($names.Count)"
