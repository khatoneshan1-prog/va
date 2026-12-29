#!/usr/bin/env bash
# Build an isolated preview using a temporary key. Never access a production keystore.
set -euo pipefail
cd "$(dirname "$0")/.."
: "${ANDROID_HOME:?Android SDK is required}"
scratch="$(mktemp -d)"
export ANDROID_JAR="$ANDROID_HOME/platforms/android-35/android.jar"
export BUILD_TOOLS="$ANDROID_HOME/build-tools/35.0.0"
export VILLA_STORE="$scratch/preview.p12"
export VILLA_PASSWORD_FILE="$scratch/password"
openssl rand -hex 24 > "$VILLA_PASSWORD_FILE"
keytool -genkeypair -alias preview -keystore "$VILLA_STORE" -storetype PKCS12 \
  -keyalg RSA -keysize 2048 -validity 365 -storepass:file "$VILLA_PASSWORD_FILE" \
  -dname "CN=Abandoned Villa 8 Preview" -noprompt
# Only edit a temporary copy. An explicit activity name keeps the Java namespace intact.
mkdir -p "$scratch/app"
cp -r android assets src package*.json index.html style.css build.mjs game.webmanifest "$scratch/app/"
ln -s "$PWD/node_modules" "$scratch/app/node_modules"
sed -i 's/package="studio.s2007.abandonedvilla"/package="studio.s2007.abandonedvilla.preview8"/;s/android:name=".Game"/android:name="studio.s2007.abandonedvilla.Game"/;s/android:label="Abandoned Villa"/android:label="Villa 8 Preview"/' "$scratch/app/android/AndroidManifest.xml"
apk="${1:-$PWD/Abandoned-Villa-Preview.apk}"
bash "$scratch/app/android/package.sh" "$apk"
"$BUILD_TOOLS/aapt" dump badging "$apk" | grep -F "package: name='studio.s2007.abandonedvilla.preview8'" > /dev/null
"$BUILD_TOOLS/aapt" dump badging "$apk" | grep -F "launchable-activity: name='studio.s2007.abandonedvilla.Game'" > /dev/null
unzip -p "$apk" assets/game/game.js | cmp - game.js
sha256sum "$apk"
