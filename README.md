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
