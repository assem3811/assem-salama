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
- Portrait, résumé PDF, favicon, robots instructions, sitemap, and the Farah Store project screenshot: `public/`.

The portfolio currently publishes the confirmed Farah Store WordPress/WooCommerce client e-commerce implementation, with a screenshot captured from its live storefront and a link to the current site. AI experiment cards are intentionally unpublished until working implementations and their verified capabilities are available.

## Before launch

1. Replace `YOUR-DOMAIN-HERE` in `public/sitemap.xml` and add the real sitemap URL to `public/robots.txt`.
2. Add an Open Graph image and the absolute canonical URL when the final domain is known.
3. Set `whatsappNumber` in `src/data/site.js` to a WhatsApp number in international digits-only format if you want that link shown.
4. Configure EmailJS in the `EMAILJS_CONFIG` object near the top of `src/App.jsx`: add your service ID, template ID, and public key. The template should use `name`, `email`, `company`, `service`, `budget`, `message`, `subject`, and `reply_to` variables. The form reports a sent state only after EmailJS resolves successfully. Only use the EmailJS public key in frontend code; never put a private key there.
5. Keep the project list and technology groups limited to work and skills you are comfortable making public.
