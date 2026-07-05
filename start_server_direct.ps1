$project = $PSScriptRoot
$repo = Join-Path (Split-Path $project -Parent) "repository"

Start-Process -FilePath "mvn" -ArgumentList "-f", "$project\pom.xml", "-Dmaven.repo.local=$repo", "spring-boot:run" -WorkingDirectory $project -NoNewWindow -Wait
