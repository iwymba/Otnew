# StaySync — Channel Manager product website

Marketing website for a hotel channel manager (Booking.com, Agoda, Expedia and more in one platform),
built with Next.js 16, React 19, Tailwind CSS 4 and lucide-react icons.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Pages

| Route           | Purpose                                                        |
| --------------- | -------------------------------------------------------------- |
| `/`             | Home — hero, dashboard preview, features, app, pricing, FAQ    |
| `/features`     | Full feature list and deep dives                               |
| `/integrations` | OTA / channel list and other integrations                      |
| `/mobile-app`   | iOS & Android app showcase                                     |
| `/pricing`      | Subscription plans, custom/white-label plan, comparison table  |
| `/contact`      | Demo / trial / custom quote form (`?type=demo|trial|custom`)   |

## Where to edit

- **Brand name, contact details, prices, plans, FAQ, testimonials:** `src/lib/site.ts`
- **Brand colours:** the `--color-brand-*` values in `src/app/globals.css`
- **Logo:** `src/components/Logo.tsx`
- **App Store / Google Play links:** `src/components/AppStoreButtons.tsx`
- **Contact form submission:** the `onSubmit` function in `src/components/ContactForm.tsx`
  (currently only shows a thank-you message — connect it to your email/CRM).

Stats and testimonials are placeholder copy — replace them with real figures and real customer quotes before launch.
