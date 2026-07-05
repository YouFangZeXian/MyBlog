#!/bin/sh
# Maven Wrapper startup script for Unix

MAVEN_PROJECTBASEDIR="${MAVEN_BASEDIR:-$(dirname "$0")}"
WRAPPER_JAR="$MAVEN_PROJECTBASEDIR/.mvn/wrapper/maven-wrapper.jar"
WRAPPER_URL="https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper/3.2.0/maven-wrapper-3.2.0.jar"

if [ ! -f "$WRAPPER_JAR" ]; then
    echo "Downloading Maven Wrapper..."
    if command -v wget > /dev/null; then
        wget -q "$WRAPPER_URL" -O "$WRAPPER_JAR"
    elif command -v curl > /dev/null; then
        curl -sL "$WRAPPER_URL" -o "$WRAPPER_JAR"
    else
        echo "Neither wget nor curl found. Please install one of them."
        exit 1
    fi
fi

exec java -jar "$WRAPPER_JAR" "$@"
