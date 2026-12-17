# plentech.org

The concept website for Plentech: simple, strong, reliable, repairable appliances.

Plentech is a concept. Nothing on the site is for sale.

## How it works

- `public/` is the finished website. Cloudflare publishes it every time `main` changes.
- `src/` is what the website is built from. Change things there, never in `public/`.

| To change | Edit |
| --- | --- |
| Products, sizes, specs, add-ons | `src/catalog.py` |
| Home, About, Repair, Support, Open designs wording | `src/pages/` |
| Software, fair price, promise wording and the page frame | `src/build.py` |
| The "Learn more" story and settings tables | `src/story.py` |
| The 3D product drawings | `src/static/models.js` and `models2.js` |
| Look, the step-by-step picker, the saved list | `src/static/` |

Then rebuild (needs Python 3 and Node):

```
python3 src/build.py
```

The site is plain HTML, CSS and a little JavaScript. No trackers, no cookies, no outside requests.
"Save for later" keeps the list in the visitor's own browser and sends nothing anywhere.

Fonts are Inter Tight and IBM Plex Mono, both under the SIL Open Font License.
