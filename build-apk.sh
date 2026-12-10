#!/usr/bin/env bash
set -euo pipefail

echo "📦 Installing npm dependencies..."
npm install

echo "🔑 Ensuring debug signing keystore exists..."
if [ ! -f android/app/debug.keystore ]; then
  keytool -genkeypair -v -storetype PKCS12 -keystore android/app/debug.keystore     -alias androiddebugkey -keyalg RSA -keysize 2048 -validity 10000     -storepass android -keypass android -dname "CN=Android Debug,O=Android,C=US"
fi

echo "📱 Bundling offline JS + 30-day Kannada curriculum and building standalone APK..."
cd android
./gradlew assembleRelease

echo "✅ Standalone offline APK ready at:"
echo "   android/app/build/outputs/apk/release/app-release.apk"
