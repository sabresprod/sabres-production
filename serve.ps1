$root = "C:\Users\tzaba\.gemini\antigravity\scratch\sabres-production"
$port = 8080
$url  = "http://localhost:$port/"

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($url)
$listener.Start()

Write-Host ""
Write-Host "  ========================================" -ForegroundColor Cyan
Write-Host "   SABRES PRODUCTION — Local Preview" -ForegroundColor Yellow
Write-Host "   http://localhost:$port" -ForegroundColor Green
Write-Host "   Press Ctrl+C to stop the server" -ForegroundColor Gray
Write-Host "  ========================================" -ForegroundColor Cyan
Write-Host ""

Start-Process "http://localhost:$port"

$mimeTypes = @{
  '.html' = 'text/html; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.js'   = 'application/javascript; charset=utf-8'
  '.png'  = 'image/png'
  '.jpg'  = 'image/jpeg'
  '.jpeg' = 'image/jpeg'
  '.gif'  = 'image/gif'
  '.svg'  = 'image/svg+xml'
  '.ico'  = 'image/x-icon'
  '.mp4'  = 'video/mp4'
  '.webm' = 'video/webm'
  '.woff' = 'font/woff'
  '.woff2'= 'font/woff2'
  '.json' = 'application/json'
}

try {
  while ($listener.IsListening) {
    $ctx  = $listener.GetContext()
    $req  = $ctx.Request
    $res  = $ctx.Response

    $localPath = $req.Url.LocalPath
    if ($localPath -eq '/') { $localPath = '/index.html' }
    $localPath = $localPath.TrimStart('/').Replace('/', '\')
    $filePath  = Join-Path $root $localPath

    if (Test-Path $filePath -PathType Leaf) {
      $ext  = [IO.Path]::GetExtension($filePath).ToLower()
      $mime = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { 'application/octet-stream' }
      $data = [IO.File]::ReadAllBytes($filePath)
      $res.ContentType     = $mime
      $res.ContentLength64 = $data.Length
      $res.StatusCode      = 200
      $res.OutputStream.Write($data, 0, $data.Length)
      Write-Host "  200  $($req.Url.LocalPath)" -ForegroundColor DarkGray
    } else {
      $res.StatusCode = 404
      $msg = [Text.Encoding]::UTF8.GetBytes("404 Not Found: $localPath")
      $res.ContentLength64 = $msg.Length
      $res.OutputStream.Write($msg, 0, $msg.Length)
      Write-Host "  404  $($req.Url.LocalPath)" -ForegroundColor Red
    }
    $res.Close()
  }
} finally {
  $listener.Stop()
  Write-Host "Server stopped." -ForegroundColor Yellow
}
