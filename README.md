# Strong Associations

Website for Strong Associations LLC: technology leadership for associations.

Built with Next.js and [Once UI](https://once-ui.com), starting from the Magic Portfolio template (see LICENSE). The template requires the "Built with Once UI" credit in the footer.

## Run locally

```
npm install
npm run dev
```

## Where things live

- Page copy: `src/resources/content.ts`
- Theme, routes and effects: `src/resources/once-ui.config.ts`
- Shared section components and styles: `src/components/site/`
- Pages: `src/app/` (home, services, claude-solutions, who-we-serve, about, contact)

## Placeholders to fill

- `company.email` and `company.bookingUrl` in `content.ts` (Contact page shows placeholders until set)
- Photo spots are labeled placeholders (`Photo` component)
- `NEXT_PUBLIC_SITE_URL` env var once the domain is final
