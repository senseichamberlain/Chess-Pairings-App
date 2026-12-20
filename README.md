# Chess-Pairings-App

Pairing app for chess tournaments: round robin, bracket and Swiss pairings, standings, and printable PDFs. Works offline once installed.

**Live app:** https://senseichamberlain.github.io/Chess-Pairings-App/

## Install on Android
1. Open the link above in Chrome.
2. Tap the menu (three dots) > **Install app** (or **Add to home screen**).

## Good to know
- Tournaments are saved on each phone and do not sync between phones.
- Saved PDFs go to the phone's Downloads folder.
- After changing any file, bump `VERSION` in `sw.js` (for example `v2` to `v3`) so installed apps pick up the update.

## Files
- `index.html` – the app
- `manifest.webmanifest` – app name, icon and colors (makes it installable)
- `sw.js` – offline support
- `jspdf.umd.min.js` – PDF maker
- `*.woff2` – fonts; `*.png`, `icon.svg` – app icons
