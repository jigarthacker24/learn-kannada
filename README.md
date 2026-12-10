# Namma Kannada 30 — 100% Offline React Native Android App

A research-backed, **100% offline** React Native Android app designed to get you comfortably speaking authentic **Colloquial Bengaluru Kannada** in 30–60 days.

## Key Features
- **Zero Internet Required**: No `INTERNET` permission in `AndroidManifest.xml`; all 30 days of spoken Kannada phrases, dialogues, quizzes, and SM-2 spaced repetition run offline. Uses Android's built-in offline `kn-IN` Text-to-Speech (0.72x slow shadowing + 1.0x natural) and offline `kn-IN` SpeechRecognizer.
- **Spoken-First, German CEFR A1→A2 Sequence**: Survival rapport → Polite verbs → Numbers/OTPs → Autos & Darshinis → Verb Engine → Real Bengaluru scenarios. Reading (Bengaluru signage + Kannada script) unlocks automatically after clearing 10 Speaking Gates in Days 1–15.
- **Atomic Habits Engine**: 30-day visual Mastery Grid, daily streak, 2-Minute Habit Win button, and 4 Mastery Gates (`Listen`, `Speak`, `Quiz`, + unlockable `Read`).
- **Reinstall-Safe Progress Matrix**: Copy your compact `KNG30-...` backup code to Notes/WhatsApp before reinstalling, or manually toggle any Day/Skill cell in the 30×4 Matrix.

## How to Get Your Downloadable `.apk`

### Option A — Zero Local Setup (GitHub Actions, Recommended)
1. Push this folder to a free GitHub repository.
2. Open the **Actions** tab → click **Build Standalone Offline Kannada APK** → **Run workflow**.
3. Download **`namma-kannada-30-offline-apk`** and install `app-release.apk` directly on your Android phone!

### Option B — Build Locally on macOS
Requires Node 20+, Java 17, and Android Studio SDK (`ANDROID_HOME` set):
```bash
chmod +x build-apk.sh
./build-apk.sh
```
Output APK: `android/app/build/outputs/apk/release/app-release.apk`

> **Tip for Best Offline Kannada Voice**: On your Android phone, open **Settings → Accessibility / System → Text-to-Speech → Speech Services by Google → Install voice data → Kannada (India)** once so 100% offline natural Kannada audio works in airplane mode.
