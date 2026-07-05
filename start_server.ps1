$project = $PSScriptRoot
$repo = Join-Path (Split-Path $project -Parent) "repository"

Write-Host "Starting Spring Boot application on port 8084..."
& mvn -f "$project\pom.xml" "-Dmaven.repo.local=$repo" spring-boot:run
