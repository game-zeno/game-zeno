# Game Zeno — PC Games Library

A responsive static recreation of the public Game Zeno Google Sites catalogue.

## Features
- Gaming-themed responsive layout.
- Welcome/how-to-download, announcements, newly-added titles, and game catalogue.
- Separate filters for **Pre-installed PC Games**, **More Pre-installed Games**, **Classic Games**, and **Emulator Games**.
- Search, A–Z letter filter, sorting, and category counts.
- Every game card is a direct, one-click outbound link.
- Reuses original Google Sites cover art for the newly-added row and the first catalogue entries; missing source art falls back to the game's letter tile.
- Mobile navigation and Ctrl/⌘ + K search shortcut.
- GitHub Pages deployment workflow.

## Image credits

- **Ace Combat 7: Skies Unknown** cover artwork: Bandai Namco Entertainment America, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:ACE_COMBAT_7_SKIES_UNKNOWN_cover_art.png), licensed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Outbound links
The original Google Sites cards redirect to third-party `.rar` game archives. This recreation does not reproduce those archive URLs. PC catalogue cards open the matching Steam store search; emulator catalogue cards open a web search for the title's official publisher/store page. This retains one-click outbound navigation while directing visitors toward legitimate sources.

## Admin editor

Open the [Game Zeno admin page](https://mackhenri67.github.io/game-zeno/admin.html) to edit any catalogue tile's display name, thumbnail, and redirect destination. The editor publishes updates to `game-overrides.json`; uploaded images are committed under `images/custom/`.

To publish, create a GitHub fine-grained personal access token limited to this repository, with **Contents: Read and write**. Paste it into the admin page. The token stays in page memory only and is cleared when you sign out or close/reload the page. Do not share the token. Changes trigger the GitHub Pages deployment workflow.

## Run locally
Open `index.html` in a browser, or run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Customize the catalogue
Edit `sourceGroups` and `featuredTitles` near the top of `script.js`. Update `officialDestination(game)` if you have verified, authorized product URLs for particular titles.

## Deploy with GitHub Pages
The `.github/workflows/pages.yml` workflow publishes the repository root after a push to `main`. In the repository, open **Settings → Pages** and set the source to **GitHub Actions**.


## Production hosting

The production frontend is deployed on **Vercel** from the `main` branch. GitHub is the source repository; Vercel builds and hosts the public site. Supabase provides the Auth, database, Storage and Edge Function backend. The `supabase-config.js` file contains only the public project URL and publishable API key. Do not commit any Supabase secret or service-role key.

After pushing to `main`, verify the deployment in the Vercel project for `game-zeno`. The GitHub Pages workflow is a separate legacy preview and is not the production host.
