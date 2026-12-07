#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
: "${MSC_KEYSTORE_PATH:?Set MSC_KEYSTORE_PATH to your release keystore file}"
: "${MSC_KEYSTORE_PASSWORD:?Set MSC_KEYSTORE_PASSWORD}"
: "${MSC_KEY_ALIAS:?Set MSC_KEY_ALIAS}"
: "${MSC_KEY_PASSWORD:?Set MSC_KEY_PASSWORD}"
command -v gradle >/dev/null 2>&1 || { echo "Gradle not found." >&2; exit 2; }
python3 "$ROOT/scripts/sync-android-assets.py"
cd "$ROOT/android"
gradle --no-daemon assembleRelease
mkdir -p "$ROOT/release"
cp app/build/outputs/apk/release/app-release.apk "$ROOT/release/Multi-Sport-Championship-3D-release.apk"
echo "Built signed release APK: $ROOT/release/Multi-Sport-Championship-3D-release.apk"
