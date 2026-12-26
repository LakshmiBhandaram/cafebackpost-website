# Cafe Back Post website

Static website for cafebackpost.com. Plain HTML, CSS and JavaScript, no build step.

## Files

| File | What it is |
|---|---|
| `index.html` | Home page: header, hero, about, eat/sip/play, gallery, visit, footer |
| `privacy.html` | Privacy policy |
| `css/tokens.css` | **Design tokens**: colours, fonts, spacing. Change the look here. |
| `css/styles.css` | Layout and component styles (uses the tokens) |
| `js/main.js` | Small features: mobile menu, active nav link, open-now badge, reviews, gallery buttons |
| `js/menu.js` | **Menu items and prices**: edit here, the menu section builds itself |
| `js/reviews.js` | Google reviews and rating, updated by hand (e.g. monthly) |
| `images/` | Logo, favicon and photos |
| `CNAME` | Tells GitHub Pages to serve this site at cafebackpost.com |

## Common edits

- **Hours, phone, address:** search `index.html` and `privacy.html` for the old value and replace it. Also update `HOURS` in `js/main.js`.
- **Instagram / Facebook links:** in `index.html`, search for `TODO` and replace the `#` links.
- **Menu or prices:** edit `js/menu.js`.
- **Reviews:** copy reviews from Google into `js/reviews.js`.
- **Legal name in footer:** in `index.html`, uncomment the line under "If the POS team asks for the legal name".
- **Colours or fonts:** edit `css/tokens.css`.
- **Photos:** add a `.jpg` to `images/` (about 1400px wide) and add a `<figure>` in the gallery section.

## Preview locally

Open `index.html` in a browser.
