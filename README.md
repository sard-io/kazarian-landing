# kazarian&co — landing

Bilingual (RU / EN) one-page site for kazarian&co, a Brand & Event Agency.
Plain HTML, CSS and JavaScript: no build step and no dependencies.

## Structure

- `index.html` — page markup; the Russian text lives here
- `assets/main.js` — English translations, language switch, navigation, galleries, form
- `assets/styles.css` — styles
- `assets/logo.jpg`, `assets/favicon.svg` — logo from the agency's Instagram profile
- `assets/cases/` — event photos from the agency's Instagram posts

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 (add `?lang=en` for English).

## Deploy

Any static host works. On Vercel: `vercel deploy --prod` from the repository root.

## Notes

- The brief form opens the visitor's mail app with a ready message to `CONTACT_EMAIL`
  in `assets/main.js` (currently `hello@kazarian.co`); change it to the real address.
- After changing CSS or JS, bump the `?v=` number on their links in `index.html`
  so browsers load the new files.
