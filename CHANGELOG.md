# Changelog

## 2.1.0

- **A new look, from the first page to the last.** Every app now brings its own colour, taken from its logo. It tints the app's card, its page and the light behind the sidebar.
- **A shop window on Discover.** Five apps stand on the shelf, new ones every day. Press one to bring it forward. In dark mode the shop has its night side.
- **Screenshots on app pages.** DMG Store shows the pictures from the project's README when they are kept on GitHub. Press one to see it large.
- **Free instead of paid, right on Discover.** Choose the app you pay for and see what can take its place.
- **The apps on your Mac in one row,** ready to open, with a dot on those that have an update.
- Each app's page shows the way it takes to your Mac: where it comes from, what is checked, and where it ends up.
- See what is being installed from any page: at the foot of the sidebar, and on the Activity button at the top right.
- Choose a light or dark look in Settings, or let it follow your Mac.
- **Better search.** The app you most likely mean comes first, with the matching shelf beside it. Use the arrow keys to walk through the results and Return to open one.
- Logos are sharper, at nearly three times the detail.
- Fixed: the Back button was missing after you opened an app from a list. Going back now returns to the same spot in the list.

## 2.0.0

- **A new name and a new logo.** AppBasket is now DMG Store. Name and logo are at the top of the sidebar. It brings along your settings, installed apps and added projects the first time you open it. You can then delete AppBasket.
- **3,496 apps,** up from 1,289. Every app on openmacapps.com and opendmg.app is here as well, except six whose projects have left GitHub.
- **2,000 more logos,** including the layered icons that new Mac apps use. About 100 apps that showed a wrong or outdated logo, such as Nextcloud, Bitwarden and HandBrake, now show their own.
- Apps that aren't in Homebrew install from their newest GitHub release. DMG Store looks it up when you press Get, and tells you about updates later.
- New shelves for AI usage meters, dictation and apps that live in the notch.
- Apps that are no longer developed, made for Intel Macs, or not fully open source say so on their page.
- Fixed: the page of an app could show no reason when GitHub's hourly limit was reached.

## 1.1.0

DMG Store was called AppBasket in version 1.

- **Fixed a crash.** DMG Store closed by itself when it showed an installed app that has no logo on the list, for example Skim. It asked macOS for an icon size that doesn't exist there. It now reads the icon from the app's own files.
- **Add from GitHub.** Paste the link of any project. DMG Store finds the newest version for Apple silicon, installs it and tells you about updates. Python projects get an environment of their own.
- **89 more apps and tools,** among them darktable, Xournal++, TeXstudio, Veusz, LibreCAD, Alacritty, FreeTube, pandas, Matplotlib and PoseBusters. 1,289 in all.
- About 40 more real logos on apps that were on the list before.
- **One link is enough to add an app for everybody:** `catalog/github.txt`, `npm run add`, or the label "approved" on a suggestion.
- When Apple hasn't checked an app, its page shows how to allow it, with a button that opens the right place in System Settings.
- DMG Store offers to move itself to Applications, and can update itself with one click once the project has an update key.
- A problem in one part no longer closes the whole app, and leaves a note in the log.
- Fixed: a button could stay on "Get" after an app had finished installing.

## 1.0.1

- A new logo.
- Releases are signed and notarized by Apple as soon as the project has a developer certificate. Until then, the guide, the disk image and the Help page show how to open DMG Store the first time, with pictures.
- The app no longer declares camera, microphone, audio or Bluetooth use. It never used them.
- The app refuses every browser permission except copying text, and released versions have no developer tools.
- Homebrew's usage statistics are off for everything DMG Store runs.
- Each release comes with proof that GitHub built it from the public code, and is published only if it starts.

## 1.0.0

First release.

- 1,200 free apps and tools for Apple silicon, in 16 categories with shelves by type.
- Popular apps for daily life, free choices in place of paid apps, and a "What do you want to do?" finder.
- Mac apps install straight from their developers, with progress, checksum and signature checks. No setup needed.
- Command-line and science tools through Homebrew and conda-forge, with a guided one-time setup.
- A list that refreshes itself every day.
