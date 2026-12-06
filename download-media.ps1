# Downloads the site images/video from the old Site123 CDN into assets\
$ErrorActionPreference = "Continue"
Set-Location -Path $PSScriptRoot
New-Item -ItemType Directory -Force -Path assets\img, assets\video | Out-Null
$files = @(
  @("assets/img/1200_5cdacc5da231c.jpg", "https://files.cdn-files-a.com/ready_uploads/media/14354/1200_5cdacc5da231c.jpg"),
  @("assets/img/1200_6036859484811.jpg", "https://files.cdn-files-a.com/ready_uploads/media/8093954/1200_6036859484811.jpg"),
  @("assets/img/1200_695aa423a9396.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_695aa423a9396.jpg"),
  @("assets/img/1200_695ae05aeeb91.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_695ae05aeeb91.jpg"),
  @("assets/img/1200_695ba27c37e81.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_695ba27c37e81.jpg"),
  @("assets/img/1200_695bacedcc8e3.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_695bacedcc8e3.jpg"),
  @("assets/img/1200_695cc2a3d522a.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_695cc2a3d522a.jpg"),
  @("assets/img/1200_695cd65498484.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_695cd65498484.jpg"),
  @("assets/img/1200_695d05ecb46ee.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_695d05ecb46ee.jpg"),
  @("assets/img/1200_695d075dc23a3.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_695d075dc23a3.jpg"),
  @("assets/img/1200_695d418643d1f.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_695d418643d1f.jpg"),
  @("assets/img/1200_695f6d4156c1f.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_695f6d4156c1f.jpg"),
  @("assets/img/1200_695fd9224054b.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_695fd9224054b.jpg"),
  @("assets/img/1200_69600bbeb727d.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_69600bbeb727d.jpg"),
  @("assets/img/1200_69603e6aa479b.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_69603e6aa479b.jpg"),
  @("assets/img/1200_696076719d42a.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_696076719d42a.jpg"),
  @("assets/img/1200_6960db07da356.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6960db07da356.jpg"),
  @("assets/img/1200_696111ea225ba.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_696111ea225ba.jpg"),
  @("assets/img/1200_696231d34b994.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_696231d34b994.jpg"),
  @("assets/img/1200_6963e95531d17.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6963e95531d17.jpg"),
  @("assets/img/1200_6963ee80d2511.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6963ee80d2511.jpg"),
  @("assets/img/1200_69640f29269bf.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_69640f29269bf.jpg"),
  @("assets/img/1200_69658fcb089f1.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_69658fcb089f1.jpg"),
  @("assets/img/1200_69659a3e5df41.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_69659a3e5df41.jpg"),
  @("assets/img/1200_6966679f52f8c.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6966679f52f8c.jpg"),
  @("assets/img/1200_6967481c4a5f5.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6967481c4a5f5.jpg"),
  @("assets/img/1200_696e46f888613.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_696e46f888613.jpg"),
  @("assets/img/1200_696e71de79c30.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_696e71de79c30.jpg"),
  @("assets/img/1200_696e799d2d1e6.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_696e799d2d1e6.jpg"),
  @("assets/img/1200_696ef37d1b482.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_696ef37d1b482.jpg"),
  @("assets/img/1200_696f320a544fd.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_696f320a544fd.jpg"),
  @("assets/img/1200_696ff1b5d56e6.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_696ff1b5d56e6.jpg"),
  @("assets/img/1200_6970004e1dc36.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6970004e1dc36.jpg"),
  @("assets/img/1200_697027704aa84.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_697027704aa84.jpg"),
  @("assets/img/1200_6973e67a15d19.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6973e67a15d19.jpg"),
  @("assets/img/1200_6976dba0423d4.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6976dba0423d4.jpg"),
  @("assets/img/1200_697793fe3d576.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_697793fe3d576.jpg"),
  @("assets/img/1200_6977dda46508c.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6977dda46508c.jpg"),
  @("assets/img/1200_6978026d0e4c4.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6978026d0e4c4.jpg"),
  @("assets/img/1200_697871e309920.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_697871e309920.jpg"),
  @("assets/img/1200_697a144f426c0.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_697a144f426c0.jpg"),
  @("assets/img/1200_6aef1d476413b.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6aef1d476413b.jpg"),
  @("assets/img/1200_6af1640c1f094.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6af1640c1f094.jpg"),
  @("assets/img/1200_6af42e7710bdb.jpg", "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6af42e7710bdb.jpg"),
  @("assets/img/1200_6b0cc483bbed2.jpg", "https://files.cdn-files-a.com/uploads/12615568/1200_6b0cc483bbed2.jpg"),
  @("assets/img/800_6af4327e5bd0c.jpg", "https://files.cdn-files-a.com/uploads/12615568/800_6af4327e5bd0c.jpg"),
  @("assets/video/normal_6b0cc4828e91c.mp4", "https://files.cdn-files-a.com/uploads/12615568/normal_6b0cc4828e91c.mp4")
)
foreach ($f in $files) {
  if (-not (Test-Path $f[0])) {
    try { Invoke-WebRequest -Uri $f[1] -OutFile $f[0] -UseBasicParsing; Write-Host "OK  $($f[0])" }
    catch { Write-Host "FAILED  $($f[0])" -ForegroundColor Red }
  }
}
Write-Host "Done."
