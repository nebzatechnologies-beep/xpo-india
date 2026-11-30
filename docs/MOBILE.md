# XPO India — Android app (Capacitor)

The Android app is a Capacitor wrapper around the deployed XPO India web app. Because
the app is full-stack Next.js (API routes, SSR, middleware) it is **not** a static
export — the native shell loads the live site (`server.url` in `capacitor.config.ts`)
and ships a small branded fallback bundle (`mobile/www/index.html`) for the
loading/offline state.

- **App ID:** `com.xpoindia.app`
- **App name:** XPO India
- **Loads:** `https://xpoindia.com` (override with `CAP_SERVER_URL`)

## Prerequisites (on the build machine / CI — not needed in this repo)

- **JDK 21** (or 17)
- **Android SDK** — install Android Studio, or the command-line tools, and accept
  licenses. Set `ANDROID_HOME` (e.g. `~/Android/Sdk`).
- Node deps already declared in `package.json` (`npm install`).

> The .aab cannot be built in the Claude sandbox — Google's Gradle/SDK download
> hosts are blocked there. Build it locally or in CI with the Android SDK present.

## One-time: create a release keystore

```bash
keytool -genkeypair -v -keystore xpo-release.jks -alias xpo \
  -keyalg RSA -keysize 2048 -validity 10000
```

Then copy `android/keystore.properties.example` → `android/keystore.properties` and
fill it in (this file and the `.jks` are gitignored — keep them secret). CI can
instead set `XPO_KEYSTORE_FILE`, `XPO_KEYSTORE_PASSWORD`, `XPO_KEY_ALIAS`,
`XPO_KEY_PASSWORD`.

If no release keystore is configured, release builds fall back to the debug key so
`assembleDebug` still works, but **Play Store upload requires the release keystore.**

## Build

```bash
npm install
npm run cap:sync          # copies web assets + plugin config into android/
npm run android:bundle    # -> android/app/build/outputs/bundle/release/app-release.aab
```

Debug APK for quick device testing:

```bash
npm run android:apk       # -> android/app/build/outputs/apk/debug/app-debug.apk
```

## Versioning

Pass the version at build time (or edit the defaults in `android/app/build.gradle`):

```bash
cd android && ./gradlew bundleRelease -PxpoVersionCode=2 -PxpoVersionName=1.1
```

Google Play requires a unique, increasing `versionCode` for every upload.

## Pointing at a different environment

```bash
CAP_SERVER_URL=https://staging.xpoindia.com npm run cap:sync
```

## Regenerating icons / splash

Sources live in `assets/` (`icon.png` 1024², `splash.png` / `splash-dark.png` 2732²).
After changing them:

```bash
npm run mobile:assets
```

## Deep links (optional follow-up)

To make `https://xpoindia.com/...` links open the app (Android App Links), add an
`intent-filter` with `android:autoVerify="true"` to `MainActivity` in
`android/app/src/main/AndroidManifest.xml`, and publish
`https://xpoindia.com/.well-known/assetlinks.json` containing the release keystore's
SHA-256 fingerprint (`keytool -list -v -keystore xpo-release.jks -alias xpo`).

## Play Store notes

The app adds native value beyond a plain webview (native splash, status-bar theming,
app lifecycle/back-button handling, offline screen, and a path to push
notifications), which is what Play's minimum-functionality policy looks for. Add
`@capacitor/push-notifications` + a `google-services.json` when you want FCM push.
