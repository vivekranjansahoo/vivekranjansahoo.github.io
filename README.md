# VivekApp Studio (`vivekranjansahoo.github.io`)

Official website for **VivekApp Studio** — independent Android puzzle games, apps, and experiments built with the VivekApp Studio Design System.

## Site Structure

```text
index.html                  # Studio homepage (auto-rendered from data/products.js)
data/products.js            # Single source of truth for ALL games, apps & experiments
assets/
  tailwind-config.js        # Shared design tokens (colors, fonts, spacing)
  site.css                  # Shared theme, scrollbar, dialog & icon styles
  site.js                   # Shared theme toggle, mobile nav & helpers
  game-detail.js            # Reusable game/product detail page renderer
  images/                   # All studio & game artwork
wordzumi/
  index.html                # Dedicated WORDZUMI detail page
  privacy-policy.html       # WORDZUMI privacy policy
  terms.html                # WORDZUMI terms of service
app-ads.txt                 # AdMob authorized sellers file
```

## How to Add a New Game or App

Adding a new product requires **no layout edits** on the homepage:

1. **Add artwork** to `assets/images/` (for example, `mygame-icon.jpg` and `mygame-hero.jpg`).
2. **Add one entry** to `window.PRODUCTS_CATALOGUE` inside [`data/products.js`](./data/products.js) (a copy-paste template is at the top of that file).
   - Set `status: "Available"` to move it out of *In the Studio Pipeline*.
   - Set `featured: true` (and `false` on the old one) if you want it promoted in the *Featured Release* section.
   - Set `storeLinks.googlePlay` to your live Google Play URL to automatically swap the status pill for a live **Get it on Google Play** button.
3. **(Optional) Create a dedicated detail page:**
   - Copy `wordzumi/index.html` to `mygame/index.html`.
   - Change `data-product-id="wordzumi"` on `<body>` to `data-product-id="mygame"` and update the `<title>` / `<meta>` tags.
   - Set `pageUrl: "mygame/index.html"` inside `data/products.js`.
   - Add `mygame/privacy-policy.html` and `mygame/terms.html` and link them via `privacyPolicyUrl` and `termsUrl`.
