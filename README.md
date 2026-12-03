# Aloe & Gold Kenya: public storefront

A static shop with no build step. This repository holds only what shoppers see.

- `index.html`, `style.css`, `app.js`: the storefront
- `data/store.js`: products, prices, categories, payment and contact details
- `images/`: product, category and brand images
- `vercel.json`: caching and basic headers

## How it is updated

You do not edit this repository by hand. The owner edits products, prices, photos and payment details in the private Studio inside Claude and presses **Save and publish**. That commit updates `data/store.js` and `images/` here, and Vercel redeploys automatically from `main`.

The Studio and the private business dashboard (sales, CC, points, commission, ranks) live only in the Claude artifact and are not part of this site.
