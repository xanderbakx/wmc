# West Marin Compost

[![Netlify Status](https://api.netlify.com/api/v1/badges/8080699e-e34e-4c2d-a59f-624d18082f8b/deploy-status)](https://app.netlify.com/sites/westmarincompost/deploys)

Static site built with [Astro](https://astro.build), deployed on Netlify (`netlify.toml`).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
npm run check    # after build: every page exists, every internal link resolves
```

- Pages: `src/pages/*.astro`. Product list and prices: `src/pages/products.astro`. Drop-off fees: `src/pages/drop-off.astro`.
- Images: `src/assets/` (optimized at build). PDFs: `public/documents/`.

## Feature ideas

- **Decap CMS for prices.** Let non-technical staff edit product prices and drop-off fees from a browser. First move the product list and the fees out of `products.astro` and `drop-off.astro` into data files (e.g. `src/data/products.json`). Then add Decap at `/admin` with Netlify Identity and Git Gateway for login. It's free and commits each edit to the repo, which triggers a rebuild.
