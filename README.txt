CHESS TOURNAMENT PAIRINGS - installable Android app (web app)

WHAT'S IN THIS FOLDER
  index.html             the app
  manifest.webmanifest   app name, icon and colors (what makes it installable)
  sw.js                  lets the app open with no internet connection
  jspdf.umd.min.js       PDF maker (bundled, so PDFs work offline)
  fonts/, icons/         fonts and the green knight icon

PUT IT ONLINE (free, about 10 minutes) - GitHub Pages
  1. Sign in at github.com (or make a free account).
  2. Click + (top right) > New repository. Name it e.g. chess-pairings,
     set it to Public, tick "Add a README file", click Create repository.
  3. Click Add file > Upload files. Drag in EVERYTHING inside this folder
     (index.html, manifest.webmanifest, sw.js, jspdf.umd.min.js and the
     fonts and icons folders). Click Commit changes.
  4. Go to Settings > Pages. Under "Branch" pick main and / (root), Save.
  5. After a minute your link appears at the top of that page, like
     https://YOUR-NAME.github.io/chess-pairings/

INSTALL IT ON ANDROID
  1. Open the link in Chrome.
  2. Tap the menu (three dots) > Install app (or Add to home screen).
  3. It now has its own icon, opens full screen, and works offline.

GOOD TO KNOW
  - Tournaments are saved on each phone. Every person who installs it gets
    their own copy; tournaments do not sync between phones. Tournaments
    already in the Claude version do not move over automatically.
  - Saved PDFs go to the phone's Downloads folder.
  - To update the app later: upload the changed files to the same GitHub
    repository, and change VERSION in sw.js (e.g. 'v1' to 'v2') so phones
    pick up the new version the next time they open it online.
