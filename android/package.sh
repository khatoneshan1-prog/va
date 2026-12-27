#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
: "${ANDROID_JAR:?Set ANDROID_JAR to API 35 android.jar}"
: "${BUILD_TOOLS:?Set BUILD_TOOLS to the directory of Android build tools 35.0.0}"
: "${VILLA_STORE:?Set VILLA_STORE to a PKCS12 keystore outside this checkout}"
: "${VILLA_PASSWORD_FILE:?Specify an external password file}"
dest="${1:-$PWD/Abandoned-Villa.apk}"
out="$(mktemp -d "$PWD/android/out.XXXXXXXX")"
mkdir -p "$out"/{classes,res/drawable-nodpi,assets/game,dex}
npm run build
cp -r assets game.js index.html game.webmanifest style.css "$out/assets/game/"
cp assets/icon.png "$out/res/drawable-nodpi/icon.png"
"$BUILD_TOOLS/aapt2" compile --dir "$out/res" -o "$out/res.zip"
"$BUILD_TOOLS/aapt2" link -I "$ANDROID_JAR" --manifest android/AndroidManifest.xml -A "$out/assets" -o "$out/base.apk" "$out/res.zip"
if [[ -n "${ECJ:-}" ]];then
 java -jar "$ECJ" -nowarn -1.8 -proc:none -bootclasspath "$ANDROID_JAR" -d "$out/classes" android/src/Game.java
else
 javac -source 8 -target 8 -bootclasspath "$ANDROID_JAR" -d "$out/classes" android/src/Game.java
fi
"$BUILD_TOOLS/d8" --release --min-api 26 --lib "$ANDROID_JAR" --output "$out/dex" "$out"/classes/studio/s2007/abandonedvilla/*.class
zip -qj "$out/base.apk" "$out/dex/classes.dex"
"$BUILD_TOOLS/zipalign" -f -p 4 "$out/base.apk" "$out/aligned.apk"
"$BUILD_TOOLS/apksigner" sign --ks "$VILLA_STORE" --ks-pass "file:$VILLA_PASSWORD_FILE" --out "$dest" "$out/aligned.apk"
"$BUILD_TOOLS/apksigner" verify --verbose --print-certs "$dest"
"$BUILD_TOOLS/zipalign" -c -p 4 "$dest"
