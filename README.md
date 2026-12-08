# 3asemTech website

Premium, responsive React landing page for the 3asemTech software engineering and AI solutions brand.

## Run locally

Requires Node.js 18 or later. From this folder:

```sh
npm install
npm run dev
```

Create a production build with `npm run build`; serve the generated `dist/` directory when deploying.

## Content configuration

- Brand details, navigation, service cards, published projects, technology groups, work history, and process steps: `src/data/site.js`.
- English and Arabic locale scaffolding: `src/i18n/en.js` and `src/i18n/ar.js`. Arabic is intentionally disabled until reviewed Arabic copy is supplied.
- Portrait, favicon, robots instructions, sitemap, and the Farah Store project screenshot: `public/`.

The portfolio currently publishes the confirmed Farah Store WordPress/WooCommerce client e-commerce implementation, with a screenshot captured from its live storefront and a link to the current site. AI experiment cards are intentionally unpublished until working implementations and their verified capabilities are available.

## Before launch

1. Replace `YOUR-DOMAIN-HERE` in `public/sitemap.xml` and add the real sitemap URL to `public/robots.txt`.
2. Add an Open Graph image and the absolute canonical URL when the final domain is known.
3. Set `whatsappNumber` in `src/data/site.js` to a WhatsApp number in international digits-only format if you want that link shown.
4. The contact form validates fields and prepares a `mailto:` draft for `assem.salama@icloud.com`. It does not submit to or store data on a server. Connect a form provider or backend before changing the UI to promise direct submission.
5. Keep the project list and technology groups limited to work and skills you are comfortable making public.
