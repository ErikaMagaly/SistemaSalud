$BASE = "http://localhost:3000"

Write-Host "`n🔓 FASE 1: Probando rutas protegidas sin estar logueado..." -ForegroundColor Cyan
Write-Host "======================================================"

$RUTAS = @(
  "/admin/pacientes",
  "/admin/vacunas",
  "/admin/establecimientos",
  "/admin/registros",
  "/personal/pacientes",
  "/personal/vacunacion/nuevo-registro"
)

foreach ($RUTA in $RUTAS) {
    Write-Host -NoNewline "Probando GET $RUTA: "
    
    try {
        # Evitamos que PowerShell lance un error rojo si da 401/403/307
        $response = Invoke-WebRequest -Uri "$BASE$RUTA" -Method Get -MaximumRedirection 0 -ErrorAction SilentlyContinue
        $statusCode = $response.StatusCode
    } catch {
        $statusCode = $_.Exception.Response.StatusCode.value__
    }

    if ($statusCode -eq 307 -or $statusCode -eq 308 -or $statusCode -eq 401 -or $statusCode -eq 403) {
        Write-Host "✅ SEGURO (Bloqueado/Redirigido, Codigo $statusCode)" -ForegroundColor Green
    } else {
        Write-Host "❌ VULNERABLE (Se pudo acceder, Codigo $statusCode)" -ForegroundColor Red
    }
}

Write-Host "`n📊 Pruebas completadas." -ForegroundColor Cyan
