# Contributing

The easiest way to help is to [suggest an app](https://github.com/azizsimx/dmg-store/issues/new?template=suggest-an-app.yml).

## Add or fix an app yourself

**An app on GitHub:** put its link on a line of its own in [`catalog/github.txt`](catalog/github.txt), or run `npm run add -- LINK`. The daily job finds the newest release and keeps it up to date.

Most other Mac apps appear on their own once Homebrew has them. Edit a file in `catalog/curation` when one is in the wrong category or has the wrong icon.

| To do this | Edit |
| --- | --- |
| Add a Homebrew app whose code is on GitHub but whose download isn't | `repos.json` |
| Add a Homebrew app developed outside GitHub | `elsewhere.json` (source link and licence) |
| Move an app to another category | `cask-categories.json` |
| Set a licence the checker can't read | `licenses.json` (read the licence yourself first) |
| Move an app to another shelf, or change the shelves | `types.json` |
| Explain what an app does | `descriptions.json` (plain words, one to three sentences) |
| Change the Popular page | `everyday.json` |
| Suggest a free app in place of a paid one | `alternatives.json` |
| Change "What do you want to do?" | `tasks.json` |
| Give an app a better logo | `icons.json`: `simple:name` from simpleicons.org, `dashboard:name` from Dashboard Icons, a raw.githubusercontent.com link, `layers:` and the link of an `AppIcon.icon` folder, or `null` for none |
| Choose the letters shown when there is no logo | `marks.json` |
| Add a command-line tool from Homebrew | `formulae.json` |
| Add a science tool from conda-forge | `conda.json` |
| Link to something DMG Store can't install | `links.json` |
| Change a collection on the first page | `collections.json` |
| Name or describe a project from `github.txt` | `projects.json` |
| Stop an app from being listed twice after its project moved | `same.json` |
| Keep an app off the list | `blocked.json`, with the reason |

Before you match a Homebrew app to a repository, open the app's website and make sure it is the same program. Two apps can share a name.

Don't edit `catalog/catalog.json` or `catalog/icons`. They are generated. To see the effect of a change:

```sh
npm run catalog
npm run catalog:check
npm start
```

A tool in `conda.json` with `"separate": true` gets its own environment. Use that when it pins old versions of common packages such as NumPy.

## Change the app

Run `npm test` and `npm run test:ui` before you open a pull request. The interface tests start the real app with a pretend Homebrew, so they never touch your Mac. On a pull request, GitHub also builds the app on a Mac and installs two small packages for real.

Please keep the app free of runtime dependencies, and keep anything that runs a command inside `src/main/commands.js`.
