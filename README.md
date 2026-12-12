<h1 align="center">Hevy2Booklog</h1>

<p align="center">
  <b>Your Hevy training log, made clear: progress, records, muscles and consistency.</b><br>
  Everything is computed in your browser. No data is collected.
</p>

<p align="center">
  <a href="https://ethanquiix.github.io/Hevy2Booklog/"><b>Open the log →</b></a>
  &nbsp;·&nbsp;
  <a href="README.fr.md">Français</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/preview-dark.png">
    <img src="docs/preview-light.png" alt="Preview of the log: key numbers, consistency calendar, exercise list and progress chart" width="900">
  </picture>
</p>

> Unofficial tool, not affiliated with Hevy. Syncing uses Hevy's public API, which is available to **Hevy Pro** subscribers.

---

## What you get

| | |
|---|---|
| **Key numbers** | workouts, total volume lifted, sets, hours, workouts per week |
| **Consistency** | a calendar of every workout, shaded by volume |
| **Weekly volume** | the last 26 weeks, and the last 4 weeks compared with the 4 before |
| **Sets per muscle** | weekly sets for each muscle group, against the common 10–20 sets guideline |
| **Recent records** | your latest estimated 1RM and max weight records |
| **Progress per exercise** | estimated 1RM, max weight, volume or RPE over time, with a moving average and records |
| **Strength vs bodyweight** | your level as a multiple of your bodyweight, if you log it in Hevy |
| **Target weights** | the weight to use for 1, 3, 5, 8, 10 or 12 reps, from your current level |
| **Recent workouts** | every set, with the heaviest one highlighted |
| **Ranking** | the exercises improving the most, and the ones that stall |
| **Stalled exercises** | no new record for 6 weeks or more, with an idea to get going again |
| **Shareable recap** | a “year in the gym” image to download and post, made in your browser |
| **CSV export** | every set in a spreadsheet-ready file |
| **Installable app** | add it to your home screen; works offline once synced |
| **kg or lb** | the unit from your Hevy profile (pounds by default in the US), switchable in one click |
| **6 languages** | English, French, Spanish, German, Italian and Portuguese, picked from your browser; dates and numbers in your regional format |
| **Light or dark** | follows your device settings, on desktop and mobile |

## How to use it

1. **Open the log.** Without a key, it shows a demo with made-up workouts.
2. **Get your API key** in the Hevy app: *Settings → Developer*.
3. **Click “Sync Hevy”** and paste your key. A few seconds later, the log shows your own workouts.

To update it later, just click “Sync Hevy” again.

## Your data stays with you

- **No server.** The page is a plain static file: no account, no cookies, no analytics.
- **One site contacted: `api.hevyapp.com`**, read-only. The page's [`Content-Security-Policy`](index.html) rule stops the browser from connecting anywhere else. Even the fonts are hosted here, not on Google.
- **Your key and workouts stay on your device.** By default they are cleared when you close the tab. Tick “Remember” to keep them; “Clear everything” (⚙ button) deletes them.
- **Good to know:** a Hevy key can also *modify* an account. This log only reads, but you can regenerate your key in Hevy afterwards.
- **Recap image and CSV** are created in your browser and downloaded directly: nothing is uploaded.
- **Offline:** the installable app only stores the site's own files on your device, never your workouts in a cache.
- As with any website, the host (GitHub Pages) sees visitors' IP addresses. The author of the log has no access to them.

The code is short and has no dependencies: you can read through it in a few minutes to check.

## Host your own copy

No install, no build step:

- **Locally:** download the repository (*Code → Download ZIP*) and open `index.html` in your browser.
- **Online:** fork it, then turn on GitHub Pages (*Settings → Pages → Deploy from a branch → `main`*).

## How the code is organised

```
index.html        the page (structure and security rule)
css/style.css     styling, light and dark themes
css/fonts.css     locally hosted fonts
js/i18n.js        page text in 6 languages
js/hevy.js        Hevy API calls, workout conversion, local storage
js/app.js         numbers, calendar, exercise view, charts (SVG, no library)
js/insights.js    weekly volume, sets per muscle, records, stalled exercises
js/share.js       recap image and CSV export
js/demo.js        made-up workouts for the demo
sw.js             offline support for the installable app
manifest.webmanifest, icons/   app name and icons
fonts/            Barlow and IBM Plex Mono (SIL Open Font License)
docs/             README screenshots
```

To add a language, copy the `en` block in `js/i18n.js`, translate it, and add it to `LOCALES` and `NAMES` in the same file. Translation fixes are welcome too. For other languages, your browser's built-in “Translate this page” works.

## How the numbers are computed

- **Estimated 1RM:** Epley formula, `weight × (1 + reps / 30)`, on sets of 1 to 12 reps. It is an estimate, not a tested max.
- **Progress:** average of the last 3 workouts compared with the first 3.
- **Warm-up** sets and sets **without weight** are excluded.
- An exercise shows up once it has **8 workouts**, or from the first one for short histories.
- **Sets per muscle:** each working set counts 1 for the exercise's primary muscle and ½ for each secondary muscle (muscle groups from Hevy), averaged over the last 4 weeks.
- **Records:** a new best estimated 1RM or max weight, after the first 3 workouts of an exercise.
- **Stalled:** practised in the last 3 weeks, at least 10 workouts, and no new estimated 1RM record for 6 weeks and 4 workouts.
- **Target weights:** Epley formula in reverse, `1RM / (1 + reps / 30)`, from the average of your last 3 workouts.

## License

Code under the [MIT](LICENSE) license. Fonts under the SIL Open Font License (see [`fonts/`](fonts)).
