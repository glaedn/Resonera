# Android validation — 2026-07-18

## Result

PASS on a local Android 14/API 34 x86_64 emulator. A clean Expo prebuild produced a debug APK, the APK installed successfully, `com.glaedn.resonera/.MainActivity` cold-launched as the top resumed activity, the process remained alive, and the rendered Resonera home screen exposed the expected navigation and Kamiya entry point without a React Native or Android fatal error.

The device pass found and fixed two native-only build/runtime defects:

- React Native defines `window` without the browser-only `window.location`; the project query selector now treats a missing location as no query override and has a regression test.
- Expo SDK 51's generated Gradle settings expect `@react-native/gradle-plugin` to be root-resolvable. pnpm does not hoist that transitive package by default, so the exact already-resolved MIT-licensed version is now a direct development dependency. A subsequent clean prebuild resolved the original generated settings without a local patch.

## Environment

- Host: Windows, AMD Ryzen 7 5700U
- Acceleration: WHPX 10.0.26200, installed and usable
- Java: Microsoft OpenJDK 17.0.19+10 LTS
- Gradle wrapper: 8.8
- Android emulator: 36.6.11
- Platform tools: 37.0.0
- Platform/build tools: API 34 / 34.0.0
- NDK: 26.1.10909125
- System image: `system-images;android-34;google_apis;x86_64`, revision 14
- AVD: `resonera_api34`, Pixel 5 profile
- Device: `sdk_gphone64_x86_64`, Android 14, API 34, x86_64
- Build fingerprint: `google/sdk_gphone64_x86_64/emu64xa:14/UE1A.230829.050/12077443:userdebug/dev-keys`

## Reproduction

The repository remains an Expo managed project; the generated `android/` directory is a local validation artifact and is not committed.

1. Run `pnpm exec expo prebuild --platform android --clean --no-install`.
2. On Windows, map the repository to a short drive path before compiling. pnpm's nested `expo-sqlite` path otherwise exceeds CMake's safe object-path limit.
3. Set `JAVA_HOME`, `ANDROID_HOME`, `ANDROID_SDK_ROOT`, and `NODE_ENV=production`.
4. Run `android/gradlew.bat assembleDebug -PreactNativeArchitectures=x86_64 --no-daemon` from the short path.
5. Boot `resonera_api34`, wait for `sys.boot_completed=1`, and run `adb install -r -t app-debug.apk`.
6. For the debug build, reverse Metro with `adb reverse tcp:8081 tcp:8081`, cold-launch `com.glaedn.resonera/.MainActivity`, and inspect foreground state, logs, UI hierarchy, and a screenshot.

## Artifact and assertions

- APK: `android/app/build/outputs/apk/debug/app-debug.apk`
- Size: 158,722,698 bytes
- SHA-256: `BC31CFC51595B74808FB29672DEED098DC666906291EFD2EDC59AFA2A5F4E2E1`
- Package: `com.glaedn.resonera`
- Version: 1.0.0 (`versionCode` 1), minimum API 23, target API 34
- Cold launch: successful; `MainActivity` was the top resumed activity and the process remained alive
- Visible UI: Resonera, Live Federation Link, Unbound Realm, realm-attunement guidance, Kamiya Lorekeeper, Home, Map, Threads, Attune, and Journal
- Final filtered log: no `FATAL EXCEPTION`, React Native `Error`, or React Native `TypeError`
- Stable screenshot SHA-256: `B90DD0F8C9E20E931AC4FA5ECA41DB2521F16974AD94E657B1E119F6612578FB`

The local evidence bundle, including failure-before-fix and success-after-fix screenshots plus UI XML, is stored outside Git under `core-world-v1-backups/20260717/android-evidence`.

## Limits and warnings

- This proves a debug APK on an API 34 emulator, not a physical-device matrix, release signing, Play Store packaging, accessibility certification, performance profiling, or production credentials.
- The debug APK loads JavaScript from Metro; the separate Android export smoke test validates bundle generation.
- Gradle emitted legacy dependency deprecation warnings and an SDK XML-version compatibility warning. They did not fail compilation, installation, or launch and remain dependency/toolchain maintenance items.
