# Game Zeno — PC Games Library

A responsive static recreation of the Game Zeno Google Sites homepage, built with plain HTML, CSS, and JavaScript.

## Features
- Dark gaming-inspired responsive design with lime accents.
- Welcome, quick-start guide, announcements, newly-added games, and A–Z catalogue sections.
- Search, alphabetical filters, A–Z/Z–A sorting, and game detail dialogs.
- Mobile navigation and Ctrl/⌘ + K search shortcut.
- GitHub Pages deployment workflow.

## Run locally
Open `index.html` in a browser, or run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Customize
Edit the `games` array in `script.js`. Add verified publisher/store URLs to `officialUrl` for the game details popup.

The current catalogue is sample content for the recreated layout; update it with the exact titles and official links from your source site. This project is a catalogue interface and does not host game installers.

## Deploy
The included GitHub Actions workflow deploys the repository root to GitHub Pages. In the repository, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.

## Reference
Recreated from the publicly shared Game Zeno page structure: welcome/how-to-download, announcements, newly-added PC games, and an A–Z pre-installed games catalogue. Some catalogue names and text are representative until the full source content is confirmed.
