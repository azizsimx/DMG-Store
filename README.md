<div align="center">

<img src="build/icon.png" width="132" alt="DMG Store logo: a shop awning over app icons, standing on a Mac disk">

# DMG Store

**About 3,900 free apps for your Mac, in one place.**<br>
Find an app, press Get, and it is in your Applications folder.

[![Latest release](https://img.shields.io/github/v/release/azizsimx/dmg-store?label=release&color=0a6a85)](https://github.com/azizsimx/dmg-store/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/azizsimx/dmg-store/total?color=0a6a85)](https://github.com/azizsimx/dmg-store/releases)
[![macOS 13 or newer, Apple silicon](https://img.shields.io/badge/macOS_13+-Apple_silicon-0a6a85?logo=apple)](#which-macs-it-works-on)
[![MIT licence](https://img.shields.io/badge/licence-MIT-0a6a85)](LICENSE)

### [Download for Mac](https://github.com/azizsimx/dmg-store/releases/latest)

[Install guide](docs/INSTALL.md) &nbsp;|&nbsp; [What's new](CHANGELOG.md) &nbsp;|&nbsp; [Suggest an app](https://github.com/azizsimx/dmg-store/issues/new?template=suggest-an-app.yml) &nbsp;|&nbsp; [Report a problem](https://github.com/azizsimx/dmg-store/issues/new/choose)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/discover-dark.png">
  <img src="docs/discover.png" alt="The Discover page: a shop window with five apps of the day, the apps on this Mac, and popular apps">
</picture>

</div>

## Why DMG Store

Good free Mac apps are scattered over thousands of GitHub pages. You have to find the right file, check that it suits your Mac, drag it to Applications, and come back for every update. DMG Store does that for you:

- **One button.** Press **Get**. The app comes straight from its developer, is checked, and lands in Applications. Nearly all Mac apps need no setup and no Terminal.
- **Easy to find.** 16 categories with shelves such as "Edit video" or "Passwords and two-factor codes", and a search that understands what an app is for.
- **Clear app pages.** See what an app does, its licence, where it comes from and what is checked. Many pages have screenshots too.
- **Charts.** See which open-source apps people install, star, fork and watch most, for all apps or for one section, such as molecular dynamics.
- **Always current.** See every update on one page and install them all with one click. The list itself refreshes every day.
- **Add anything from GitHub.** Paste a project's link. DMG Store finds the newest version for your Mac, gives the app its own logo, puts it in the section that fits its description, and tells you about updates.
- **Every app on one page.** **All apps** shows how many there are, of which kind, and which ones are new.
- **Honest labels.** An app that isn't fully open source, is no longer developed or hasn't been checked by Apple says so on its page.
- **Private.** No account, no ads, no tracking.

![The Charts page: the three most installed apps on blocks in their own colours, the others ranked below](docs/charts.png)

| Every app in its own colours | Popular apps for daily life |
| :---: | :---: |
| ![The page of MonitorControl, with screenshots, facts and a Get button](docs/app.png) | ![Popular apps, grouped by need](docs/popular.png) |
| **Free instead of paid** | **All apps, counted and sorted** |
| ![Free choices in place of Photoshop, Lightroom and others](docs/paid.png) | ![All apps on one page, with how many there are of each kind](docs/all.png) |
| **Shelves by type** | **Add any project from GitHub** |
| ![Trajectory analysis tools on their shelves](docs/category.png) | ![Adding a project by pasting its link](docs/github.png) |

## Install

1. **Download** DMG Store from the [latest release](https://github.com/azizsimx/dmg-store/releases/latest). It is the `.dmg` or `.zip` file under **Assets**. Open it and drag DMG Store to your Applications folder.
2. **Open it.** If macOS says **"DMG Store" Not Opened**, Apple hasn't checked that version. You only need to do this once:

   ![Press Done, then Open Anyway in Privacy & Security, then confirm](docs/first-open.png)

3. **Press Get** next to any app.

Command-line and science tools, such as FFmpeg and GROMACS, come through [Homebrew](https://brew.sh). The first time you get one, DMG Store walks you through setting it up.

The [install guide](docs/INSTALL.md) covers every step and what to do if something goes wrong.

### Which Macs it works on

| Your Mac | Works? |
| --- | --- |
| Apple silicon: M1, M2, M3, M4 and later, including Pro, Max and Ultra | Yes, with macOS 13 or newer |
| Intel | No |

To check yours, open the Apple menu and choose **About This Mac**.

## What you will find

| For | For example |
| --- | --- |
| Writing and notes | LibreOffice, Joplin, TeXstudio, LyX, Stirling PDF |
| Mac utilities | Stats, MonitorControl, Hidden Bar, GrandPerspective, KDE Connect |
| Productivity | Rectangle, Maccy, AltTab, Espanso |
| Audio and video | VLC, IINA, OBS, HandBrake, Kdenlive, Audacity |
| Design and 3D | GIMP, Krita, Inkscape, Blender, darktable |
| Internet and chat | Firefox, Thunderbird, Signal, LocalSend, qBittorrent |
| Privacy and security | KeePassXC, Bitwarden, LuLu, Mullvad VPN |
| AI | Ollama, Jan, Cherry Studio, and dictation, usage meters and coding agents |
| Developer tools | Ghostty, Zed, VSCodium, UTM, Podman Desktop, DBeaver |
| Games | Luanti, SuperTuxKart, FlightGear, OpenEmu, RetroArch |

### Free instead of paid

| Instead of | Try |
| --- | --- |
| Adobe Photoshop | GIMP, Krita, Pinta |
| Adobe Lightroom | darktable, RawTherapee |
| Adobe Premiere Pro | Kdenlive, Shotcut |
| Adobe Acrobat | Stirling PDF, PDFsam Basic, Skim |
| Microsoft Office | LibreOffice, ONLYOFFICE |
| Notion | AppFlowy, AFFiNE |
| 1Password | KeePassXC, Bitwarden |
| CleanMyMac | PureMac |
| SPSS | jamovi, JASP |
| GraphPad Prism | LabPlot, jamovi, Veusz |

The app has about forty of these, each with a description and a Get button.

## For molecular simulation

DMG Store is made by a computational chemist, so it also carries what you need to run, analyze and draw simulations on a Mac.

| For | Tools |
| --- | --- |
| Molecular dynamics | GROMACS, OpenMM, LAMMPS, PLUMED, AmberTools, ACPYPE, Packmol, Martinize2 |
| Trajectory analysis | MDAnalysis, MDTraj, gmx_MMPBSA, ProLIF, deeptime, alchemlyb |
| Molecular visualization | PyMOL, Avogadro, OVITO, NGLView, ParaView, Molecular Nodes |
| Chemistry and docking | RDKit, Open Babel, AutoDock Vina, PoseBusters, PLIP, xTB, Psi4, CP2K |
| Machine learning | PyTorch, PyTorch Geometric, Chemprop, TorchANI, NequIP |
| Research and data | JupyterLab, pandas, Matplotlib, Veusz, Zotero, Fiji, QuPath, Cytoscape, RStudio |

- Python tools share one environment in `~/.dmgstore`, apart from any other Python on your Mac. A tool that clashes with the others gets an environment of its own.
- The GROMACS build runs on the CPU. That suits system setup, short tests and analysis.
- VMD and UCSF ChimeraX link to their own download pages. They are free for non-commercial use but **not** open source.

## Is it safe?

- **Checked downloads.** A file must match the checksum that Homebrew or GitHub publishes for it, and the app's signature must be intact. Otherwise nothing is installed. When GitHub has no checksum for an older file, DMG Store says so and compares the size.
- **macOS still has its say.** Apps stay marked as downloaded, so macOS runs its own check when you first open them.
- **No passwords.** DMG Store never asks for yours. If an installer needs it, the command opens in Terminal, where you can read it first.
- **No surprises.** The app can't use your camera, microphone or Bluetooth, and it updates itself only with files signed by this project's own key.
- **Open from end to end.** A release that GitHub builds from this code lists `SHA256SUMS.txt` among its files and carries proof of where it was made. [How to check](docs/INSTALL.md#check-your-download).

It connects only to GitHub (the list, logos, new versions, the numbers in the charts, and the screenshots on an app's page), to Homebrew and conda-forge (command-line and science tools, and Homebrew's public install counts), and to an app's developer when you press Get. Homebrew's usage statistics are switched off.

Being on the list is not a security review. DMG Store installs what each project publishes, so choose apps you trust.

## Questions

<details>
<summary><b>Why does macOS say "Not Opened"?</b></summary>
<br>

Apple checks an app only when its developer pays for the Apple Developer Program. Many free apps skip that, and so may the copy of DMG Store that you downloaded. Follow the picture under [Install](#install) once, and from then on the app opens normally. Do it only with a copy from [this project's Releases page](https://github.com/azizsimx/dmg-store/releases/latest).

</details>

<details>
<summary><b>Is everything here open source?</b></summary>
<br>

About 92 of every 100 apps are. The others publish their code under a licence that sets limits, name no licence at all, keep their code to themselves, or, like VMD, are free only for some uses. They carry the label **Not open source**, and Settings can hide them all.

</details>

<details>
<summary><b>An app is missing. How do I add it?</b></summary>
<br>

For yourself: open **Add from GitHub**, paste the link and press **Look up**. For everybody: [suggest it](https://github.com/azizsimx/dmg-store/issues/new?template=suggest-an-app.yml), or add its link to [`catalog/github.txt`](catalog/github.txt).

</details>

<details>
<summary><b>Why does it say that GitHub's lookups are used up?</b></summary>
<br>

GitHub answers sixty questions an hour from one internet connection. DMG Store asks it when the list doesn't know an app's newest file yet. The message says when you can go on.

</details>

<details>
<summary><b>Where do the numbers in the charts come from?</b></summary>
<br>

- **Most installed:** [Homebrew's public counts](https://formulae.brew.sh/analytics/) for the past year. Apps that come only from GitHub have no such count.
- **Most starred and most forked:** GitHub. Some star counts are rounded.
- **Most watched:** GitHub gives this number for one project at a time. When you open the charts, DMG Store asks about the best-known projects, and about a few more at each visit. It keeps the answers for a week.

DMG Store sends nothing about you to anyone to get them.

</details>

<details>
<summary><b>Where do the apps come from?</b></summary>
<br>

A job on GitHub rebuilds the list every day:

- **[Homebrew](https://brew.sh).** Apps found there must run natively on Apple silicon, have their real source code on GitHub under an open-source licence, and have changed in the last three years. Well-known apps whose code lives elsewhere, such as GitLab, SourceForge, Codeberg or KDE, are added by hand.
- **Open directories of Mac apps**, and **[`catalog/github.txt`](catalog/github.txt)**, a list with one link per line.

[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) names every source and its licence.

Science and command-line tools are picked by hand and come from Homebrew and conda-forge.

</details>

<details>
<summary><b>How do I remove it?</b></summary>
<br>

Drag DMG Store from Applications to the Trash. Apps you installed with it stay. Science tools live in the hidden folder `.dmgstore` in your home folder; delete that too if you no longer need them.

</details>

## Contribute

You can help without writing code: [suggest an app](https://github.com/azizsimx/dmg-store/issues/new?template=suggest-an-app.yml), or [report one](https://github.com/azizsimx/dmg-store/issues/new/choose) that has the wrong logo, description or shelf. [CONTRIBUTING.md](CONTRIBUTING.md) shows which file to edit for what.

To work on the app itself, you need Node.js 22 or newer:

```sh
git clone https://github.com/azizsimx/dmg-store.git
cd dmg-store
npm install
npx install-electron      # downloads the Electron runtime
npm start
```

| Command | What it does |
| --- | --- |
| `npm test` | Runs the unit tests |
| `npm run test:ui` | Drives the real app against a pretend Homebrew |
| `npm run add -- LINK` | Adds a GitHub project to the list for everybody |
| `npm run catalog` | Rebuilds the app list from live sources |
| `npm run build:mac` | Makes the `.dmg` and `.zip`, on a Mac |

There are no runtime dependencies and no build step: what you read in `src` is what runs.

<details>
<summary><b>What is in which folder</b></summary>
<br>

| Folder | What is in it |
| --- | --- |
| `src/main` | Everything that touches the Mac: downloads, commands, queue, detection |
| `src/renderer` | The interface, also used as the website |
| `src/shared` | Checks that every downloaded app list must pass, and the reader for GitHub projects |
| `catalog/github.txt` | One link per line: projects taken straight from GitHub |
| `catalog/curation` | The hand-edited part of the list: types, descriptions, popular apps, alternatives |
| `catalog/icons` | One logo per app, made by `npm run catalog` |
| `scripts` | Builds the list, the logos, the website and the pictures |
| `electron-builder.js` | How the Mac app is packaged, signed and notarized |

To publish a release of your own, see [docs/PUBLISHING.md](docs/PUBLISHING.md).

</details>

If DMG Store saved you some time, a star helps others find it.

## Thanks

App names and logos belong to their owners and are shown only to identify each app. DMG Store is not affiliated with them or with Apple. Mac and App Store are trademarks of Apple Inc.

Made by [Abdul Aziz Mandal](https://azizsimx.github.io). Free software under the [MIT licence](LICENSE).
