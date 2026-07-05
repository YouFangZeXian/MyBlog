# Check if server is running on port 8084
$connection = Test-NetConnection -ComputerName 127.0.0.1 -Port 8084 -WarningAction SilentlyContinue
if ($connection.TcpTestSucceeded) {
    Write-Host "Server is already running on port 8084"
    exit 0
} else {
    Write-Host "Server is not running. Starting server..."
    $project = $PSScriptRoot
    $repo = Join-Path (Split-Path $project -Parent) "repository"
    Start-Process -FilePath "mvn" -ArgumentList "-f", "$project\pom.xml", "-Dmaven.repo.local=$repo", "spring-boot:run" -WorkingDirectory $project -NoNewWindow
    exit 1
}
