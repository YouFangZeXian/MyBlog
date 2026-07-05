@echo off
setlocal

set MAVEN_PROJECTBASEDIR=%~dp0
set WRAPPER_JAR="%MAVEN_PROJECTBASEDIR%.mvn\wrapper\maven-wrapper.jar"
set JAVA_HOME_PATH=D:\MCLDownload\ext\jre-v64-220420\jdk17

if not exist %WRAPPER_JAR% (
    echo Maven Wrapper JAR not found. Please ensure it exists.
    exit /b 1
)

echo Starting Maven Wrapper...
"%JAVA_HOME_PATH%\bin\java.exe" -jar %WRAPPER_JAR% -Dmaven.multiModuleProjectDirectory="%MAVEN_PROJECTBASEDIR%" %*

endlocal
