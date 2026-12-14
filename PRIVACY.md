# Privacy notice for TwoLingo Plus 0.4.0

The Android app displays [TwoStranger](https://twostranger.com/) inside Android WebView. Website cookies and local storage may persist on the device. The website can read its input field, including drafts and translations. A site's encryption does not extend to the separate translation request.

- **Manual translation.** The selected message or draft, language and style instructions go to OpenAI when you request translation. The request sets store to false. Provider policies govern how data is processed.
- **Optional language detection.** One excerpt of up to 160 characters from an incoming message is included with your draft. Selecting a language manually disables this behavior.
- **Authentication.** The browser handles sign-in. A temporary loopback listener receives the authorization response. Session data is encrypted with an Android Keystore key. Signing out removes the app's stored session. Sign out separately in the browser if needed.
- **Device storage.** The app saves preferences, including custom instructions and recent language names. It keeps translation state in the open page. Android's Clear Storage action removes app data including preferences and the WebView session. This does not delete records held by other services.
- **Project website.** The example uses preset text and runs in your browser. GitHub hosts the page and downloads. See [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) and [OpenAI's privacy policy](https://openai.com/policies/privacy-policy/).

Keep sensitive messages out of translations. Never post account information or sign-in links in GitHub issues.

## الخصوصية بالعربية

يستطيع موقع الدردشة قراءة النص في حقل الكتابة. تصل إلى OpenAI الرسالة أو المسودة التي تختار ترجمتها مع إعدادات اللغة والأسلوب. يضيف الكشف التلقائي مقتطفًا يصل إلى 160 حرفًا من رسالة واردة واحدة. اختر لغة يدويًا لمنع مشاركة المقتطف.

يحفظ التطبيق جلسة الربط مشفّرة على الهاتف، ويحفظ الإعدادات وأسماء اللغات الأخيرة. تسجيل الخروج من التطبيق لا يغلق جلسة المتصفح. يمكنك حذف البيانات المحلية من إعدادات أندرويد. يعمل مثال الموقع بنصوص ثابتة. تجنّب مشاركة المحادثات الخاصة أو روابط الدخول في بلاغات الأعطال.
