# backlogged

A small toolkit for exporting your game library from [Backloggd](https://www.backloggd.com) —
scrapes game cards into JSON and turns them into clean txt lists of titles.

## Layout

```
tools/
  backloggd_scraper.js  — browser console snippet (collects data from a Backloggd page)
  extract_titles.py     — turns a JSON export into a txt list of unique titles
exports/                — your exports go here (gitignored)
```

## Usage

### Step 1. Export your library from Backloggd

1. Log in and open a page with your games grid
   (played, playing, backlog, wishlist — any list on your profile).
2. Open the developer console: `F12` → **Console**
   (in Firefox you may need to type `allow pasting` first).
3. Paste the contents of `tools/backloggd_scraper.js` into the console and press **Enter**.
4. The browser downloads a JSON file with every game visible on that page:
   title, URL, cover, status, rating and flags (backlog / wishlist / liked).

The file is named automatically after the page URL:

| Page | Downloaded file |
|---|---|
| `/u/<user>/games/played/` | `backloggd-<user>-played.json` |
| `/u/<user>/games/playing/` | `backloggd-<user>-playing.json` |
| `/u/<user>/games/backlog/` | `backloggd-<user>-backlog.json` |
| `/u/<user>/games/wishlist/` | `backloggd-<user>-wishlist.json` |

Duplicates within a page are removed automatically. The snippet **auto-scrolls the
page to the bottom first** to force every lazy-loaded card to appear, then exports —
no manual scrolling needed. The scroll loop takes a while on large libraries:
keep the tab in the foreground and wait until the JSON file is downloaded.
If your library spans multiple pages, repeat the snippet on each page; the
filenames stay the same, so merge the JSON arrays or keep the pages as
separate files.

### Step 2. Move the download into exports/

Drop the downloaded file into the `exports/` folder. No renaming needed —
the scraper already named it after the list it came from.

### Step 3. Get the list of titles

```bash
cd backlogged
python tools/extract_titles.py exports/backloggd-Exave88-played.json
# Done: 408 unique titles (408 records total)
# Saved: exports/backloggd-Exave88-played_titles.txt
```

You can also pass the output filename explicitly:

```bash
python tools/extract_titles.py exports/backloggd-Exave88-backlog.json exports/my_backlog.txt
```

Duplicates are removed while preserving the original order.

## Data format

Each JSON record looks like this:

```json
{
  "id": 12345,
  "title": "Wreckfest",
  "url": "https://www.backloggd.com/game/...",
  "cover": "https://.../cover.jpg",
  "status": "Played",
  "rating": 4.0,
  "logId": "98765",
  "playedAt": "2024-12-31",
  "isPlaying": false,
  "isBacklog": true,
  "isWishlist": false,
  "isLiked": true
}
```

`extract_titles.py` only uses the `title` field; the rest is kept for reference.

## Requirements

- Any modern browser (Step 1)
- Python 3.6+ (Step 3)

## License

[MIT](LICENSE)
