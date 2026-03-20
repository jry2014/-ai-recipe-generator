# React Native + Codemagic CI/CD Demo

A counter app in React Native 0.73 (TypeScript) wired up to Codemagic for automated build, test, and deployment.

## Quick start

### Prerequisites

- [Node.js](https://nodejs.org) v18+
- [Yarn](https://yarnpkg.com): `npm install -g yarn`
- [React Native environment](https://reactnative.dev/docs/environment-setup) (Android Studio + SDK, Xcode on Mac)
- Git + GitHub account
- [Codemagic account](https://codemagic.io) (free tier is enough)

### Run locally

```bash
yarn install

# Android (emulator or device must be running)
yarn android

# iOS (Mac only)
cd ios && pod install && cd ..
yarn ios

# Tests
yarn test

# Lint
yarn lint
```

### Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

### Connect to Codemagic

1. Log in at [codemagic.io](https://codemagic.io)
2. Click **Add application** → select your GitHub repo
3. Choose **React Native App** when prompted
4. Codemagic auto-detects `codemagic.yaml`
5. Click **Start new build** → pick `android-workflow`
6. Download your APK from the **Artifacts** tab when done (~8 min)

---

## Before you push

Open `codemagic.yaml` and replace the three instances of `your@email.com` with your actual address.

---

## Workflows

| Workflow | Trigger | Steps |
|---|---|---|
| `android-workflow` | Push to `main` / `develop` | Install → Lint → Test → APK + AAB |
| `pr-check` | Any pull request | Install → Lint → Test (fast, ~3 min) |
| `ios-workflow` | Push to `main` | Install → pods → build (no signing) |

---

## Project structure

```
MyApp/
├── App.tsx                  # Main screen (counter UI)
├── index.js                 # RN entry point
├── app.json                 # App name config
├── package.json             # Dependencies + scripts
├── codemagic.yaml           # CI/CD pipeline
├── __tests__/
│   └── App.test.tsx         # 5 component tests
├── android/                 # Android native project
│   ├── app/
│   │   ├── build.gradle
│   │   ├── debug.keystore   # Debug signing key
│   │   ├── proguard-rules.pro
│   │   └── src/main/
│   │       ├── AndroidManifest.xml
│   │       ├── kotlin/com/myapp/
│   │       │   ├── MainActivity.kt
│   │       │   └── MainApplication.kt
│   │       └── res/         # Icons + styles
│   ├── build.gradle
│   ├── gradle.properties
│   └── settings.gradle
└── ios/                     # iOS native project
    ├── MyApp/
    │   ├── AppDelegate.h
    │   ├── AppDelegate.mm
    │   ├── Info.plist
    │   ├── LaunchScreen.storyboard
    │   └── Images.xcassets/
    ├── MyApp.xcodeproj/
    └── Podfile
```
