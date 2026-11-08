# ShubhSadi Project Guidelines

## Purpose and Identity

ShubhSadi is a respectful, inclusive matrimonial platform for individuals and families across Indian religions, castes, communities and regions. Its companion foundation initiative is intended to support financially disadvantaged girls and their families with complete dignity. Never use pity-based storytelling or invent beneficiaries, statistics, registrations, certificates or impact claims.

Brand direction: traditional Indian, premium, elegant, trustworthy, warm, welcoming, and socially responsible.  
Tagline: **ShubhSadi – Rishtey Jo Dil Se Judey**.

---

## Architecture & Technical Boundaries

- **Static Frontend Foundation**: Pure React 18, Vite 6, HTML5, CSS3, ES2022+ and React Router v6.
- **Strict Frontend Boundary**: Static frontend application. No backend server (Node, Express, Spring Boot, PHP, Python), cloud database (MySQL, PostgreSQL, MongoDB, Firebase, Supabase), custom API, or paid infrastructure.
- **Code Splitting & Performance**: Route-level code splitting using `React.lazy` and `React.Suspense` with a custom `LoadingSpinner`. Search inputs are debounced (250ms) to prevent unnecessary re-rendering. Monolithic bundle broken into lightweight, per-page modules.
- **Client Storage**: Browser `localStorage` and `sessionStorage` provide demonstration persistence for accounts (`shubhsadi_demo_accounts_v1`), sessions (`shubhsadi_demo_session_v1`), registration drafts (`shubhsadi_registration_draft_v1`), profile biodata (`shubhsadi_profiles_v1`), visibility preferences (`shubhsadi_profile_preferences_v1`), reports (`shubhsadi_profile_reports_v1`), messages (`shubhsadi_messages_v1`), memberships (`shubhsadi_memberships_v1`), SEO overrides (`shubhsadi_seo_meta_v1`), and appearance settings (`shubhsadi_appearance_v1`). Storage handlers wrap reads and writes in `try/catch` with QuotaExceededError handling.
- **Frontend Security & Prototype Limitations**:
  - Browser-side route guards (`<ProtectedRoute>`) demonstrate UX access control, not production authorization.
  - Plaintext passwords, identity documents, bank details, and permanent photo files are never persisted. Passwords are hash-checked locally via Web Crypto SHA-256 for demo realism.
  - Redirection paths are strictly validated using `safeRedirect` to prevent Open Redirect vulnerabilities.
  - User text inputs are sanitized with `sanitizeInput` to strip dangerous HTML, `<script>` tags, and malicious script protocols.
  - Image file uploads are validated with `validateImageFile` for strict MIME type (`image/jpeg`, `image/png`, `image/webp`) and size (<= 3MB). Object URLs are revoked on removal with `URL.revokeObjectURL` to prevent memory leaks.
  - Prototype disclosures are displayed on authentication, account, admin, and profile views to make clear that data resides in the local browser.
- **Matrimonial Safety & Privacy Controls**:
  - Contact information (phone, email) is masked by default (`maskPhone`, `maskEmail`) and is not visible without mutual interest acceptance.
  - Profile visibility modes (`visible`, `limited`, `hidden`) are strictly respected in discovery. Deactivated profiles are excluded from candidate search.
  - Blocked profile relationships (`getBlocked`) prevent blocked users from viewing biodata, appearing in recommendations, or exchanging messages.
  - Dedicated `ReportModal` records concerns in the local administrative safety log.
  - Profile sharing modal / clipboard copy provides safe, sanitized biodata sharing links.
  - Data reset controls allow users to clear all demonstration data from their browser.
- **SEO Optimization**:
  - Dynamic `SEOHead` component updates `document.title`, `<meta name="description">`, `<meta name="robots">`, canonical link, and Open Graph metadata per route.
  - Supports live administrative overrides from `/admin/seo`.
  - Private routes (`/dashboard/*`, `/profile/*`, `/account`, `/admin/*`, `/login`, `/register`, `/forgot-password`) enforce `noindex, nofollow`.
  - Public routes (`/`, `/about`, `/how-it-works`, `/community`, `/foundation`, `/pricing`) are indexed with valid JSON-LD structured data:
    - Homepage: `Organization`, `WebSite`, and `FAQPage` schemas.
    - Informational & pricing pages: `BreadcrumbList` schema.
  - Root `public/robots.txt` and `public/sitemap.xml` are statically served and bundled to `dist/`.
- **Error Handling & Reliability**:
  - `ErrorBoundary` wraps the entire application routing tree, preventing blank screens on rendering exceptions and providing a graceful retry/home fallback.
  - Dedicated `NotFoundPage` (404) provides clear navigation back to the homepage or search.
  - `ImageWithFallback` and `ProfileAvatar` handle missing or broken photographs with an auspicious Haldi monogram.
- **Deployment Compatibility**: Builds with `npm run build` using standard Vite static output (`dist/`) compatible with GitHub Pages, Netlify, Vercel, and Cloudflare Pages.

---

## Design System: Haldi-Wala Halka Peela Transformation

The visual identity is inspired by traditional Indian wedding aesthetics—specifically the warmth and joy of haldi ceremonies—balanced with deep burgundy and champagne gold for an elegant, premium matrimonial platform.

### Color Tokens (`src/styles/global.css`)

| Token | Variable | Value | Purpose |
|---|---|---|---|
| Deep Burgundy | `--color-primary` | `#741F35` | Primary brand color, main headings, primary action buttons |
| Dark Burgundy | `--color-primary-dark` | `#541426` | Hero text headings, footer background, admin sidebar |
| Muted Maroon | `--color-primary-light` | `#913B4D` | Secondary brand accents, subtle gradients |
| Soft Haldi Ivory | `--color-haldi-soft` | `#FFF8E7` | Primary page background throughout the site |
| Warm Cream | `--color-cream` | `#FFF3D6` | Secondary section background, alternate card tint |
| Pale Haldi Yellow | `--color-haldi` | `#F8E7A1` | Turmeric accent badges, hero highlights, search button |
| Haldi Glow | `--color-haldi-glow` | `#FDF2CC` | Notice banners, active nav pills, card hover glow |
| Champagne Gold | `--color-champagne` | `#D9B66F` | Auspicious ornaments, borders, star motifs, badges |
| Champagne Light | `--color-champagne-light` | `#EBD7A9` | Subtle borders, progress bar accents |
| Warm White | `--color-surface` | `#FFFCF5` | Primary surface for cards, panels, forms, modals |
| Warm Charcoal | `--color-text` | `#342C28` | High-contrast readable body text (> 9:1 contrast) |
| Warm Grey | `--color-text-secondary` | `#74685D` | Subtitles, meta descriptions, secondary copy |
| Soft Beige | `--color-border` | `#E9DCC3` | Elegant structural borders and dividers |

### Typography & Hierarchy
- **Expressive Headings**: `Playfair Display`, serif (weights 500, 600, 700). Used for major titles and emotional branding moments.
- **Interface Copy**: `DM Sans`, sans-serif (weights 400, 500, 600, 700). High legibility across desktop, tablet, and mobile displays.
- **Official Brand Emblem**: Royal Indian wedding medallion featuring a flowing golden ribbon forming the letter "S" framing a traditional bride and groom in sacred wedding attire, crowned with an auspicious golden lotus (`/images/branding/shubhsadi-logo.png`).

---

## Local Real Images & Asset Structure

All photographs are locally hosted in `public/images/` without any external hotlinks or third-party image delivery dependencies:

```
public/images/
├── branding/
│   └── shubhsadi-logo.png         # Official high-resolution ShubhSadi royal emblem
├── home/
│   ├── hero-desktop.jpg           # High-resolution full-screen wedding couple hero (desktop)
│   ├── hero-mobile.jpg            # Responsive mobile wedding couple hero
│   └── category/
│       ├── cat-brides.jpg         # Category: Verified Brides
│       ├── cat-grooms.jpg         # Category: Verified Grooms
│       ├── cat-religion.jpg       # Category: Traditions & Religions
│       ├── cat-community.jpg      # Category: Community & Heritage
│       ├── cat-language.jpg       # Category: Mother Tongue
│       └── cat-location.jpg       # Category: Cities & Regions
├── hero/
│   └── hero-wedding-couple.jpg    # Authentic Indian wedding bride & groom portrait
├── wedding/
│   ├── wedding-haldi.jpg          # Traditional Haldi ceremony turmeric ritual
│   ├── wedding-mandap.jpg         # Auspicious floral wedding mandap
│   ├── wedding-sangeet.jpg        # Joyous family sangeet & celebration
│   ├── wedding-ritual.jpg         # Saptapadi / Seven vows sacred ritual
│   ├── wedding-sikh.jpg           # Anand Karaj Sikh wedding ceremony
│   ├── wedding-muslim.jpg         # Muslim Nikah sacred union ceremony
│   └── wedding-christian.jpg      # Christian wedding vows ceremony
├── couples/
│   ├── couple-story-1.jpg         # Real couple success journey (Ananya & Siddharth)
│   ├── couple-story-2.jpg         # Real couple success journey (Kavya & Arjun)
│   └── couple-story-3.jpg         # Real couple success journey (Meera & Rohan)
├── families/
│   ├── family-celebration.jpg     # Traditional Indian family wedding celebration
│   └── parents-blessing.jpg       # Parents blessing couple with love and elders' warmth
├── foundation/
│   └── foundation-community.jpg   # Social welfare community support
├── membership/
│   └── membership-vip.jpg         # Premium bespoke matrimonial services
└── profiles/
    ├── brides/
    │   ├── bride-01.jpg .. bride-12.jpg  # 12 authentic bride portraits
    └── grooms/
        ├── groom-01.jpg .. groom-12.jpg  # 12 authentic groom portraits
```

**Licensing & Ethical Usage Note**:  
Photographs are sourced from permissive, royalty-free stock collections (Unsplash License, CC0) permitting commercial and non-commercial web application use. All demo profiles are explicitly labeled as synthetic demonstration candidates for privacy, family respect, and ethical matrimonial standards.

---

## Mobile-First Responsiveness Standards

- **Target Sizes**: WCAG 2.5.5 / 2.5.8 compliant tap targets (minimum 44px height for buttons, dropdowns, inputs, and primary navigation links).
- **Tested Breakpoints**:
  - Small Mobile: 320px, 360px, 375px
  - Modern Mobile: 390px, 414px, 430px
  - Tablets: 768px, 1024px
  - Desktops & Large Displays: 1366px, 1920px
- **Mobile Navigation**: Compact header, sliding drawer with backdrop blur, keyboard escape listener, and auto-close on route transition.
- **Zero Horizontal Overflow**: All containers and cards use fluid percentage widths and `box-sizing: border-box`.

---

## Reusable Components & Architecture

- `src/components/common/Breadcrumbs.jsx`: Accessible breadcrumbs hierarchy helping parents and elders navigate with confidence.
- `src/components/common/ProfileAvatar.jsx`: Robust profile photo component with instant graceful fallback to monogram.
- `src/components/common/BackToTop.jsx`: Floating back-to-top button appearing after 400px of scrolling.
- `src/components/common/ErrorBoundary.jsx`: Catches client exceptions and renders a warm, dignified fallback view.
- `src/components/common/LoadingSpinner.jsx`: Auspicious Haldi gold spinner used for Suspense lazy fallbacks.
- `src/components/common/SEOHead.jsx`: Head metadata manager and JSON-LD injector with admin override support.
- `src/components/common/PrivacyNotice.jsx`: Standard prototype disclosure banner.
- `src/components/common/ReportModal.jsx`: Interactive modal to report profile concerns to the local admin log.
- `src/components/common/ImageWithFallback.jsx`: Image wrapper with automatic fallback on error.
- `src/components/layout/Header.jsx`: Responsive header with auth-state awareness (Dashboard/Logout vs Register/Login) and accessibility skip link.
- `src/components/layout/Footer.jsx`: Multi-column footer with haldi accents, helpline number, and prototype notices.
- `src/layouts/SiteLayout.jsx`: Master site shell linking `<main id="main-content">` and `BackToTop`.
- `src/pages/ContactPage.jsx`: Dedicated family helpline page with phone (+91 98765 43210), WhatsApp, and interactive inquiry form.
- `src/pages/PrintBiodataPage.jsx`: Standardized A4 matrimonial biodata generator with framed photo for printing and WhatsApp sharing.
- `src/pages/NotFoundPage.jsx`: Accessible 404 page with navigation shortcuts.

---

## Multilingual System (10 Indian Regional Languages)

ShubhSadi features complete, client-side multilingual support with zero external API latency, powered by `i18next` and `react-i18next`.

- **Storage Key**: `shubhsadi_language_v1` in `localStorage`.
- **Supported Languages**:
  1. **English (`en`)**: Global & metropolitan communication.
  2. **Hindi (`hi` - हिंदी)**: Devanagari script for North & Central India.
  3. **Marathi (`mr` - मराठी)**: Devanagari script for Maharashtra.
  4. **Gujarati (`gu` - ગુજરાતી)**: Gujarati script for Gujarat & diaspora.
  5. **Bengali (`bn` - বাংলা)**: Bengali script for West Bengal & East India.
  6. **Punjabi (`pa` - ਪੰਜਾਬੀ)**: Gurmukhi script for Punjab.
  7. **Tamil (`ta` - தமிழ்)**: Tamil script for Tamil Nadu & South India.
  8. **Telugu (`te` - తెలుగు)**: Telugu script for Andhra Pradesh & Telangana.
  9. **Kannada (`kn` - ಕನ್ನಡ)**: Kannada script for Karnataka.
  10. **Malayalam (`ml` - മലയാളം)**: Malayalam script for Kerala.
- **Header Language Selector (`src/components/common/LanguageSelector.jsx`)**:
  - Displays a compact, elegant trigger button (`🌐 English ▾`) in the desktop and mobile navigation.
  - Opens a clean, floating panel displaying all 10 languages in their native script on click.
  - Automatically closes on language selection, outside clicks, or `Escape` key press.
- **Full-Site Coverage**: Every route (Homepage, Discovery, Dashboard, Profile, Messages, Pricing, Account, Recovery, Donation, Safety Report) renders translated strings without English leakage.

---

## Social Foundation & Voluntary Contribution System

- **Mission**: Supporting the marriage ceremonies of daughters from financially weak families with complete dignity and respect.
- **Dedicated Page**: `/donate` (`src/pages/DonationPage.jsx`).
- **Verified Beneficiary Banking Credentials**:
  - **Beneficiary Name**: `Yuva Prerna Foundation`
  - **Account Number**: `701801010050235`
  - **IFSC Code**: `UBIN0570184`
  - **Bank Name**: `Union Bank of India`
  - **UPI ID**: `QR919453309686-0235@unionbankofindia`
- **QR Code Asset**:
  - `public/images/donation/shubhsadi-donation-upi-qr.png` (Extracted exact 597×597 square QR matrix with 30px quiet zone, verified via `jsQR` scanner).
  - Constrained via `aspect-ratio: 1 / 1; max-width: 250px;` inside an antique champagne-gold frame with ornate corner florets.
- **Voluntary Tier Options**:
  - ₹101 (*Shubh Shagun*)
  - ₹251 (*Aashirwad*)
  - ₹501 (*Sahayog*)
  - ₹1,001 (*Kanyadan Sahayata*)
  - Custom amount field

---

## Authentication & Demonstration Accounts

- **Combined Header Button**: Single `Login / Register` button leading to dual-tab switcher (`[🔑 Login]` vs `[✨ Create New Profile]`).
- **Login Input**: Accepts either registered email address or 10-digit Indian mobile number.
- **Password Visibility**: Interactive toggle with eye icons (`👁️` / `🙈`).
- **Pre-seeded Demonstration Credentials**:
  - **Bride Demo**: `aarohi.sharma@example.com` / `9876500001` (Password: `ShubhSadi@2026`)
  - **Groom Demo**: `arjun.sharma@example.com` / `9876500002` (Password: `ShubhSadi@2026`)
  - **Admin Demo**: `admin@shubhsadi.com` / `9876500000` (Password: `ShubhSadi@2026`)
- **1-Click Test Chips**: Single-tap demo access directly from the login form.
- **Registration Creator Roles**:
  - Myself, My Son, My Daughter, My Brother, My Sister, Relative or Friend.
  - Accompanied by prominent, respectful guidance for parents and elders.

---

## Verified Commands & Testing

```powershell
# Development server
npm.cmd run dev

# Production build (ESM code-split static build into dist/)
npm.cmd run build

# Static preview server
npm.cmd run preview
```
