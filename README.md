# Flutter + Codemagic CI/CD Demo

A ready-to-run Flutter counter app wired up to Codemagic for automated build, test, and deployment.

## Quick start

### 1. Prerequisites

- [Flutter SDK](https://docs.flutter.dev/get-started/install) (stable channel)
- [Android Studio](https://developer.android.com/studio) or VS Code with Flutter extension
- Git + a GitHub account
- [Codemagic account](https://codemagic.io) (free tier is enough)

### 2. Run locally

```bash
flutter pub get
flutter analyze
flutter test
flutter run
```

### 3. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

### 4. Connect to Codemagic

1. Log in at [codemagic.io](https://codemagic.io)
2. Click **Add application** → select your GitHub repo
3. Codemagic auto-detects `codemagic.yaml`
4. Click **Start new build** → pick `android-workflow`

### 5. Get your APK

When the build goes green (~7 min), download the APK from the **Artifacts** tab.

---

## Workflows (codemagic.yaml)

| Workflow | Trigger | What it does |
|---|---|---|
| `android-workflow` | Push to `main` / `develop` | Lint → Test → APK + AAB |
| `pr-check` | Any pull request | Lint → Test only (fast) |
| `ios-workflow` | Push to `main` | Lint → Test → iOS build (no signing) |

---

## Before submitting

Open `codemagic.yaml` and replace the two instances of `your@email.com` with your actual email address so you receive build notifications.

---

## Project structure

```
myapp/
├── lib/
│   └── main.dart           # App source
├── test/
│   └── widget_test.dart    # 4 widget tests
├── android/                # Android project files
├── ios/                    # iOS project files
├── codemagic.yaml          # CI/CD pipeline config
├── pubspec.yaml            # Flutter dependencies
└── analysis_options.yaml   # Lint rules
```
