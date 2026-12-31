# Native landscape prototypes

Two native implementations of the same scoped job-discovery feature, alongside the original public web demo. They are independent concept apps using fictional data, not official Handshake apps.

The project was prompted by Bryce's observation while using an iOS device (likely an iPad); the exact device model, iPadOS version and Handshake version have not yet been independently verified. The iPad experience motivates an adaptive list/detail interface rather than simply rotating a portrait screen.

## iPhone and iPad — Swift / SwiftUI

1. On a Mac with Xcode 16 or newer, clone this repository and open `native/ios/LandscapePrototype.xcodeproj`.
2. Choose the **LandscapePrototype** target/scheme and an iPad or iPhone simulator, then select Run.
3. Search for Python, select Data Analytics Intern, save it, rotate the simulator and verify the results and selected job stay visible. Return to portrait and use Back to results.
4. Try Apply (demo), cancel, then confirm. No request leaves the app.
5. To run on a physical iPhone or iPad, connect the device, select a development team in Signing & Capabilities, and use a unique bundle ID if required. Enable Developer Mode if Xcode requests it; rotation lock must be off to test physical rotation.

Minimum iOS/iPadOS 16. No third-party runtime packages. The app includes iPhone portrait and both landscape directions; iPad supports all four orientations. It uses available window width and height (at least 600 points wide and wider than tall), not a device identity or forced orientation lock. The source package in `native/ios` can run its Foundation-based state tests with `swift test`. To build a simulator app without signing:

```sh
cd native/ios
xcodebuild -project LandscapePrototype.xcodeproj -target LandscapePrototype -configuration Debug -sdk iphonesimulator CODE_SIGNING_ALLOWED=NO build
```

## Android — Kotlin / Jetpack Compose

1. Open `native/android` in Android Studio with JDK 17 and Android SDK 35 installed.
2. Use Gradle 8.9 (AGP 8.7.3, Kotlin 2.0.21). This repository does not vendor the Gradle wrapper binaries; choose a local Gradle 8.9 installation during import or generate the wrapper using `gradle wrapper --gradle-version 8.9` from that folder.
3. Sync, select an Android phone or tablet emulator and click Run. Minimum Android API 26.
4. Rotate the emulator using the rotate controls and complete the same demo search/save/apply flow.

From a terminal with Gradle 8.9, JDK 17 and the Android SDK configured:

```sh
cd native/android
gradle testDebugUnitTest assembleDebug
```

The unsigned-for-release debug APK is generated at `app/build/outputs/apk/debug/app-debug.apk`. It can be installed on an Android device or emulator for testing. No network permissions or production account integration are required.

## Architecture and state

- `shared/jobs.json` contains the same six invented results as the web model. Both native build systems bundle that single JSON file. `native.test.js` protects web/native data parity.
- iOS: a pure Foundation `JobStore` plus one top-level SwiftUI `@State` value. The view independently decides whether to show one or two panes.
- Android: immutable Kotlin `JobStore` plus an activity-scoped `AndroidViewModel`. The ViewModel survives normal configuration changes; Compose decides presentation from available window constraints.
- Both: search, job-type filters, selected job, saved IDs, and mock applications remain in in-memory session state across layout changes. Data resets when the process/session restarts; persistent storage and backend requests are intentionally excluded.
- The web prototype contains broader navigation context screens. Native scope is intentionally the core Jobs/Saved flow, not a recreation of every production tab.

## Native verification plan

| Device/window | Test |
| --- | --- |
| iPad portrait and landscape (primary) | Rotate while a selected job is open. Check split view, unchanged filters and selection, independent scrolling. |
| iPhone portrait and landscape | Open a role and rotate; check controls are usable on the short landscape screen. |
| Android phone and tablet | Repeat rotation and save/apply tests; repeat after filtering and in Saved. |
| Narrow resizable window | Check the single-pane fallback when a split would be too narrow. |
| All devices | Empty search, un-save final saved result, cancel/confirm mock application. |

The GitHub Actions workflow, if enabled, builds the simulator app and debug APK and runs platform model tests. A successful build does not verify physical-device rotation; that requires simulator or physical testing. The native sources are prepared on a Windows workspace without Xcode or Android SDK installed; do not claim native builds or device tests have passed until their results are observed.

## Public demo

The original [web demo](https://handshake-landscape-prototype.vercel.app/) remains the sign-in-free submission link. Native source files supplement that demo and do not replace it.
