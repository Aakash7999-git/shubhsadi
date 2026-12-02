import { translations } from './i18n/translations.js'
import { FOUNDATION_CONFIG } from './data/donationConfig.js'
import { aboutImage, donationImage, heroImage, impactImages, serviceImages } from './data/websiteImages.js'
import { publicAsset } from './utils/publicAsset.js'
import './styles/global.css'

const app = document.querySelector('#app')
const basePath = import.meta.env.BASE_URL
const languageStorageKey = 'shubhsadi-language'
const routePaths = ['/', '/about', '/services', '/impact', '/donate', '/contact', '/privacy', '/terms']
const serviceIcons = ['₹', '✦', '⌂', '❋']

function readLanguage() {
  try {
    return window.localStorage.getItem(languageStorageKey) === 'hi' ? 'hi' : 'en'
  } catch (error) {
    console.error('Unable to read the saved language preference.', error)
    return 'en'
  }
}

let language = readLanguage()
let menuOpen = false

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character])
}

function messages() {
  return translations[language]
}

function routeHref(path) {
  const cleanPath = path.replace(/^\/+/, '')
  return cleanPath ? `${basePath}${cleanPath}` : basePath
}

function currentPath() {
  const pathname = window.location.pathname
  const prefix = basePath.endsWith('/') ? basePath : `${basePath}/`
  const relativePath = pathname.startsWith(prefix)
    ? pathname.slice(prefix.length)
    : pathname.replace(/^\/+/, '')
  const normalizedPath = `/${relativePath.replace(/\/+$/, '')}`
  return normalizedPath === '/' || routePaths.includes(normalizedPath) ? normalizedPath : '/not-found'
}

function internalLink(path, label, className = '') {
  const current = currentPath()
  const active = path === current ? ' active' : ''
  const donateClass = path === '/donate' && className.includes('nav-link') ? ' donate-nav-link' : ''
  return `<a data-route href="${escapeHtml(routeHref(path))}" class="${escapeHtml(className)}${active}${donateClass}"${path === current ? ' aria-current="page"' : ''}>${label}</a>`
}

function image(path, alt, className = '', loading = 'lazy') {
  return `<img${className ? ` class="${escapeHtml(className)}"` : ''} src="${escapeHtml(publicAsset(path))}" alt="${escapeHtml(alt)}" loading="${loading}" decoding="async">`
}

function renderLanguageSwitcher(copy) {
  return `
    <div class="language-switcher" role="group" aria-label="${escapeHtml(copy.language.label)}">
      <button type="button" data-language="en" class="${language === 'en' ? 'is-selected' : ''}" aria-pressed="${language === 'en'}">${escapeHtml(copy.language.english)}</button>
      <span aria-hidden="true">|</span>
      <button type="button" data-language="hi" class="${language === 'hi' ? 'is-selected' : ''}" aria-pressed="${language === 'hi'}">${escapeHtml(copy.language.hindi)}</button>
    </div>`
}

function renderHeader(copy) {
  const navItems = [
    ['/', copy.nav.home],
    ['/about', copy.nav.about],
    ['/services', copy.nav.services],
    ['/impact', copy.nav.impact],
    ['/donate', copy.nav.donate],
    ['/contact', copy.nav.contact],
  ]

  return `
    <a href="#main-content" class="skip-link">${escapeHtml(copy.common.skipMain)}</a>
    <header class="site-header${window.scrollY > 8 ? ' is-scrolled' : ''}">
      <div class="container header-inner">
        <a data-route class="brand" href="${escapeHtml(routeHref('/'))}" aria-label="${escapeHtml(`${copy.common.brand} ${copy.nav.home}`)}">
          ${image('images/branding/shubhsadi-logo.png', copy.common.brand, 'brand-logo-img', 'eager')}
          <span><strong>${escapeHtml(copy.common.brand)}</strong><small>${escapeHtml(copy.common.tagline)}</small></span>
        </a>
        <div class="mobile-header-controls">
          <button class="menu-toggle${menuOpen ? ' is-open' : ''}" type="button" data-menu-toggle aria-expanded="${menuOpen}" aria-controls="primary-navigation" aria-label="${escapeHtml(menuOpen ? copy.common.closeNavigation : copy.common.openNavigation)}">
            <span></span><span></span><span></span>
          </button>
        </div>
        <button class="nav-overlay" type="button" data-menu-overlay aria-label="${escapeHtml(copy.common.closeNavigationOverlay)}"${menuOpen ? '' : ' hidden'}></button>
        <nav id="primary-navigation" class="primary-nav${menuOpen ? ' is-open' : ''}" aria-label="${escapeHtml(copy.common.primaryNavigation)}">
          ${navItems.map(([path, label]) => internalLink(path, escapeHtml(label), 'nav-link')).join('')}
          ${renderLanguageSwitcher(copy)}
        </nav>
      </div>
    </header>`
}

function renderFooter(copy) {
  const columns = [
    [copy.footer.explore, [[copy.nav.about, '/about'], [copy.nav.services, '/services'], [copy.nav.impact, '/impact']]],
    [copy.footer.takePart, [[copy.common.supportMission, '/donate'], [copy.nav.contact, '/contact']]],
    [copy.footer.information, [[copy.footer.privacy, '/privacy'], [copy.footer.terms, '/terms']]],
  ]

  return `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div class="footer-brand">
          <a data-route class="brand brand-light" href="${escapeHtml(routeHref('/'))}" aria-label="${escapeHtml(`${copy.common.brand} ${copy.nav.home}`)}">
            ${image('images/branding/shubhsadi-logo.png', copy.common.brand, 'brand-logo-img', 'lazy')}
            <span><strong>${escapeHtml(copy.common.brand)}</strong><small>${escapeHtml(copy.common.tagline)}</small></span>
          </a>
          <p>${escapeHtml(copy.footer.description)}</p>
          <span class="footer-note">${escapeHtml(copy.footer.note)}</span>
        </div>
        ${columns.map(([title, links]) => `
          <div>
            <h3>${escapeHtml(title)}</h3>
            ${links.map(([label, path]) => internalLink(path, escapeHtml(label))).join('')}
          </div>`).join('')}
      </div>
      <div class="container footer-bottom">
        <span>© ${new Date().getFullYear()} ${escapeHtml(copy.footer.copyright)}</span>
        <span>${escapeHtml(copy.common.tagline)}</span>
      </div>
    </footer>`
}

function renderPageHeader(copy, page, path) {
  return `
    <header class="page-header-standard foundation-page-header">
      <nav class="breadcrumb-nav" aria-label="${escapeHtml(copy.common.breadcrumbs)}">
        <span class="breadcrumb-crumb">${internalLink('/', escapeHtml(copy.nav.home), 'breadcrumb-link')}</span>
        <span class="breadcrumb-crumb"><span class="breadcrumb-divider" aria-hidden="true">›</span><span aria-current="page" class="breadcrumb-active">${escapeHtml(page.eyebrow)}</span></span>
      </nav>
      <p class="page-header-eyebrow">${escapeHtml(page.eyebrow)}</p>
      <h1 class="page-header-title">${escapeHtml(page.title)}</h1>
      <p class="page-header-lead">${escapeHtml(page.lead)}</p>
    </header>`
}

function renderSectionHeading(eyebrow, title, copy = '') {
  return `<div class="foundation-section-heading"><p class="eyebrow">${escapeHtml(eyebrow)}</p><h2>${escapeHtml(title)}</h2>${copy ? `<p>${escapeHtml(copy)}</p>` : ''}</div>`
}

function renderHome(copy) {
  const pageCopy = copy.home
  const contact = FOUNDATION_CONFIG.contact
  const heroStyle = heroImage
    ? ` style="--hero-image: url('${escapeHtml(publicAsset(heroImage))}')"`
    : ''
  const heroImageNote = heroImage
    ? ''
    : `<p class="foundation-hero-photo-placeholder" role="note">${escapeHtml(pageCopy.heroPhotoPlaceholder)}</p>`

  return {
    title: pageCopy.seoTitle,
    description: pageCopy.seoDescription,
    content: `
      <div class="foundation-home">
        <section class="foundation-hero"${heroStyle} aria-labelledby="home-title">
          <div class="container foundation-hero-content">
            <div class="foundation-hero-copy">
              <p class="foundation-kicker">${escapeHtml(pageCopy.heroKicker)}</p>
              <h1 id="home-title">${escapeHtml(pageCopy.heroTitle)}</h1>
              <p>${escapeHtml(pageCopy.heroCopy)}</p>
              <div class="foundation-hero-actions">
                ${internalLink('/donate', escapeHtml(copy.common.supportMission), 'button button-primary')}
                ${internalLink('/donate', escapeHtml(pageCopy.donateNow), 'button button-hero-outline')}
              </div>
            </div>
          </div>
          ${heroImageNote}
        </section>

        <section class="foundation-intro section-pad">
          <div class="container foundation-intro-grid">
            <div><p class="eyebrow">${escapeHtml(pageCopy.introEyebrow)}</p><h2>${escapeHtml(pageCopy.introTitle)}</h2></div>
            <div class="foundation-intro-copy"><p>${escapeHtml(pageCopy.introCopy)}</p>${internalLink('/about', `${escapeHtml(pageCopy.missionLink)} <span aria-hidden="true">${escapeHtml(copy.common.arrow)}</span>`, 'text-link')}</div>
          </div>
        </section>

        <section class="foundation-mission section-pad">
          <div class="container">
            ${renderSectionHeading(pageCopy.missionEyebrow, pageCopy.missionTitle, pageCopy.missionCopy)}
            <figure class="foundation-mission-image">${image('images/wedding/wedding-ritual.jpg', pageCopy.missionImageAlt)}<figcaption>${escapeHtml(copy.common.illustrative)}</figcaption></figure>
            <div class="foundation-mission-grid">
              <article class="foundation-statement-card"><span class="statement-mark" aria-hidden="true">01</span><p class="eyebrow">${escapeHtml(pageCopy.missionLabel)}</p><h3>${escapeHtml(pageCopy.missionCardTitle)}</h3><p>${escapeHtml(pageCopy.missionCardCopy)}</p></article>
              <article class="foundation-statement-card foundation-statement-card-dark"><span class="statement-mark" aria-hidden="true">02</span><p class="eyebrow">${escapeHtml(pageCopy.visionLabel)}</p><h3>${escapeHtml(pageCopy.visionCardTitle)}</h3><p>${escapeHtml(pageCopy.visionCardCopy)}</p></article>
            </div>
          </div>
        </section>

        <section class="foundation-services section-pad">
          <div class="container">
            ${renderSectionHeading(pageCopy.servicesEyebrow, pageCopy.servicesTitle, pageCopy.servicesCopy)}
            <div class="foundation-service-grid">
              ${pageCopy.services.map((service, index) => `
                <article class="foundation-service-card">
                  <div class="foundation-service-image">${image(serviceImages[index], service.alt)}</div>
                  <span class="service-number">0${index + 1}</span><span class="service-icon" aria-hidden="true">${serviceIcons[index]}</span>
                  <h3>${escapeHtml(service.title)}</h3><p>${escapeHtml(service.description)}</p>
                </article>`).join('')}
            </div>
            <div class="foundation-section-action">${internalLink('/services', escapeHtml(pageCopy.servicesAction), 'button button-outline')}</div>
          </div>
        </section>

        <section class="foundation-gallery section-pad">
          <div class="container">
            <div class="foundation-gallery-heading">
              ${renderSectionHeading(pageCopy.galleryEyebrow, pageCopy.galleryTitle, pageCopy.galleryCopy)}
              ${internalLink('/impact', `${escapeHtml(pageCopy.viewGallery)} <span aria-hidden="true">${escapeHtml(copy.common.arrow)}</span>`, 'text-link gallery-view-link')}
            </div>
            <div class="foundation-gallery-grid">
              ${impactImages.map((path, index) => `
                <figure class="foundation-gallery-item foundation-gallery-item-${index + 1}">
                  ${image(path, copy.pages.impact.gallery[index][1])}
                  <figcaption>${escapeHtml(copy.common.illustrative)}</figcaption>
                </figure>`).join('')}
            </div>
          </div>
        </section>

        <section class="foundation-contribution section-pad">
          <div class="container foundation-contribution-inner">
            <figure class="foundation-contribution-visual">${image(donationImage, copy.pages.impact.gallery[1][1])}<figcaption>${escapeHtml(copy.common.illustrative)}</figcaption></figure>
            <div class="foundation-contribution-copy"><p class="eyebrow">${escapeHtml(pageCopy.contributionEyebrow)}</p><h2>${escapeHtml(pageCopy.contributionTitle)}</h2><p>${escapeHtml(pageCopy.contributionCopy)}</p></div>
            ${internalLink('/donate', escapeHtml(copy.common.donationInfo), 'button button-primary')}
          </div>
        </section>

        <section class="foundation-contact-strip section-pad">
          <div class="container foundation-contact-inner">
            <div><p class="eyebrow">${escapeHtml(pageCopy.contactEyebrow)}</p><h2>${escapeHtml(pageCopy.contactTitle)}</h2><p>${escapeHtml(pageCopy.contactCopy)}</p></div>
            <div class="foundation-contact-placeholders">
              <p><strong>${escapeHtml(pageCopy.phone)}</strong><span>${escapeHtml(contact.phone || copy.common.toBeProvided)}</span></p>
              <p><strong>${escapeHtml(pageCopy.email)}</strong><span>${escapeHtml(contact.email || copy.common.toBeProvided)}</span></p>
              ${internalLink('/contact', `${escapeHtml(copy.common.contactInfo)} <span aria-hidden="true">${escapeHtml(copy.common.arrow)}</span>`, 'text-link')}
            </div>
          </div>
        </section>
      </div>`,
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'ShubhSadi – A Social Welfare Initiative',
      url: 'https://shubhsadi.com/',
      slogan: 'Rishtey Jo Dil Se Judey',
      description: pageCopy.seoDescription,
    },
  }
}

function renderAbout(copy, page) {
  return `
    <div class="foundation-info-body">
      <div class="about-feature-grid">
        <div><h2>${escapeHtml(page.introHeading)}</h2>${page.introParagraphs.map((text) => `<p>${escapeHtml(text)}</p>`).join('')}</div>
        <figure class="about-feature-image">${image(aboutImage, page.imageAlt)}<figcaption>${escapeHtml(copy.common.illustrative)}</figcaption></figure>
      </div>
      <aside class="info-note-card about-commitment-card"><p class="eyebrow">${escapeHtml(page.commitmentEyebrow)}</p><h3>${escapeHtml(page.commitmentTitle)}</h3><p>${escapeHtml(page.commitmentCopy)}</p></aside>
      <h2 class="subsection-title">${escapeHtml(page.valuesHeading)}</h2>
      <div class="value-card-grid">${page.values.map(([title, text]) => `<article class="value-card"><span aria-hidden="true">✦</span><h3>${escapeHtml(title)}</h3><p>${escapeHtml(text)}</p></article>`).join('')}</div>
      <p class="content-disclaimer about-disclaimer">${escapeHtml(page.disclaimer)}</p>
    </div>`
}

function renderServices(copy, page) {
  return `
    <div class="foundation-info-body">
      <p class="content-disclaimer">${escapeHtml(page.disclaimer)}</p>
      <div class="service-detail-grid">
        ${page.services.map((service, index) => `
          <article class="service-detail-card">
            <div class="service-detail-image">${image(serviceImages[index], service.alt)}<span>${escapeHtml(copy.common.illustrative)}</span></div>
            <div class="service-detail-copy"><span class="service-icon" aria-hidden="true">${serviceIcons[index]}</span><h2>${escapeHtml(service.title)}</h2><p>${escapeHtml(service.description)}</p></div>
          </article>`).join('')}
      </div>
      <section class="how-support-card"><p class="eyebrow">${escapeHtml(page.supportEyebrow)}</p><h2>${escapeHtml(page.supportTitle)}</h2><p>${escapeHtml(page.supportCopy)}</p>${internalLink('/donate', escapeHtml(page.supportAction), 'button button-primary')}</section>
    </div>`
}

function renderImpact(copy, page) {
  return `
    <div class="foundation-info-body">
      <div class="content-disclaimer" role="note">${escapeHtml(page.disclaimer)}</div>
      <div class="impact-gallery-grid">
        ${page.gallery.map(([caption, alt], index) => `
          <figure class="impact-gallery-item">${image(impactImages[index], alt)}<figcaption>${escapeHtml(caption)}<span>${escapeHtml(copy.common.illustrative)}</span></figcaption></figure>`).join('')}
      </div>
      <section class="future-stories-card"><span class="future-stories-mark" aria-hidden="true">✦</span><div><p class="eyebrow">${escapeHtml(page.futureEyebrow)}</p><h2>${escapeHtml(page.futureTitle)}</h2><p>${escapeHtml(page.futureCopy)}</p></div></section>
    </div>`
}

function renderPolicy(page) {
  return `<div class="foundation-info-body policy-copy">${page.sections.map((section) => `<section><h2>${escapeHtml(section.title)}</h2><ul>${section.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul></section>`).join('')}</div>`
}

function renderSimplePage(copy, path) {
  const pageKey = path.slice(1)
  const page = copy.pages[pageKey]
  const body = pageKey === 'about'
    ? renderAbout(copy, page)
    : pageKey === 'services'
      ? renderServices(copy, page)
      : pageKey === 'impact'
        ? renderImpact(copy, page)
        : renderPolicy(page)

  return {
    title: `${page.eyebrow} | ${copy.common.brand}`,
    description: page.description,
    content: `<section class="foundation-info-page foundation-info-page-${pageKey}"><div class="container">${renderPageHeader(copy, page, path)}${body}<div class="foundation-page-actions">${internalLink('/', escapeHtml(copy.common.backHome), 'button button-outline')}${internalLink('/donate', escapeHtml(copy.common.supportMission), 'button button-primary')}</div></div></section>`,
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: copy.nav.home, item: 'https://shubhsadi.com/' },
        { '@type': 'ListItem', position: 2, name: page.eyebrow, item: `https://shubhsadi.com${path}` },
      ],
    },
  }
}

function renderDonation(copy) {
  const page = copy.donate
  const payment = FOUNDATION_CONFIG.donation
  return {
    title: page.seoTitle,
    description: page.seoDescription,
    content: `
      <section class="foundation-info-page donation-page"><div class="container">
        ${renderPageHeader(copy, { eyebrow: page.eyebrow, title: page.title, lead: page.lead }, '/donate')}
        <section class="donation-purpose-grid">
          <article class="donation-purpose-card"><p class="eyebrow">${escapeHtml(page.purposeEyebrow)}</p><h2>${escapeHtml(page.purposeTitle)}</h2><p>${escapeHtml(page.purposeCopy)}</p></article>
          <article class="donation-uses-card"><p class="eyebrow">${escapeHtml(page.usesEyebrow)}</p><h2>${escapeHtml(page.usesTitle)}</h2><p>${escapeHtml(page.usesDisclaimer)}</p></article>
        </section>
        <section class="donation-use-section" aria-label="${escapeHtml(page.usesEyebrow)}"><div class="donation-use-grid">
          ${page.useCards.map(([title, description, alt], index) => `<article class="donation-use-card"><div class="donation-use-image">${image(serviceImages[index], alt)}</div><div class="donation-use-copy"><h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p></div></article>`).join('')}
        </div></section>
        <figure class="donation-story-image">${image(donationImage, copy.pages.impact.gallery[1][1])}<figcaption>${escapeHtml(copy.common.illustrative)}</figcaption></figure>
        <div class="donation-verification-note" role="note"><strong>${escapeHtml(page.verifyTitle)}</strong><span>${escapeHtml(page.verifyCopy)}</span></div>
        <section class="donation-payment-grid" id="payment-section" aria-label="${escapeHtml(page.bankTitle)}">
          <article class="donation-payment-card qr-payment-card">
            <div class="donation-card-heading"><p class="eyebrow">${escapeHtml(page.qrEyebrow)}</p><h2>${escapeHtml(page.qrTitle)}</h2><p>${escapeHtml(page.qrCopy)}</p></div>
            <figure class="donation-qr-frame"><img class="donation-qr-image" src="${escapeHtml(publicAsset(payment.qrImagePath))}" alt="${escapeHtml(page.qrAlt)}" width="584" height="584" loading="eager" decoding="async"><figcaption>${escapeHtml(page.qrCaption)}</figcaption></figure>
            <p class="donation-payment-disclaimer">${escapeHtml(page.qrDisclaimer)}</p>
          </article>
          <article class="donation-payment-card bank-payment-card">
            <div class="donation-card-heading"><p class="eyebrow">${escapeHtml(page.bankEyebrow)}</p><h2>${escapeHtml(page.bankTitle)}</h2><p>${escapeHtml(page.bankCopy)}</p></div>
            <dl class="payment-details-list">${page.bankFields.map(([label, key]) => `<div class="payment-detail-row"><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(payment.paymentDetails[key] || page.pending)}</dd></div>`).join('')}</dl>
            <p class="donation-payment-disclaimer">${escapeHtml(page.bankDisclaimer)}</p>
          </article>
        </section>
        <section class="donation-trust-section" id="transparency">
          <div class="donation-trust-heading"><p class="eyebrow">${escapeHtml(page.trustEyebrow)}</p><h2>${escapeHtml(page.trustTitle)}</h2><p>${escapeHtml(page.trustCopy)}</p></div>
          <div class="transparency-points">${page.trustPoints.map(([title, text], index) => `<article><span aria-hidden="true">0${index + 1}</span><h3>${escapeHtml(title)}</h3><p>${escapeHtml(text)}</p></article>`).join('')}</div>
        </section>
        <section class="donation-faq-section" id="faq"><header class="donation-faq-heading"><p class="eyebrow">${escapeHtml(page.faqEyebrow)}</p><h2>${escapeHtml(page.faqTitle)}</h2></header><div class="donation-faq-list">
          ${page.faqs.map(([question, answer], index) => `<article class="donation-faq-item"><h3><button type="button" class="donation-faq-question" data-faq-toggle aria-expanded="false" aria-controls="donation-faq-answer-${index}"><span>${escapeHtml(question)}</span><span aria-hidden="true">+</span></button></h3><p class="donation-faq-answer" id="donation-faq-answer-${index}" hidden>${escapeHtml(answer)}</p></article>`).join('')}
        </div></section>
        <section class="donation-contact-cta"><div><p class="eyebrow">${escapeHtml(page.contactEyebrow)}</p><h2>${escapeHtml(page.contactTitle)}</h2><p>${escapeHtml(page.contactCopy)}</p></div>${internalLink('/contact', escapeHtml(copy.common.contactInfo), 'button button-outline')}</section>
      </div></section>`,
  }
}

function contactHref(key, value) {
  if (!value) return ''
  if (key === 'phone') return `tel:${value.replace(/[^\d+]/g, '')}`
  if (key === 'email') return `mailto:${value}`
  if (key === 'whatsapp' && /^https:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(value)) return value
  return ''
}

function renderContact(copy) {
  const page = copy.contact
  const { contact } = FOUNDATION_CONFIG
  const icons = { phone: '☎', email: '✉', address: '⌂', whatsapp: '◉' }
  return {
    title: `${page.title} | ${copy.common.brand}`,
    description: page.seoDescription,
    content: `
      <section class="foundation-info-page contact-page"><div class="container">
        ${renderPageHeader(copy, { eyebrow: page.eyebrow, title: page.title, lead: page.lead }, '/contact')}
        <div class="contact-information-layout">
          <div class="contact-information-card">${page.items.map(([label, key, description]) => {
            const value = contact[key]
            const href = contactHref(key, value)
            const displayed = value || copy.common.toBeProvided
            return `<article class="contact-information-item"><span class="contact-information-icon" aria-hidden="true">${icons[key]}</span><div><h2>${escapeHtml(label)}</h2><p>${href ? `<a href="${escapeHtml(href)}"${key === 'whatsapp' ? ' target="_blank" rel="noreferrer"' : ''}>${escapeHtml(value)}</a>` : escapeHtml(displayed)}</p><small>${escapeHtml(description)}</small></div></article>`
          }).join('')}</div>
          <aside class="contact-next-steps"><p class="eyebrow">${escapeHtml(page.noteEyebrow)}</p><h2>${escapeHtml(page.noteTitle)}</h2><p>${escapeHtml(page.noteCopy)}</p><p>${escapeHtml(page.privacyCopy)}</p>${internalLink('/donate', escapeHtml(copy.common.donationInfo), 'button button-primary')}</aside>
        </div>
        <div class="contact-social-note" aria-label="${escapeHtml(page.socialTitle)}"><strong>${escapeHtml(page.socialTitle)}</strong><div class="contact-social-links">${page.social.map(([label, key]) => contact.social[key] ? `<a href="${escapeHtml(contact.social[key])}" target="_blank" rel="noreferrer">${escapeHtml(label)}</a>` : `<span>${escapeHtml(label)}: ${escapeHtml(copy.common.toBeProvided)}</span>`).join('')}</div></div>
        <section class="contact-enquiries"><p class="eyebrow">${escapeHtml(page.enquiriesHeading)}</p><div class="contact-enquiry-grid">${page.enquiryTypes.map(([title, description]) => `<article class="contact-enquiry-card"><h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p></article>`).join('')}</div><p class="contact-no-form">${escapeHtml(page.noForm)}</p></section>
      </div></section>`,
  }
}

function renderNotFound(copy) {
  const page = copy.notFound
  return {
    title: `404 | ${copy.common.brand}`,
    description: page.copy,
    noindex: true,
    content: `<section class="simple-page not-found-page"><div class="container narrow"><div class="not-found-card"><span class="not-found-badge" aria-hidden="true">404</span><p class="eyebrow">${escapeHtml(page.eyebrow)}</p><h1>${escapeHtml(page.title)}</h1><p class="hero-lede">${escapeHtml(page.copy)}</p><div class="button-row center-actions">${internalLink('/', escapeHtml(page.returnHome), 'button button-primary')}${internalLink('/services', escapeHtml(page.exploreServices), 'button button-outline')}${internalLink('/donate', `${escapeHtml(copy.common.supportMission)} ${escapeHtml(copy.common.arrow)}`, 'text-link')}</div></div></div></section>`,
  }
}

function updateSeo(page, path) {
  const canonical = document.querySelector('link[rel="canonical"]')
  const description = document.querySelector('meta[name="description"]')
  const robots = document.querySelector('meta[name="robots"]')
  const currentCanonical = `https://shubhsadi.com${path === '/' ? '/' : path}`
  document.title = page.title
  if (description) description.content = page.description
  if (canonical) canonical.href = currentCanonical
  if (robots) robots.content = page.noindex ? 'noindex, nofollow' : 'index, follow'

  const ogTitle = document.querySelector('meta[property="og:title"]')
  const ogDescription = document.querySelector('meta[property="og:description"]')
  const ogUrl = document.querySelector('meta[property="og:url"]')
  if (ogTitle) ogTitle.content = page.title
  if (ogDescription) ogDescription.content = page.description
  if (ogUrl) ogUrl.content = currentCanonical

  let structuredData = document.querySelector('#structured-data')
  if (page.structuredData) {
    if (!structuredData) {
      structuredData = document.createElement('script')
      structuredData.id = 'structured-data'
      structuredData.type = 'application/ld+json'
      document.head.append(structuredData)
    }
    structuredData.textContent = JSON.stringify(page.structuredData)
  } else if (structuredData) {
    structuredData.remove()
  }
}

function render() {
  const copy = messages()
  const path = currentPath()
  let page
  if (path === '/') page = renderHome(copy)
  else if (path === '/donate') page = renderDonation(copy)
  else if (path === '/contact') page = renderContact(copy)
  else if (path === '/not-found') page = renderNotFound(copy)
  else page = renderSimplePage(copy, path)

  document.documentElement.lang = language
  updateSeo(page, path === '/not-found' ? window.location.pathname : path)
  app.innerHTML = `
    <div class="site-shell">
      ${renderHeader(copy)}
      <div class="global-floating-donate-wrapper">
        <a data-route class="global-floating-donate-btn" href="${escapeHtml(routeHref('/donate'))}" aria-label="${escapeHtml(copy.floatingDonate)}"><span class="floating-donate-icon" aria-hidden="true">✦</span><span class="floating-donate-label-desktop">${escapeHtml(copy.common.donateNow || copy.nav.donate)}</span><span class="floating-donate-label-mobile">${escapeHtml(copy.nav.donate)}</span></a>
      </div>
      <main id="main-content" class="site-main">${page.content}</main>
      ${renderFooter(copy)}
      <button class="back-to-top-btn" type="button" data-back-to-top aria-label="${escapeHtml(copy.backToTop)}" title="${escapeHtml(copy.backToTop)}">↑</button>
    </div>`
  document.body.classList.toggle('menu-is-open', menuOpen)
}

function setMenuOpen(isOpen) {
  menuOpen = isOpen
  const nav = document.querySelector('#primary-navigation')
  const toggle = document.querySelector('[data-menu-toggle]')
  const overlay = document.querySelector('[data-menu-overlay]')
  const copy = messages()
  if (!nav || !toggle || !overlay) return
  nav.classList.toggle('is-open', menuOpen)
  toggle.classList.toggle('is-open', menuOpen)
  toggle.setAttribute('aria-expanded', String(menuOpen))
  toggle.setAttribute('aria-label', menuOpen ? copy.common.closeNavigation : copy.common.openNavigation)
  overlay.hidden = !menuOpen
  document.body.classList.toggle('menu-is-open', menuOpen)
}

function setLanguage(nextLanguage) {
  if (nextLanguage !== 'en' && nextLanguage !== 'hi') return
  language = nextLanguage
  try {
    window.localStorage.setItem(languageStorageKey, language)
  } catch (error) {
    console.error('Unable to save the language preference.', error)
  }
  menuOpen = false
  render()
}

app.addEventListener('click', (event) => {
  const languageButton = event.target.closest('[data-language]')
  if (languageButton) {
    setLanguage(languageButton.dataset.language)
    return
  }

  if (event.target.closest('[data-menu-toggle]')) {
    setMenuOpen(!menuOpen)
    return
  }

  if (event.target.closest('[data-menu-overlay]')) {
    setMenuOpen(false)
    return
  }

  const faqButton = event.target.closest('[data-faq-toggle]')
  if (faqButton) {
    const expanded = faqButton.getAttribute('aria-expanded') === 'true'
    faqButton.setAttribute('aria-expanded', String(!expanded))
    faqButton.querySelector('span:last-child').textContent = expanded ? '+' : '−'
    document.getElementById(faqButton.getAttribute('aria-controls')).hidden = expanded
    return
  }

  if (event.target.closest('[data-back-to-top]')) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  const routeLink = event.target.closest('a[data-route]')
  if (!routeLink || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const target = new URL(routeLink.href, window.location.origin)
  if (target.origin !== window.location.origin) return
  event.preventDefault()
  if (target.pathname !== window.location.pathname) {
    history.pushState(null, '', target.pathname)
    menuOpen = false
    render()
    window.scrollTo(0, 0)
  } else if (menuOpen) {
    setMenuOpen(false)
  }
})

window.addEventListener('popstate', () => {
  menuOpen = false
  render()
  window.scrollTo(0, 0)
})

window.addEventListener('scroll', () => {
  document.querySelector('.site-header')?.classList.toggle('is-scrolled', window.scrollY > 8)
  document.querySelector('[data-back-to-top]')?.classList.toggle('visible', window.scrollY > 420)
}, { passive: true })

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuOpen) setMenuOpen(false)
})

render()
