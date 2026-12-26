$chrome='C:\Program Files\Google\Chrome\Application\chrome.exe'
$url='file:///C:/Users/Amit%20Chaurasiya/Desktop/WORK/Portfolio/index.html'
$dir='C:\Users\Amit Chaurasiya\Desktop\WORK\Portfolio\shots'
$log='C:\Users\Amit Chaurasiya\Desktop\WORK\Portfolio\.tmp-shots.log'
foreach($w in @(390,430,768,1024,1440)){
  $h=760
  if($w -ge 768){ $h=820 }
  foreach($kind in @('hero','full')){
    $shot=Join-Path $dir ('{0}-{1}.png' -f $kind,$w)
    if(Test-Path $shot){ continue }
    if($kind -eq 'hero'){ $vh=$h } else { $vh=4200 }
    $prof=Join-Path $env:TEMP ('kc{0}{1}' -f $w,$kind)
    if(Test-Path $prof){ Remove-Item $prof -Recurse -Force -ErrorAction SilentlyContinue }
    $pargs=@('--headless=new','--disable-gpu','--hide-scrollbars','--force-device-scale-factor=1','--no-first-run',('--user-data-dir={0}' -f $prof),('--window-size={0},{1}' -f $w,$vh),('--screenshot={0}' -f $shot),$url)
    & $chrome @pargs | Out-Null
    Remove-Item $prof -Recurse -Force -ErrorAction SilentlyContinue
    Add-Content -Path $log -Value ('{0} {1}px exists={2}' -f $kind,$w,(Test-Path $shot))
  }
}
Add-Content -Path $log -Value 'ALL-DONE'
