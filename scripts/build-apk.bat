@echo off
setlocal
cd /d "%~dp0..\android"
where gradle >nul 2>nul
if errorlevel 1 (
  echo Gradle not found. Install Android Studio and Gradle 8.9 or later.
  exit /b 2
)
gradle --no-daemon assembleDebug
if errorlevel 1 exit /b 1
if not exist ..\release mkdir ..\release
copy app\build\outputs\apk\debug\app-debug.apk ..\release\Multi-Sport-Championship-3D-debug.apk
endlocal
