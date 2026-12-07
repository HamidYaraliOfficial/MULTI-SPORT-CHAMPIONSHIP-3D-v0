# Building the Android installer

## Requirements
- Android Studio compatible with Android Gradle Plugin 8.7.3
- Android SDK Platform 35
- JDK 17 or newer
- Gradle compatible with AGP 8.7.3 (Gradle 8.9 is recommended)

## Debug APK
1. Open the `android` folder in Android Studio.
2. Complete Gradle Sync.
3. Install Android SDK Platform 35 when prompted.
4. Select Build > Build Bundle(s) / APK(s) > Build APK(s).
5. The APK is normally written to `android/app/build/outputs/apk/debug/app-debug.apk`.

Alternatively, run:

```bash
./scripts/build-apk.sh
```

## Signed release APK
Create your own release keystore and pass its details through environment variables. Never commit the keystore or passwords to GitHub.

```bash
export MSC_KEYSTORE_PATH="/absolute/path/to/release-key.jks"
export MSC_KEYSTORE_PASSWORD="YOUR_STORE_PASSWORD"
export MSC_KEY_ALIAS="YOUR_KEY_ALIAS"
export MSC_KEY_PASSWORD="YOUR_KEY_PASSWORD"
./scripts/build-release-apk.sh
```

Use the same protected release key for future updates. Do not publish a debug-signed package.

## Store output
- APK for direct installation or stores that accept APK files.
- AAB can be generated with `gradle :app:bundleRelease` when required.
- The current Android app uses a local WebView bundle; gameplay does not require network access.

## Build environment limitation
The Android Studio source project is included, but Android SDK, Gradle and APK signing/build tools were not available in the environment used to assemble this archive. Therefore, a final installable APK is not included. No fake or non-installable APK file has been supplied.
