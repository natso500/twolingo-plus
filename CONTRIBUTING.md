# Contributing

Keep changes small and describe how to reproduce the issue with synthetic messages. Include Arabic and English labels when changing the website. Never commit local credentials, signing files, build products or chat transcripts.

## Checks

Run on JDK 17 and Node.js with an installed Chromium browser.

```sh
mkdir -p build/checks
javac -encoding UTF-8 -d build/checks app/src/main/java/com/lingo/twostranger/{LanguageName,LocalReturn}.java tests/*.java
java -ea -cp build/checks com.lingo.twostranger.LanguageNameTest
java -ea -cp build/checks com.lingo.twostranger.LocalReturnTest
npm install --no-save --no-package-lock playwright
CHROME=/usr/bin/chromium node tests/ui.js
gradle --no-daemon assembleDebug lintDebug testDebugUnitTest
```

The browser test uses a local fixture and mock translations. Verify a real device separately. Check original-text restoration, draft edits during translation, switching chats, and the automatic-language consent prompt. Use a test account and avoid sending messages to other people.

## Project layout

- `app/src/main/java` contains the Android UI, authorization and translation client.
- `app/src/main/assets/inject.js` attaches controls to chat bubbles and the composer.
- `docs` contains the static GitHub Pages site. Preview it with `python3 -m http.server 8000 -d docs`.
