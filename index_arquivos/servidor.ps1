# Servidor local do site: so atende o proprio computador (localhost)
param([int]$Porta = 8000, [switch]$SemNavegador)
$raiz = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$sep = [IO.Path]::DirectorySeparatorChar
$tipos = @{ '.html'='text/html; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.css'='text/css; charset=utf-8'
            '.mp4'='video/mp4'; '.webm'='video/webm'; '.jpg'='image/jpeg'; '.png'='image/png' }
$servidor = New-Object Net.HttpListener
$servidor.Prefixes.Add("http://localhost:$Porta/")
try { $servidor.Start() } catch { Write-Host "Nao foi possivel abrir. O site ja esta aberto em outra janela?"; exit 1 }
Write-Host "Site em http://localhost:$Porta/  -  deixe esta janela aberta."
if (-not $SemNavegador) { Start-Process "http://localhost:$Porta/index.html" }

while ($servidor.IsListening) {
  $pedido = $servidor.GetContext()
  $resposta = $pedido.Response
  try {
    $caminho = [Uri]::UnescapeDataString($pedido.Request.Url.AbsolutePath).TrimStart('/')
    if (-not $caminho) { $caminho = 'index.html' }
    $arquivo = [IO.Path]::GetFullPath((Join-Path $raiz $caminho))
    if (-not $arquivo.StartsWith($raiz.TrimEnd($sep) + $sep) -or -not (Test-Path -LiteralPath $arquivo -PathType Leaf)) {
      $resposta.StatusCode = 404
    } else {
      $tipo = $tipos[[IO.Path]::GetExtension($arquivo).ToLower()]
      if ($tipo) { $resposta.ContentType = $tipo }
      $resposta.AddHeader('Accept-Ranges', 'bytes')
      $resposta.AddHeader('Cache-Control', 'no-cache')
      $fluxo = [IO.File]::Open($arquivo, 'Open', 'Read', 'ReadWrite')
      try {
        $inicio = [long]0; $fim = $fluxo.Length - 1
        # videos sao enviados em pedacos, para nao travar o restante do site
        if ($pedido.Request.Headers['Range'] -match 'bytes=(\d+)-(\d*)') {
          $inicio = [long]$Matches[1]
          if ($Matches[2]) { $fim = [Math]::Min([long]$Matches[2], $fim) }
          $fim = [Math]::Min($fim, $inicio + 2MB - 1)
          $resposta.StatusCode = 206
          $resposta.AddHeader('Content-Range', "bytes $inicio-$fim/$($fluxo.Length)")
        }
        $resta = $fim - $inicio + 1
        $resposta.ContentLength64 = $resta
        $null = $fluxo.Seek($inicio, 'Begin')
        $bloco = New-Object byte[] 65536
        while ($resta -gt 0) {
          $lido = $fluxo.Read($bloco, 0, [int][Math]::Min($bloco.Length, $resta))
          if ($lido -le 0) { break }
          $resposta.OutputStream.Write($bloco, 0, $lido)
          $resta -= $lido
        }
      } finally { $fluxo.Close() }
    }
  } catch { } finally { try { $resposta.Close() } catch { } }
}
