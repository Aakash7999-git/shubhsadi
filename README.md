# ShubhSadi

**ShubhSadi – A Social Welfare Initiative**
*Rishtey Jo Dil Se Judey*

ShubhSadi aims to help financially disadvantaged individuals and families arrange dignified marriages. This website introduces the mission, describes intended support areas, presents illustrative wedding imagery, and shares contribution information.

## Public website

- Home, About, Services, Impact Gallery, Donate, Contact, Privacy Policy, and Terms pages
- English and Hindi content with a header language switcher; the selected language is saved only in browser local storage
- The original project logo and supplied donation QR image
- Editable payment and contact placeholders in `src/data/donationConfig.js`
- No registration, login, matrimonial profiles, search, matchmaking, messaging, membership plans, database, or backend
- Contact details remain placeholders until confirmed; the site does not accept or send enquiries
- Donation transfers, if made, happen in an external payment app; the site does not process or confirm payments

All wedding photographs are illustrative and are not represented as verified ShubhSadi beneficiaries or activities. Confirm image permissions, organization details, donation-recipient details, and contact information before publishing.

## Technology

- Vanilla JavaScript, Vite 6, and responsive CSS
- Client-side navigation with static-hosting fallbacks
- No backend, database, authentication service, or payment gateway

## Development

```powershell
npm install
npm run dev
npm run build
npm run preview
```

## Deployment

### Netlify

Build with `npm run build` and publish `dist/`. `public/_redirects` supplies the static-site route fallback.

### GitHub Pages project site

For this repository’s `/shubhsadi/` project-site path, build with `npm run build:github` and publish `dist/`. The Vite base path, client-side navigation, and public asset URLs use that project path. `public/404.html` supports direct navigation to client-side routes.

For a root-domain GitHub Pages site, use the standard `npm run build` instead.

## Project structure

```text
src/
  main.js           Vanilla JavaScript rendering, navigation, and interactions
  data/             Editable foundation contact and payment configuration
  i18n/             Central English and Hindi translation dictionary
  styles/           Responsive visual system
  utils/            Public asset path helper
public/
  images/           Branding, wedding, foundation, and donation images
```

The hero-photo slot is intentionally reserved until an approved Samuhik Vivah photograph is supplied. Add the approved image under `public/images/foundation/` and set `heroImage` in `src/data/websiteImages.js` to its relative path.
