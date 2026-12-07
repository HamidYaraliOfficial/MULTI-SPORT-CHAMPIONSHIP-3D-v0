# ساخت فایل نصب اندروید

## پیش‌نیازها
- Android Studio (نسخه‌ای که Android Gradle Plugin 8.7.3 را پشتیبانی کند)
- Android SDK Platform 35
- JDK 17 یا بالاتر (JDK 21 نیز قابل استفاده است)
- Gradle سازگار با Android Gradle Plugin 8.7.3؛ ترجیحاً Gradle 8.9

## ساخت APK آزمایشی
1. پوشه `android` را در Android Studio باز کنید.
2. اجازه دهید Gradle Sync انجام شود.
3. در صورت درخواست، Android SDK Platform 35 را از SDK Manager نصب کنید.
4. از منوی Build گزینه Build Bundle(s) / APK(s) > Build APK(s) را انتخاب کنید.
5. خروجی معمولاً در `android/app/build/outputs/apk/debug/app-debug.apk` قرار می‌گیرد.

یا در محیطی که Gradle نصب شده است:

```bash
./scripts/build-apk.sh
```

## ساخت نسخه Release امضاشده
یک keystore اختصاصی بسازید و اطلاعات آن را فقط در متغیرهای محیطی قرار دهید؛ فایل keystore و رمزها را در GitHub بارگذاری نکنید.

Linux/macOS:

```bash
export MSC_KEYSTORE_PATH="/absolute/path/to/release-key.jks"
export MSC_KEYSTORE_PASSWORD="YOUR_STORE_PASSWORD"
export MSC_KEY_ALIAS="YOUR_KEY_ALIAS"
export MSC_KEY_PASSWORD="YOUR_KEY_PASSWORD"
./scripts/build-release-apk.sh
```

برای انتشار در فروشگاه‌ها، از کلید انتشار امن و ثابت پروژه استفاده کنید. از کلید debug برای انتشار استفاده نکنید.

## خروجی فروشگاه
- APK: برای نصب مستقیم یا فروشگاه‌هایی که APK قبول می‌کنند.
- AAB: در صورت نیاز فروشگاه، با دستور `gradle :app:bundleRelease` ساخته می‌شود.
- نسخه فعلی از Android WebView و فایل‌های محلی استفاده می‌کند و برای اجرای هسته بازی به اینترنت نیاز ندارد.

## محدودیت محیط ساخت فعلی
پروژه منبع Android Studio آماده شده است، اما در محیط تولید این بسته Android SDK، Gradle و ابزارهای امضای APK موجود نبودند؛ بنابراین APK نهایی در این بسته ساخته نشده است. APK ساختگی یا فایل با پسوند APK غیرقابل نصب ارائه نشده است.
