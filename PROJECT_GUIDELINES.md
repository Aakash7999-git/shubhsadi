# ShubhSadi Project Guidelines

## Purpose and identity

ShubhSadi is a social welfare initiative dedicated to helping financially disadvantaged individuals and families arrange dignified marriages. The website is informational and encourages voluntary community participation.

- Brand name: **ShubhSadi – A Social Welfare Initiative**
- Tagline: **Rishtey Jo Dil Se Judey**
- Never present ShubhSadi as a matchmaking or matrimonial platform.
- Do not invent registrations, founding history, beneficiary numbers, completed activities, testimonials, tax eligibility, or financial reports.
- Describe services as intended support unless current availability and eligibility are confirmed.
- Use respectful language and protect the privacy and dignity of families.

## Frontend boundary

- Vanilla JavaScript, Vite, and static assets only.
- Do not add a backend, database, authentication, payment processing, or message-submission flow.
- All routes must remain publicly accessible without accounts.
- Do not add profile creation, partner search, matchmaking, messaging, membership, or interest-request features.
- Support English and Hindi. Only the selected language may be stored in browser local storage; do not store identity or financial information.

## Configuration and payments

- Keep contribution and contact placeholders in `src/data/donationConfig.js`.
- The existing `public/images/donation/shubhsadi-donation-upi-qr.png` is the supplied QR image. Preserve the file and its pixels; do not redraw, recolor, crop, distort, or cover it.
- Until actual details are confirmed, leave UPI ID and bank fields empty so the page displays “To be provided.”
- Do not add fake payment details, suggested allocations, tax claims, payment gateways, or success confirmations.
- Tell visitors to verify the payee and amount in their payment app. The frontend cannot confirm a transfer or issue a receipt.
- Leave phone, email, address, WhatsApp, and social links blank until the organization confirms them.

## Images and storytelling

- Keep the supplied ShubhSadi logo unchanged.
- Use only a small, curated set of locally hosted wedding images.
- Clearly mark illustrative images; never imply they show ShubhSadi beneficiaries or completed work without evidence and consent.
- Confirm each image’s license and permitted use before publishing.
- Use descriptive alt text, responsive sizing, and lazy loading for below-the-fold imagery.

## Design and accessibility

- Use deep maroon `#741B2D`, royal gold `#C69A45`, ivory `#FBF7EF`, warm cream `#F5EBDD`, and dark brown `#3F302D`.
- Use serif display headings with clear sans-serif body text, calm spacing, subtle gold details, and restrained motion.
- Maintain responsive layouts, visible keyboard focus, descriptive labels, accessible navigation, and reduced-motion support.
- Keep all pages consistent with the social-welfare identity.

## Routes and deployment

- Public routes: `/`, `/about`, `/services`, `/impact`, `/donate`, `/contact`, `/privacy`, and `/terms`.
- Keep page titles, metadata, sitemap entries, and visible navigation aligned with those routes.
- Netlify uses `npm run build` and the `public/_redirects` SPA fallback.
- GitHub Pages project deployment uses `npm run build:github` for `/shubhsadi/`; client-side routes and the static asset helper must continue to respect Vite’s `BASE_URL`.

## Validation

```powershell
npm.cmd run build
npm.cmd run build:github
```

Before release, check all routes, navigation, image paths, QR visibility and scanability, placeholders, responsive layouts, browser-console output, and deployment fallbacks. Verify organization, payment, contact, and image-license details independently.
