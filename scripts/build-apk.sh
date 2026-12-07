#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
if ! command -v gradle >/dev/null 2>&1; then
  echo "Gradle was not found. Install Android Studio (or Gradle 8.9+) and Android SDK Platform 35." >&2
  exit 2
fi
python3 "$ROOT/scripts/sync-android-assets.py"
cd "$ROOT/android"
gradle --no-daemon assembleDebug
mkdir -p "$ROOT/release"
cp app/build/outputs/apk/debug/app-debug.apk "$ROOT/release/Multi-Sport-Championship-3D-debug.apk"
echo "Built: $ROOT/release/Multi-Sport-Championship-3D-debug.apk"
