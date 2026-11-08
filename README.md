# ShubhSadi – Rishtey Jo Dil Se Judey

> A premium, culturally enriched Indian matrimonial single-page application built on React 18, Vite 6, and modern accessible CSS. Designed around traditional Indian wedding aesthetics—featuring a subtle **Haldi-Wala Halka Peela (soft turmeric-yellow) visual identity**, deep royal burgundy, and champagne gold.

---

## 1. Project Overview & Objectives

**ShubhSadi** (*"Rishtey Jo Dil Se Judey"*) is a modern, dignified matrimonial web application designed to facilitate respectful lifelong unions across Indian communities, traditions, and regions. The platform emphasizes family values, cultural inclusivity, high-standard digital privacy, and social welfare responsibility.

### Key Objectives
- **Cultural Authenticity**: Celebrate Indian wedding heritage with an auspicious haldi ceremony aesthetic and authentic photography.
- **Family-Centered Experience**: Empower parents, siblings, and individuals to create biodatas, filter preferences, and initiate respectful conversations.
- **Granular Privacy & Safety**: Mask contact details and full photos by default until mutual interest is accepted; provide report and block controls.
- **High Performance & Accessibility**: Fast loading, WCAG 2.1 AA/AAA compliance, fluid mobile responsiveness across all devices (320px to 1920px), and zero external image hotlinking.
- **Deployment-Ready Frontend**: 100% static single-page application ready for immediate static hosting (GitHub Pages, Netlify, Vercel, Cloudflare Pages).

---

## 2. Technology Stack

- **Core Framework**: React 18.3.1 (Strict Mode)
- **Build Tool & Bundler**: Vite 6.0.5
- **Routing**: React Router DOM 6.28.0 (Code-split with `React.lazy` and `React.Suspense`)
- **Styling Architecture**: Pure CSS3 with semantic custom properties (`:root`), responsive CSS grid, flexbox, and KaTeX/print media queries
- **Typography**: Google Fonts (`Playfair Display` serif for emotional branding; `DM Sans` for high legibility interface copy)
- **Persistence**: Browser `localStorage` and `sessionStorage` with safe JSON parsing, schema fallbacks, and QuotaExceededError protection
- **Security Utilities**: Client-side SHA-256 password hashing (Web Crypto API), XSS input sanitization, MIME-type validation, open-redirect guards
- **SEO & Structured Data**: Dynamic document head management via `SEOHead.jsx` injecting Open Graph, canonical links, and Schema.org JSON-LD

---

## 3. Main Features by Phase

| Phase | Module | Key Capabilities |
|---|---|---|
| **Phase 1** | **Foundation** | Reusable design system, responsive container grid, accessible skip-to-content links, unified header & footer. |
| **Phase 2** | **Public Experience** | Hero with real Indian wedding photography, quick partner search (city, age, gender), featured candidate biodatas, traditions showcase, FAQ accordion. |
| **Phase 3** | **Registration & Auth** | 9-step registration wizard with auto-draft persistence, age validation, password strength indicator, session restoration, remember-me. |
| **Phase 4** | **Profile & Biodata** | Matrimonial biodata editor, completeness meter, temporary photo gallery, privacy toggles, printable A4 biodata (`/profile/print`). |
| **Phase 5** | **Matchmaking & Search** | Discovery across 48 demo profiles, debounced search (250ms), multidimensional filters (religion, community, city, education, diet), compatibility breakdown, one-click profile link sharing. |
| **Phase 6** | **User Dashboard** | Summary metrics, recommended matches, sent/received interest handling (accept/decline/withdraw), recently viewed candidates, activity log, notification center. |
| **Phase 7** | **Communication** | Private conversation list, message history, read indicators, input sanitization, conversation deletion, candidate thumbnail previews. |
| **Phase 8** | **Membership & Plans** | Free, Silver, Gold, Platinum plan comparisons, simulated subscription upgrades, expiry lifecycle, feature entitlement locks. |
| **Phase 9** | **Theme, Security & SEO** | Subtle Haldi-Wala Peela color transformation, dynamic SEO metadata, canonical links, `robots.txt`, `sitemap.xml`, global `ErrorBoundary`, 404 page, profile reporting modal. |
| **Phase 10**| **Final Integration & Polish** | 35+ local real photographs, Netlify `_redirects`, GitHub Pages `404.html` SPA routing, Admin live SEO & appearance customizers, floating back-to-top control. |
| **Phase 11**| **Multilingual & Social Mission** | 10 regional Indian languages with Noto Sans scripts, official brand emblem, complete voluntary donation system with cropped square UPI QR code & Union Bank details for Yuva Prerna Foundation, redesigned 2-column auth with 1-click demo accounts, and space-optimized navbar with circular first-letter avatar & dropdown. |

---

## 4. Architecture & Data Flow

```
[Browser / Client Display]
         │
         ▼
[React 18 + Vite SPA Shell]
         │
    ┌────┴─────────────────────────────┐
    ▼                                  ▼
[Public Routes]               [Protected Routes]
(Home, Search, About,         (Dashboard, Profile, Messages,
 Community, Foundation)        Account, Admin Console)
    │                                  │
    └────────────────┬─────────────────┘
                     ▼
          [Centralized Data Layer]
    ┌────────────────┼────────────────┐
    ▼                ▼                ▼
demoProfiles.js   Stores & Services  Security Utils
(48 Profiles)   (profile, message,   (sanitizeInput,
                 membership, search)  maskPhone/Email)
                     │
                     ▼
     [Browser LocalStorage & SessionStorage]
```

---

## 5. Folder Structure

```
shubhsadi/
├── public/
│   ├── favicon.png             # Official ShubhSadi royal emblem browser favicon
│   ├── favicon.svg             # Vector clip-path favicon fallback
│   ├── robots.txt              # Search engine crawler directives
│   ├── sitemap.xml             # Search engine XML sitemap
│   ├── _redirects              # Netlify SPA routing rewrite rule
│   ├── 404.html                # GitHub Pages SPA fallback redirection script
│   └── images/
│       ├── branding/           # Official ShubhSadi royal wedding emblem
│       ├── home/               # Full-screen desktop & mobile hero assets and category cards
│       ├── hero/               # High-res Indian wedding hero couple
│       ├── wedding/            # Haldi, Mandap, Sangeet, Ritual, Sikh, Muslim, Christian ceremonies
│       ├── couples/            # Real couple success stories
│       ├── families/           # Traditional family celebration & parents blessing photography
│       ├── foundation/         # Community social welfare imagery (Samuhik Vivah)
│       ├── membership/         # Bespoke matrimonial consultation
│       └── profiles/
│           ├── brides/         # 12 authentic bride portrait photographs
│           └── grooms/         # 12 authentic groom portrait photographs
├── src/
│   ├── components/
│   │   ├── common/             # ProfileAvatar, BackToTop, ErrorBoundary, SEOHead, ReportModal
│   │   └── layout/             # Header (with hamburger drawer & announcement), Footer
│   ├── context/                # AuthContext (demo authentication & session state)
│   ├── data/                   # demoProfiles.js, membershipPlans.js
│   ├── layouts/                # SiteLayout.jsx
│   ├── pages/                  # HomePage, DiscoveryPage, ProfilePage, DashboardPage, etc.
│   ├── services/               # matchmaking, membershipService, catalogService, adminDemoService
│   ├── styles/                 # global.css (Haldi design system & responsive tokens)
│   ├── utils/                  # security.js, profileStore.js, messageStore.js, dashboardStore.js
│   ├── App.jsx                 # Lazy-loaded route map & ProtectedRoute guards
│   └── main.jsx                # Application mounting & React root
├── index.html                  # HTML5 entry shell with preconnected fonts & meta tags
├── package.json                # Project dependencies & npm scripts
├── vite.config.js              # Vite React configuration
├── PROJECT_GUIDELINES.md       # Comprehensive architecture & engineering rules
└── README.md                   # Complete documentation
```

---

## 6. Installation & Local Development

### Prerequisites
- Node.js (version 18.x or 20.x recommended)
- npm (version 9.x or 10.x)

```powershell
# 1. Clone or extract the project directory
cd c:\Users\pande\Desktop\shubhsadi

# 2. Install dependencies
npm.cmd install

# 3. Start local development server with Hot Module Replacement (HMR)
npm.cmd run dev
```

The application will be available at: `http://localhost:5173/`

---

## 7. Production Build & Static Preview

```powershell
# Create optimized production build
npm.cmd run build

# Preview production build locally
npm.cmd run preview
```

The static build is output to `dist/`:
- Bundles are minified and code-split into lightweight modules (`index.js`, `HomePage.js`, `DiscoveryPage.js`, etc.).
- All local photographs from `public/images/` are copied directly to `dist/images/`.
- Production bundle size: **187 kB (61 kB gzip)**.

---

## 8. Demo User Credentials & Instructions

The platform includes simulated demonstration accounts for testing user flows without needing external sign-ups:

### User Demo Account
- **Registration**: Click **Register Free** in the header or homepage to walk through the multi-step biodata wizard.
- **Preloaded Profile**: Upon registration, an account is created in `localStorage` with a sample candidate profile.
- **Quick Exploration**: Users can browse `/matches` as guests; sending interests, shortlisting, and chatting requires being signed in.

### Admin Demo Account
- **Admin Login Route**: `/admin/login`
- **Email**: `admin@demo.shubhsadi.local`
- **Password**: `demo-admin`
- **Admin Capabilities**:
  - **Overview**: Real-time stats on registered demo accounts, pending approvals, and safety reports.
  - **SEO Management (`/admin/seo`)**: Live editing of site title, meta description, and social sharing image.
  - **Appearance Customizer (`/admin/appearance`)**: Adjust Haldi theme accent and toggle site-wide announcement banners.
  - **Profile Approvals**: Mark candidate profiles as *Pending*, *Demo Approved*, *Needs Correction*, or *Suspended*.
  - **Safety Reports**: Review reports submitted from the frontend [`ReportModal`](file:///c:/Users/pande/Desktop/shubhsadi/src/components/common/ReportModal.jsx).

---

## 9. Local Data Persistence Architecture

All demonstration data resides in the browser's `localStorage` and `sessionStorage`:

| Storage Key | Purpose |
|---|---|
| `shubhsadi_demo_accounts_v1` | Registered demo user accounts (hashed credentials & metadata) |
| `shubhsadi_demo_session_v1` | Active authenticated user session |
| `shubhsadi_profiles_v1` | Candidate biodata details, horoscope, education, family |
| `shubhsadi_profile_preferences_v1` | Privacy toggles (photo visibility, contact visibility) |
| `shubhsadi_profile_reports_v1` | Safety reports logged by users |
| `shubhsadi_messages_v1` | Message logs between mutually accepted connections |
| `shubhsadi_memberships_v1` | Active membership plans & subscription histories |
| `shubhsadi_seo_meta_v1` | Live administrative SEO title, description, and OG image |
| `shubhsadi_appearance_v1` | Theme intensity and top announcement banner |
| `shubhsadi_homepage_content_v1` | Custom homepage headline and subtitle |

> **Resetting Demo Data**: Go to `/account` and click **"Reset Demonstration Data"** to restore all defaults.

---

## 10. Local Real Image Asset Inventory

All 35+ photographs are stored locally inside `public/images/` with zero third-party hotlinking:
- `hero/hero-wedding-couple.jpg` (514 KB)
- `wedding/wedding-haldi.jpg` (249 KB)
- `wedding/wedding-mandap.jpg` (31 KB)
- `wedding/wedding-sangeet.jpg` (32 KB)
- `wedding/wedding-ritual.jpg` (127 KB)
- `couples/couple-story-1.jpg` (218 KB), `couple-story-2.jpg` (179 KB), `couple-story-3.jpg` (98 KB)
- `families/family-celebration.jpg` (55 KB)
- `foundation/foundation-community.jpg` (82 KB)
- `membership/membership-vip.jpg` (47 KB)
- `profiles/brides/bride-01.jpg` to `bride-12.jpg` (12 authentic bride portraits)
- `profiles/grooms/groom-01.jpg` to `groom-12.jpg` (12 authentic groom portraits)

---

## 11. SEO & Social Sharing Configuration

- **Title & Description**: Managed via [`SEOHead.jsx`](file:///c:/Users/pande/Desktop/shubhsadi/src/components/common/SEOHead.jsx) with support for real-time admin overrides.
- **Robots Directives**: Public pages (`/`, `/about`, `/how-it-works`, `/community`, `/foundation`, `/pricing`) are set to `index, follow`. Private pages (`/dashboard/*`, `/profile/*`, `/account`, `/admin/*`) enforce `noindex, nofollow`.
- **Structured Data (JSON-LD)**:
  - Homepage: `Organization`, `WebSite`, and `FAQPage` schemas.
  - Informative pages: `BreadcrumbList` schema.
- **Static Assets**: [`robots.txt`](file:///c:/Users/pande/Desktop/shubhsadi/public/robots.txt) and [`sitemap.xml`](file:///c:/Users/pande/Desktop/shubhsadi/public/sitemap.xml) are bundled directly to `dist/`.

---

## 12. Deployment Instructions

### A. Netlify Deployment
1. Connect repository or upload `dist/` folder.
2. **Build Command**: `npm run build`
3. **Publish Directory**: `dist`
4. **SPA Rewrite**: The included [`public/_redirects`](file:///c:/Users/pande/Desktop/shubhsadi/public/_redirects) file (`/* /index.html 200`) automatically handles deep-link routing.

### B. GitHub Pages Deployment
1. Set repository source to GitHub Pages branch (e.g. `gh-pages` or `/docs`).
2. **SPA Routing**: The included [`public/404.html`](file:///c:/Users/pande/Desktop/shubhsadi/public/404.html) and [`index.html`](file:///c:/Users/pande/Desktop/shubhsadi/index.html) script handle client-side path restoration across refreshes.

---

## 13. Frontend Prototype Disclosures & Future Backend Roadmap

**ShubhSadi** is currently a rich frontend single-page application prototype. Before commercial production, the following server infrastructure will be required:

1. **Enterprise Authentication**: Server-backed JWT / OAuth2 authentication with multi-factor authentication (MFA) and bcrypt/argon2 password hashing.
2. **Persistent Relational Database**: PostgreSQL / MySQL with row-level security (RLS) to synchronize accounts, candidate biodatas, and horoscopes across devices.
3. **Real-Time Messaging**: WebSockets / Socket.io server with encryption for live messaging and typing indicators.
4. **Cloud Media Storage**: Secure S3 / Cloud Storage buckets with CDN distribution and automated watermarking for user-uploaded photographs.
5. **Payment Processing**: Integration with licensed payment gateways (Razorpay, Stripe) for real membership plan subscriptions.
6. **Government ID Verification**: Digilocker / Aadhaar verification APIs for genuine profile verification badges.
7. **Abuse Moderation**: Automated content filtering, rate limiting, and administrative moderation queues.

---

## 14. License & Attribution

- **Source Code**: Developed for ShubhSadi. All rights reserved.
- **Photographs**: Sourced under Unsplash License and Creative Commons Zero (CC0) royalty-free terms. Models are illustrative demonstration candidates only.
- **Typography**: Licensed under the SIL Open Font License (`Playfair Display`, `DM Sans`).
