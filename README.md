# VDE Program: Android app

This folder is a complete Android Studio project. It builds an app that holds the whole Vehicle Dynamics & Motorsport Engineering program: curriculum, Semester 1 syllabi, study guides, interactive calculators and quizzes.

- Works fully offline. The app asks for **no permissions**.
- Your progress and quiz scores are saved on the phone.
- The phone's back button steps back through pages you visited.
- Runs on Android 7.0 and newer.

## Build it with Android Studio (about 15 minutes the first time)

1. Install **Android Studio** (free) from developer.android.com/studio on your computer.
2. Unzip this folder somewhere easy to find, like your Documents folder.
3. Open Android Studio and choose **Open**, then select the `VDEProgram` folder.
4. Wait for the bottom status bar to finish "Gradle sync". The first time, it downloads Gradle and the Android build tools, which can take several minutes. If it asks to trust the project, choose **Trust Project**. If it offers to create a Gradle wrapper, say yes.
5. From the top menu choose **Build → Build App Bundle(s) / APK(s) → Build APK(s)**.
6. When it finishes, click **locate** in the pop-up. The file is `app/build/outputs/apk/debug/app-debug.apk`.

## Put it on your phone

**Option A: copy the file.**
1. Copy `app-debug.apk` to your phone (USB cable, Google Drive, or email it to yourself).
2. On the phone, tap the file. Android will ask you to allow installs from that app (Files, Drive or Gmail). Allow it for that app only.
3. Tap **Install**. The app appears as **VDE Program** with a blue wheel icon.

**Option B: install straight from Android Studio.**
1. On the phone: Settings → About phone → tap **Build number** 7 times to turn on Developer options.
2. Settings → System → Developer options → turn on **USB debugging**.
3. Plug the phone into the computer, accept the prompt on the phone, then press the green **Run ▶** button in Android Studio.

## No Android Studio? Build it on GitHub instead

1. Create a free GitHub account and a new repository.
2. Upload everything in this folder, including the hidden `.github` folder.
3. Open the repository's **Actions** tab. The "Build APK" job runs on its own.
4. When it shows a green check, open the run and download **VDE-Program-apk**. Unzip it to get `app-debug.apk`, then follow "Put it on your phone".

## Windows program (VDE-Program.exe)

`desktop/` holds a small Windows program that shows the same pages in its own window (Microsoft Edge WebView2, built into Windows 10 and 11). GitHub builds it on every push next to the APK, and both appear on the Releases page.

- **Install:** download `VDE-Program.exe`, move it to a folder you own (Documents works), and double-click it. Right-click → **Send to → Desktop (create shortcut)** for a shortcut.
- **"Windows protected your PC":** the program isn't code-signed, so SmartScreen warns the first time. Click **More info → Run anyway**.
- **Saved data** (progress, downloaded material) lives in `%LOCALAPPDATA%\VDEProgram`, so it survives updates.
- **Updates itself:** new course material arrives on its own. When `exe` in `web/version.json` is higher than the running version, the program downloads the new .exe and swaps it in; the next start runs it. To ship one, raise `<Version>` in `desktop/VDEProgram.csproj` and `EXE` in `tools/build.py` together.

## Automatic updates

From app version 1.2, the program updates itself. Each time it opens while online it reads `web/version.json` from this repository:

- **New course material** (`web/bundle.json`) downloads in the background. A green bar says **Update downloaded**; tap **Reload now**. No reinstall needed. This works the same in the desktop file `VDE_Program.html`.
- **New app version** (when the `apk` number in `version.json` is higher than the installed one): a bar offers **Download the app**, which gets the latest release APK. Install it over the old one; progress is kept.

Updates only work while this repository is **public**, because the app downloads without signing in. Offline, the program keeps working with the newest material it already has. **Progress → Check for updates now** checks on demand.

To publish new material: rebuild with `build.py`, copy the output to `app/src/main/assets/index.html` and the `web/` folder, and push. To ship a new APK, also raise `versionCode` in `app/build.gradle.kts` and `APK` in `build.py`.

## "App not installed"

Android only installs an update if it is signed with the same key as the app already on the phone. Every build here is signed with one permanent key, stored as the private repository secret **VDE_SIGNING** (never in the code). If that secret is missing, the build stops with an error instead of making an APK that won't install.

Builds made before this change used a random key each time. If one of those is on your phone, uninstall it once, then install the new APK. After that, updates install over each other.

## Why the phone warns you

Apps installed outside the Play Store are signed with a developer "debug" key, so Android shows an "unknown app" prompt. That is normal for an app you built yourself.
