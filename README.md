# Vishal & Simran – Animated Engagement Invitation

A cinematic, mobile-first invitation website built with **React + Vite + Framer Motion**.
No backend, no database, no external music files – it deploys as a plain static site.

Experience: ivory floral envelope → tap the golden ribbon → bow loosens → wax seal dissolves into gold dust → flap opens in 3D → card emerges and zooms forward → royal arch → names reveal one by one with golden fireworks → animated couple dance → venue + Google Map → contacts + WhatsApp → blessings, share and replay.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # test the production build
```

Requires Node 18+.

## Change the details (one file)

Edit **`src/config/invitation.js`** – names, parents, venue, map link, phone numbers, closing text.

**Date & time are intentionally empty.** The Date/Time lines are hidden until you fill them in:

```js
event: {
  title: 'ENGAGEMENT CELEBRATION',
  date: 'Sunday, 14 February 2027',
  time: '7:00 PM onwards',
},
```

## Push to GitHub

```bash
git init
git add .
git commit -m "Engagement invitation website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Deploy

### Vercel (easiest)
1. Go to vercel.com → **Add New → Project** → import your GitHub repo.
2. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output `dist`.
3. Deploy, then share the `*.vercel.app` link on WhatsApp.

### GitHub Pages
1. Repo → **Settings → Pages → Source: GitHub Actions**.
2. Add `.github/workflows/deploy.yml`:

```yaml
name: Deploy
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm install && npm run build
      - uses: actions/upload-pages-artifact@v3
        with: { path: dist }
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment: { name: github-pages, url: '${{ steps.d.outputs.page_url }}' }
    steps:
      - id: d
        uses: actions/deploy-pages@v4
```

`vite.config.js` already uses `base: './'`, so it works on a project URL (`user.github.io/repo/`) too.

## Notes

- **Music** is an original romantic instrumental generated live in the browser (Web Audio). It never autoplays: it starts when the visitor taps the ribbon, and the round button (top-right) pauses/plays it.
- **Reduced motion:** visitors with "reduce motion" enabled get a shortened, calmer experience.
- **Phone / WhatsApp links** use the country code in `contacts.countryCode` (`91`).
- Google Fonts are loaded from the web; if offline, elegant serif fallbacks are used.

## Structure

```
src/
  config/invitation.js      ← all editable details
  components/               EnvelopeOpening, RibbonAnimation, InvitationCard,
                            CoupleNames, CoupleDance, FloralDecorations, FloralDefs,
                            VenueSection, ContactSection, BackgroundMusic,
                            FloatingParticles, Fireworks, FinalBlessings, Invitation
  hooks/  utils/  styles/
```
