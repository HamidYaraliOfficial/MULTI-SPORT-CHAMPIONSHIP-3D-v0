# MULTI-SPORT CHAMPIONSHIP 3D

**Created by Hamid & Hamed Yarali · حمید یارعلی و حامد یارعلی**

> A mobile-first, offline multi-sport skill-challenge game prototype with a Persian/English interface, local career progression, championship events, a Progressive Web App build, and an Android WebView project.
>
> یک نمونه اولیه بازی ورزشی چندرشته‌ای و آفلاین با رابط فارسی و انگلیسی، پیشرفت حرفه‌ای محلی، رویدادهای قهرمانی، نسخه وب قابل نصب و پروژه پوسته اندروید.

---

## فارسی | معرفی پروژه

### درباره بازی

**MULTI-SPORT CHAMPIONSHIP 3D** یک مجموعه ورزشی برای موبایل است که ۱۷ رشته را در یک برنامه گرد هم می‌آورد. نسخه فعلی یک نمونه اولیه قابل اجرا و توسعه‌پذیر است: کاربر رشته ورزشی را انتخاب می‌کند، وارد چالش مهارتی می‌شود، امتیاز می‌گیرد و رکوردهای او روی دستگاه ذخیره می‌شوند.

این نسخه هنوز شبیه‌ساز کامل سه‌بعدی هر رشته نیست. مسابقه‌های فعلی به شکل چالش‌های مهارتی دوبعدی/۲٫۵بعدی با صحنه‌های Canvas و کنترل لمسی پیاده‌سازی شده‌اند. عبارت «3D» نام محصول و جهت توسعه آینده را نشان می‌دهد، نه ادعای وجود شبیه‌سازی کامل سه‌بعدی در نسخه ۰٫۱٫۰.

### رشته‌های موجود

1. بسکتبال
2. تنیس
3. بوکس
4. گلف
5. بدمینتون
6. تنیس روی میز
7. دوومیدانی
8. شنا
9. ژیمناستیک
10. تیراندازی با کمان
11. تیراندازی ورزشی
12. شمشیربازی
13. دوچرخه‌سواری
14. وزنه‌برداری
15. قایقرانی
16. شیرجه
17. اسکیت‌بورد

هر رشته کارت اختصاصی، نام، راهنمای حرکت و چالش قابل اجرا دارد. مکانیک‌ها متناسب با خانواده ورزش‌ها طراحی شده‌اند؛ برای مثال شوت زمان‌بندی‌شده در بسکتبال، رالی در ورزش‌های راکتی، حمله/دفاع در بوکس و شمشیربازی و حفظ ریتم در ورزش‌های استقامتی.

### تصاویر پروژه و پیش‌نمایش رابط

این تصاویر برای نمایش جهت بصری و چیدمان رابط آماده شده‌اند؛ پیش‌نمایش طراحی هستند و نه اسکرین‌شات خام از اجرای APK.

![پیش‌نمایش صفحه اصلی](screenshots/store-home-1600x900.png)

![پیش‌نمایش مسابقه](screenshots/store-gameplay-1600x900.png)

![پیش‌نمایش موبایل](screenshots/store-home-900x1600.png)

### امکانات نسخه ۰٫۱٫۰

- ۱۷ رشته ورزشی در یک برنامه
- رابط کاربری فارسی و انگلیسی
- حالت مسابقه سریع
- رویدادهای قهرمانی آفلاین
- سیستم Career و امتیاز تجربه (XP)
- ثبت بهترین رکورد هر رشته
- ذخیره محلی با `localStorage`
- کنترل لمسی و کنترل صفحه‌کلید در نسخه وب
- صحنه مسابقه Canvas واکنش‌گرا
- PWA با manifest و service worker برای نصب از مرورگر
- پروژه Android Studio مبتنی بر WebView و فایل‌های محلی
- لوگو، آیکن، تصویر معرفی و فایل‌های متن فروشگاه

### اجرای نسخه وب

نیازی به نصب کتابخانه خارجی یا دریافت asset از اینترنت نیست. در پوشه `web` یک سرور محلی اجرا کن:

```bash
cd web
python -m http.server 8080
```

سپس در مرورگر باز کن:

```text
http://localhost:8080
```

برای نصب PWA روی اندروید، پروژه را روی یک هاست HTTPS (برای نمونه GitHub Pages) منتشر کن و در Chrome گزینه **Install app / Add to Home screen** را انتخاب کن. فایل‌های بازی پس از بارگذاری اولیه از طریق service worker cache می‌شوند. همچنین Workflow موجود در `.github/workflows/android-debug-apk.yml` پس از push یا اجرای دستی، APK آزمایشی را در بخش Actions به‌صورت Artifact ارائه می‌کند.

### ساخت APK اندروید

پوشه `android` یک پروژه Android Studio است که بازی را از `app/src/main/assets` و به‌صورت آفلاین در WebView اجرا می‌کند.

پیش‌نیازها:

- Android Studio سازگار با Android Gradle Plugin 8.7.3
- Android SDK Platform 35
- JDK 17 یا بالاتر
- Gradle 8.9 یا نسخه سازگار با AGP 8.7.3

سپس:

```bash
cd android
gradle assembleDebug
```

یا اسکریپت آماده را اجرا کن:

```bash
./scripts/build-apk.sh
```

راهنمای فارسی و انگلیسی ساخت و امضای نسخه انتشار در این فایل‌ها قرار دارد:

- [`docs/ANDROID_BUILD_FA.md`](docs/ANDROID_BUILD_FA.md)
- [`docs/ANDROID_BUILD_EN.md`](docs/ANDROID_BUILD_EN.md)
- [`docs/ASSET_CREDITS.md`](docs/ASSET_CREDITS.md)

**توجه:** در محیطی که این بسته ساخته شد، Android SDK، Gradle و ابزارهای تولید/امضای APK نصب نبودند. به همین دلیل APK نهایی در ZIP قرار نگرفته است. پروژه منبع Android Studio و اسکریپت ساخت آماده است؛ پس از بازکردن در محیط دارای Android SDK می‌توان APK را ساخت. هیچ فایل ساختگی با پسوند APK ارائه نشده است.

### انتشار در کافه‌بازار و مایکت

متن معرفی فارسی و انگلیسی، تصاویر معرفی و لوگو در این مسیرها قرار دارند:

- [`docs/STORE_LISTING_FA.md`](docs/STORE_LISTING_FA.md)
- [`docs/STORE_LISTING_EN.md`](docs/STORE_LISTING_EN.md)
- [`store-assets/`](store-assets/)
- [`screenshots/`](screenshots/)

فایل‌های `store-home-*` و `store-gameplay-*` و `store-career-*` پیش‌نمایش‌های طراحی‌شده براساس رابط فعلی هستند، نه اسکرین‌شات خام از اجرای برنامه. پیش از ارسال نهایی به فروشگاه، آن‌ها را با اسکرین‌شات مستقیم از APK نهایی جایگزین و الزامات اندازه/فرمت روز فروشگاه را در پنل ناشر بررسی کن.

برای انتشار، APK یا AAB نسخه Release باید با keystore خصوصی ناشر امضا شود. کلید و رمز آن را در مخزن GitHub قرار نده.

### ساختار پروژه

```text
MULTI-SPORT-CHAMPIONSHIP-3D/
├── web/                         # PWA و بازی وب آفلاین
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   ├── manifest.webmanifest
│   ├── service-worker.js
│   └── assets/
├── android/                     # پروژه Android Studio / WebView
│   └── app/src/main/
│       ├── java/.../MainActivity.java
│       ├── assets/               # کپی آفلاین نسخه وب
│       └── res/                  # آیکن و تم برنامه
├── docs/                        # متن فروشگاه و راهنمای ساخت
├── screenshots/                 # پیش‌نمایش‌های رابط کاربری
├── store-assets/                # لوگو و گرافیک تبلیغاتی
├── scripts/                     # ساخت APK و رندر پیش‌نمایش‌ها
├── LICENSE
└── README.md
```

### حریم خصوصی

سیاست فارسی و انگلیسی: [`PRIVACY_POLICY_FA.md`](docs/PRIVACY_POLICY_FA.md) و [`PRIVACY_POLICY_EN.md`](docs/PRIVACY_POLICY_EN.md).

نسخه فعلی حساب آنلاین، تبلیغات، تحلیل‌گر شخص ثالث یا ارسال داده به سرور ندارد. نام نمایشی، امتیازها و رکوردها به‌صورت محلی روی دستگاه ذخیره می‌شوند. پاک‌کردن داده‌های برنامه یا پاک‌کردن site data در مرورگر می‌تواند این اطلاعات را حذف کند.

### سازندگان

**حمید یارعلی و حامد یارعلی**  
**Hamid & Hamed Yarali**

---

## English | Project Overview

### About

**MULTI-SPORT CHAMPIONSHIP 3D** brings 17 sports into one mobile application. Version 0.1.0 is a playable, expandable prototype: choose a sport, enter a skill challenge, earn points and save personal records locally.

This release is not yet a full 3D simulation of every sport. Current events are implemented as 2D/2.5D skill challenges using Canvas scenes and touch controls. “3D” is the product name and long-term visual direction, not a claim that the current prototype contains complete 3D sports simulation.

### Sports

Basketball, Tennis, Boxing, Golf, Badminton, Table Tennis, Athletics, Swimming, Gymnastics, Archery, Sport Shooting, Fencing, Cycling, Weightlifting, Rowing, Diving and Skateboarding.

### Screenshots and UI previews

These images show the intended current UI layout and are design previews, not raw screenshots captured from a running APK.

![Home UI preview](screenshots/store-home-1600x900.png)

![Match UI preview](screenshots/store-gameplay-1600x900.png)

![Mobile UI preview](screenshots/store-home-900x1600.png)

### Version 0.1.0 features

- 17 sports in one app
- Persian and English UI
- Quick Match challenges
- Offline championship events
- Career progression and XP
- Per-sport personal best records
- Local progress persistence with `localStorage`
- Touch controls and keyboard support in the web build
- Responsive Canvas match scenes
- Installable PWA with manifest and service worker
- Android Studio WebView shell with bundled offline assets
- Logo, app icon, promotional artwork and store copy

### Run the web build

No external JavaScript package or remote asset is required. Run a local static server:

```bash
cd web
python -m http.server 8080
```

Open `http://localhost:8080` in a browser.

To install on Android as a PWA, publish the `web` folder to an HTTPS host (for example GitHub Pages), open it in Chrome and choose **Install app / Add to Home screen**. The service worker caches the app files for offline use after the first successful load. The GitHub Actions workflow at `.github/workflows/android-debug-apk.yml` also builds a debug APK and uploads it as an Actions artifact after a push or manual run.

### Android build

The `android` folder is an Android Studio project. It opens the bundled app from `app/src/main/assets` in a local WebView, so gameplay does not require network access.

Requirements: Android Studio compatible with AGP 8.7.3, Android SDK Platform 35, JDK 17+ and Gradle 8.9 or a compatible version.

```bash
cd android
gradle assembleDebug
```

Or run `./scripts/build-apk.sh`.

**Build limitation:** Android SDK, Gradle and APK build/signing tools were not installed in the environment used to assemble this archive. Therefore, a final APK is not included. The Android Studio source project and build scripts are included; build the APK in an Android SDK environment. No fake `.apk` file has been supplied.

### Bazaar and Myket submission materials

Bilingual store copy, a feature graphic, app icon and UI preview images are included in `docs/`, `store-assets/` and `screenshots/`.

Images named `store-home-*`, `store-gameplay-*` and `store-career-*` are designed UI preview compositions based on the current interface, not raw screenshots captured from a running APK. Replace them with direct device screenshots from the final APK before store submission, and confirm the current store-specific image requirements in the publisher dashboard.

Release APK/AAB files must be signed with the publisher's private release keystore. Never commit the keystore or passwords to this repository.

### Privacy

Privacy texts: [`PRIVACY_POLICY_FA.md`](docs/PRIVACY_POLICY_FA.md) and [`PRIVACY_POLICY_EN.md`](docs/PRIVACY_POLICY_EN.md).

The current prototype has no online account, advertising SDK, third-party analytics or server upload. Display name, scores and records are saved locally on the device. Clearing app data or browser site data may delete this progress.

### Credits

**Created by Hamid & Hamed Yarali**  
**سازندگان: حمید یارعلی و حامد یارعلی**

---

## License

See [`LICENSE`](LICENSE). The source code is provided under the MIT License. Check third-party asset licenses before adding external assets to a future release.
