# Vanguard Website: How to Edit

| I want to change... | Edit this |
|---|---|
| Phone, WhatsApp number, address, hours, menu, logo, ready-made messages | `js/site-config.js` |
| Colors, fonts, logo size | top of `css/styles.css` (the `:root` block) |
| English text | the page's `.html` file, next to the `<!-- EDIT -->` notes |
| Spanish text | `js/translations.js` (each line matches a `data-i18n` name in the page) |
| Menu, footer and contact box words | the `SHARED` part of `js/translations.js` |
| Products sold on Amazon | `js/products.js` |

**Pages:** `index.html` (Home), `for-brands.html`, `for-buyers.html`, `about.html`, `contact.html`, `404.html` (page not found)

## Change the logo
1. Ask for a transparent PNG or SVG, light colored, because the header is dark blue.
2. Put it in `images/logo/`.
3. Write its name in the `logo` line of `js/site-config.js`.
4. At the top of `css/styles.css`, set `--header-color` to `var(--navy)`. Change `--logo-height` if it looks too big or small.

## Add or change a picture
- **Change one:** replace the file in `images/` and keep the same filename.
- **Add one:** open `about.html`, find `EDIT: PHOTOS`, and copy a picture line. The pictures line up by themselves.
- Lowercase names, no spaces (`counter-front.jpg`), under 300KB each.

## Turn on "Buy online" (Amazon)
The section is hidden for now. Open `js/products.js`, fill in the name, text, photo and Amazon link, then change `show: false` to `show: true`. It works with one product or two.

## Turn on WhatsApp
Put the number in the `whatsapp` line of `js/site-config.js`: digits only, country code first. The draft notes disappear by themselves.

## English / Spanish
The **ES / EN** button is in the menu. A visitor whose browser is in Spanish sees Spanish first, and the choice is remembered. When you change a sentence, change it in **both** places. For a new sentence, add a new `data-i18n="some.name"` in the page and the same `"some.name": "texto en español"` line in `js/translations.js`.

## Launch day
1. In `js/site-config.js`, set `mockup: false` to remove the Draft ribbon.
2. In every `.html` file, delete the line with `noindex`, so Google can list the site.
3. Check that no "[to be confirmed]" notes are left.

## Putting your changes online
Save the file, then ask Claude Code to commit and push. The live site updates in 1-2 minutes.

Fonts: Bricolage Grotesque and Figtree, both free under the SIL Open Font License (see `fonts/`).
