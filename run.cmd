@echo off
setlocal enabledelayedexpansion

set PROJECT_DIR=%~dp0
set REPO_DIR=%PROJECT_DIR%..\repository

echo Starting Spring Boot application...
mvn -f "%PROJECT_DIR%\pom.xml" -Dmaven.repo.local="%REPO_DIR%" spring-boot:run

endlocal
