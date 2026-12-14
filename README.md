[![TwoLingo Plus — Your words. Their language.](docs/cover.png)](https://natso500.github.io/twolingo-plus/en.html)

# TwoLingo Plus

[![Android 8+](https://img.shields.io/badge/Android-8%2B-81efd4?style=flat-square)](app/build.gradle)
[![License MIT](https://img.shields.io/badge/License-MIT-bbafff?style=flat-square)](LICENSE)
[![Release](https://img.shields.io/github/v/release/natso500/twolingo-plus?style=flat-square&color=8cdcfb)](https://github.com/natso500/twolingo-plus/releases)
[![Android build](https://github.com/natso500/twolingo-plus/actions/workflows/debug.yml/badge.svg)](https://github.com/natso500/twolingo-plus/actions/workflows/debug.yml)

**[Download Android APK](https://github.com/natso500/twolingo-plus/releases/latest/download/TwoLingo-Plus.apk)** · [Try the demo](https://natso500.github.io/twolingo-plus/en.html) · [العربية](README.ar.md) · [Source ZIP](https://github.com/natso500/twolingo-plus/archive/refs/heads/main.zip)

TwoLingo Plus is an independent Android app that opens TwoStranger in a WebView and translates individual chat messages and drafts with ChatGPT. You decide what to translate and when to send.

## Start a conversation

1. Install the signed APK on Android 8 or later. Update your browser and Android System WebView.
2. Connect an eligible ChatGPT account in the browser, return to the app and choose a model. Account permissions and usage limits apply.
3. Tap **ترجم** on an incoming message. Tap **الأصل** to see the original again.
4. Choose a reply language, type your draft and translate it. Review it before pressing Send.

The app controls are in Arabic. The bilingual website has a local example with preset translations.

| Control | What it does |
| --- | --- |
| Reply language | Choose one of 26 presets, enter a language or dialect, or opt in to automatic detection. |
| Style | Set separate incoming and outgoing tones. Use custom wording for each. |
| Undo | Restore the previous draft before editing it again. |
| Appearance | Adjust message size, glass styling, translation buttons and tap behavior. |

## Privacy and limits

Translation sends selected text and style instructions to OpenAI. **Automatic detection** also sends up to 160 characters of one incoming message with the draft. Use manual language selection to exclude that excerpt. The chat website can access the contents of its input field. [Read the privacy notice](PRIVACY.md).

This beta depends on the website's page structure and account authorization. Verify important translations. No affiliation with or endorsement by OpenAI or TwoStranger is implied.

## Build and test

Use JDK 17, Gradle 8.9, Android SDK 35 and Build Tools 35.0.0. Set ANDROID_HOME, then run from the repository root.

```sh
gradle --no-daemon assembleDebug
```

The debug build uses a different signing key from the published release. The release key is excluded. To run the standalone Java checks, browser tests or contribute a change, see [CONTRIBUTING.md](CONTRIBUTING.md).

[Release history](CHANGELOG.md) · [Report a bug](https://github.com/natso500/twolingo-plus/issues/new/choose) · [Security](SECURITY.md) · [MIT license](LICENSE)
