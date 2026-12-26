# Invoicerr landing page

The marketing site served at [invoicerr.app](https://invoicerr.app). It points to the hosted app
([my.invoicerr.app](https://my.invoicerr.app)) and to the documentation
([docs.invoicerr.app](https://docs.invoicerr.app)).

React 19, Vite, Tailwind CSS 4, Motion and TanStack Router.

## Development

```bash
npm install
npm run dev
```

## Staying in sync with the app

- `src/index.css` carries the "Lagune" tokens and fonts, copied from `frontend/src/index.css` in the
  [app repository](https://github.com/invoicerr-app/invoicerr). The app stays the source of truth.
- `public/screens/` holds screenshots taken from `documentation/static/img/readme/` in the same repository.
- `src/data/countries.ts` is read from the app's country catalogues, and `src/data/platforms.ts` from its
  transports and operator catalogue (`backend/src/modules/documents/transports/` and
  `backend/src/modules/documents/operators/data/`): list a platform only once the app can send through it.
  Update both when the app changes.
- `src/lib/pricing.ts` holds the cloud prices, in euros excluding VAT. The pricing section, the FAQ and the
  `offers` and `FAQPage` structured data in `index.html` all state them; change them together.

## Audience measurement

`invoicerr.app` is measured with a self-hosted, cookieless [Umami](https://umami.is), only when the
build has both the full address of its tracker script and a website ID. With either unset, nothing
is loaded or sent.
`my.invoicerr.app`, served from the same build, is never measured.

Before turning it on,
[invoicerr-app/invoicerr#1237](https://github.com/invoicerr-app/invoicerr/pull/1237) must be deployed
(it publishes the page the footer links to), and Section 10 of the Privacy Policy, Section 8 of the
Cookies and Acceptable Use Policy and the translations of both must be updated: they currently state
that the site loads no analytics. Only then set the repository variables `UMAMI_URL` and
`UMAMI_WEBSITE_ID` (read as `VITE_UMAMI_URL` and `VITE_UMAMI_WEBSITE_ID`) and redeploy.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to
GitHub Pages. `public/CNAME` sets the custom domain, and DNS for it is managed in Cloudflare, the same
way as the documentation site.

## Lighthouse

Every pull request runs `.github/workflows/lighthouse.yml`: it builds the site, serves `dist/` with
`vite preview` and audits `/`, `/fr/` and `/facturation-electronique/`. The Performance, Accessibility,
Best Practices and SEO scores go to the run summary and to one pull request comment updated in place;
the full reports are the `lighthouse-report` artifact. No score fails the job yet.
