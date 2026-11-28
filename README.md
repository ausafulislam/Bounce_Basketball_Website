# BOUNCE Website Starter

Clean starter structure for the BOUNCE multi-page website. All HTML, CSS, and JavaScript files are intentionally empty/minimal placeholders. No page has been designed or developed.

## Structure

```text
index.html                 root entry point / Home
README.md                  project notes
IMAGE_ASSETS.md            complete image URL report
web 2.pdf                  preserved project brief

pages/                     secondary HTML pages
assets/
  images/                  manual image downloads
  icons/                   Lucide SVG icons
  fonts/                   variable WOFF2 font files
  media/                   hero video
css/
  style.css                primary stylesheet placeholder
js/
  main.js                  primary JavaScript placeholder

design-source/             preserved original design files
```

## Page map

| File | Source design page |
| --- | --- |
| `index.html` | `design-source/bounce_basketball_tournament_sports_experience/code.html` |
| `pages/about.html` | `design-source/bounce_about_us/code.html` |
| `pages/services.html` | `design-source/bounce_services/code.html` |
| `pages/portfolio.html` | `design-source/bounce_portfolio/code.html` |
| `pages/contact.html` | `design-source/bounce_contact/code.html` |
| `pages/shop.html` | `design-source/bounce_shop/code.html` |
| `pages/blog.html` | `design-source/bounce_blog/code.html` |
| `pages/events.html` | `design-source/bounce_events_tournaments/code.html` |
| `pages/event-details.html` | `design-source/bounce_event_details/code.html` |
| `pages/article-details.html` | `design-source/bounce_article_details/code.html` |

## Images

See `IMAGE_ASSETS.md` for all 39 full CDN URLs, original locations, and the exact filename to use. Download each URL manually and save it into `assets/images/`.

## Fonts

All Google Fonts subsets are stored directly in `assets/fonts/` with meaningful filenames.

```text
assets/fonts/lexend-vietnamese.woff2
assets/fonts/lexend-latin-ext.woff2
assets/fonts/lexend-latin.woff2
assets/fonts/oswald-cyrillic-ext.woff2
assets/fonts/oswald-cyrillic.woff2
assets/fonts/oswald-vietnamese.woff2
assets/fonts/oswald-latin-ext.woff2
assets/fonts/oswald-latin.woff2
assets/fonts/redhat-mono-latin-ext.woff2
assets/fonts/redhat-mono-latin.woff2
```

## Icons

Lucide SVGs are stored in `assets/icons/`. The existing 33 required icons were preserved.

## Media

The hero video is stored at:

```text
assets/media/bounce-hero.mp4
```

## Asset references

- Root page uses `css/style.css` and `js/main.js`.
- Pages in `pages/` use `../css/style.css` and `../js/main.js`.

## Local preview

Open `index.html` directly, or serve the folder locally:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.
