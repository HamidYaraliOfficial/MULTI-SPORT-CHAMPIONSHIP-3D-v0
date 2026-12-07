#!/usr/bin/env python3
"""Copy the offline PWA build into the Android WebView asset directory."""
from pathlib import Path
import shutil
ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'web'
TARGET = ROOT / 'android/app/src/main/assets'
TARGET.mkdir(parents=True, exist_ok=True)
for child in SOURCE.iterdir():
    destination = TARGET / child.name
    if child.is_dir():
        if destination.exists():
            shutil.rmtree(destination)
        shutil.copytree(child, destination)
    else:
        shutil.copy2(child, destination)
print(f'Synced {SOURCE} -> {TARGET}')
