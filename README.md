# Stove & Barrel — front-end replica

Independent Next.js replica of the public marketing site at [stoveandbarrel.com](https://stoveandbarrel.com). It is not the store, not their theme, and not connected to their checkout.

The live site is a Texas men’s grooming mercantile (beard oils, tools, lifestyle goods). It does not have a restaurant menu, locations list, or reservations.

## Run

```bash
cd stove-and-barrel
npm install
npm run dev
```

Open http://localhost:3000

## Pages

- `/` home
- `/about` `/contact` `/reviews` `/faq` `/wholesale` `/beard-balm`
- `/shop` and `/shop/beard-oils`, `/grooming-tools`, `/lifestyle`, `/bundles`
- `/products/[slug]` for each catalog item
- `/journal` and five articles
- `/policies/*` short readings of the public policies

Search, the mobile menu, sort, FAQ accordions, and a local cart are interactive. Newsletter, contact, and wholesale forms stay in the browser. Sign-in and checkout are intentionally not implemented.
