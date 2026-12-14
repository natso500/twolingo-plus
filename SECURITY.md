# Reporting a security issue

Use GitHub's **Report a vulnerability** action under Security if available. Otherwise, contact the maintainer via a private channel listed on [their GitHub profile](https://github.com/natso500) or open an issue asking for a private reporting channel without describing the vulnerability.

Please exclude passwords, chat text, session tokens, authorization callback URLs and signing keys. Include the app version and Android version. Test with synthetic data.

## Verify the release

Download TwoLingo-Plus.apk and SHA256SUMS.txt into the same directory and run the following command.

```sh
sha256sum -c SHA256SUMS.txt
```

The signing certificate SHA-256 fingerprint for 0.4.0 is `08f1c169010539b5e4cd20258fbbcee907944e4cb55d1c5cd7000ebd043be23f`.
