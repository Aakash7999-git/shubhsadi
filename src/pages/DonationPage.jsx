import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import SEOHead from '../components/common/SEOHead'
import ImageWithFallback from '../components/common/ImageWithFallback'
import DonationQRCard from '../components/donation/DonationQRCard'
import BankDetailsCard from '../components/donation/BankDetailsCard'
import AmountSelector from '../components/donation/AmountSelector'
import TrustSection from '../components/donation/TrustSection'
import DonationFAQ from '../components/donation/DonationFAQ'
import { DONATION_CONFIG } from '../data/donationConfig'
import { PageBreadcrumbs } from '../components/layout/PageHeader'

export default function DonationPage() {
  const { t } = useTranslation()
  const [selectedAmount, setSelectedAmount] = useState(null)

  const scrollToPayment = (e) => {
    e.preventDefault()
    const target = document.getElementById('payment-section')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToMission = (e) => {
    e.preventDefault()
    const target = document.getElementById('transparency')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="donation-page">
      <SEOHead
        title="Support Daughters' Marriages – ShubhSadi Foundation & Voluntary Contribution"
        description="Contribute to support financially disadvantaged families with daughters' marriage expenses. Official UPI QR code and bank transfer details for Yuva Prerna Foundation."
        canonical="https://shubhsadi.com/donate"
      />

      <div className="container">
        <PageBreadcrumbs
          items={[
            { label: t('common.home', 'Home'), to: '/' },
            { label: t('donation.breadcrumb', 'Social Mission & Contributions') },
          ]}
        />

        {/* 1. Hero Section */}
        <header className="donation-hero">
          <div className="donation-hero-content">
            <span className="hero-initiative-tag">
              🌸 {t('donation.heroTag', 'Social Mission · Yuva Prerna Foundation')}
            </span>
            <h1 className="donation-hero-title">
              {t('donation.heroTitle', 'A Small Contribution Can Bring a Big Change.')}
            </h1>
            <p className="donation-hero-lede">
              {t(
                'donation.heroLede',
                'Supporting a daughter\'s marriage should not become an unbearable financial burden for her family. Your contribution can help us support families who need assistance during one of the most important moments of their lives.'
              )}
            </p>

            <div className="donation-hero-actions">
              <a href="#payment-section" className="button button-primary donate-hero-cta" onClick={scrollToPayment}>
                💛 {t('donation.donateNow', 'Donate Now')}
              </a>
              <a href="#transparency" className="button button-outline" onClick={scrollToMission}>
                {t('donation.learnMission', 'Learn About Our Mission')} →
              </a>
            </div>

            <div className="donation-trust-pills">
              <span>✓ {t('donation.pillVoluntary', '100% Voluntary')}</span>
              <span>✓ {t('donation.pillDirect', 'Direct Bank Transfer')}</span>
              <span>✓ {t('donation.pillTransparent', 'Transparent Giving')}</span>
            </div>
          </div>
        </header>

        {/* 2. Mission Narrative Card */}
        <section className="mission-narrative-card">
          <div className="narrative-media">
            <ImageWithFallback
              src="/images/wedding/wedding-baraat.jpg"
              alt="Traditional Indian wedding celebration and joyful community gathering"
              className="narrative-img"
              loading="eager"
            />
          </div>
          <div className="narrative-text">
            <p className="eyebrow" style={{ color: 'var(--color-primary-dark)' }}>
              {t('donation.narrativeEyebrow', 'Why Your Blessing Matters')}
            </p>
            <h2>{t('donation.narrativeTitle', 'Standing by Families with Sacred Respect')}</h2>
            <p>
              {t(
                'donation.narrativeP1',
                'In our cultural ethos, every marriage is a sanctified milestone. Yet countless humble parents endure sleepless nights worrying over modest wedding essentials, ceremonial needs, and hospitable arrangements for their daughters.'
              )}
            </p>
            <p>
              {t(
                'donation.narrativeP2',
                'Through our collaborative initiative with Yuva Prerna Foundation, we invite thoughtful citizens, well-settled families, and philanthropists to share their blessings. No contribution is too small when given with pure intent.'
              )}
            </p>
            <blockquote className="narrative-quote">
              “{t('donation.narrativeQuote', 'When we bless a bride and assist her parents, we uphold the sacred dignity of an entire generation.')}”
            </blockquote>
          </div>
        </section>

        {/* 3. Who the Initiative Aims to Support (Support Focus Pillars) */}
        <section className="mission-who-support">
          <div className="section-head" style={{ marginBottom: '16px' }}>
            <p className="eyebrow" style={{ color: 'var(--color-primary-dark)' }}>
              {t('donation.focusEyebrow', 'Our Guiding Purpose')}
            </p>
            <h2 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--color-primary-dark)', fontSize: 'clamp(22px, 3.2vw, 30px)' }}>
              {t('donation.focusTitle', 'Who This Social Initiative Supports')}
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', maxWidth: '750px', fontSize: '15px' }}>
              {t(
                'donation.focusSubtitle',
                'Assistance is extended to deserving, financially weak families across Indian communities with genuine respect, transparent allocation, and zero public exposure.'
              )}
            </p>
          </div>

          <div className="mission-pillars-grid">
            <article className="mission-pillar-card">
              <div className="pillar-media">
                <ImageWithFallback
                  src="/images/wedding/wedding-mandap.jpg"
                  alt="Auspicious floral Indian wedding mandap"
                  loading="lazy"
                />
              </div>
              <div className="pillar-body">
                <h3>{t('donation.focus1Title', 'Ceremony & Ritual Essentials')}</h3>
                <p>
                  {t(
                    'donation.focus1Desc',
                    'Helping families afford auspicious mandap arrangements, wedding attire, sacred vermilion rituals, and modest hospitality essentials.'
                  )}
                </p>
              </div>
            </article>

            <article className="mission-pillar-card">
              <div className="pillar-media">
                <ImageWithFallback
                  src="/images/families/parents-blessing.jpg"
                  alt="Loving parents blessing bride and groom at wedding"
                  loading="lazy"
                />
              </div>
              <div className="pillar-body">
                <h3>{t('donation.focus2Title', 'Family Dignity & Relief')}</h3>
                <p>
                  {t(
                    'donation.focus2Desc',
                    'Relieving hard-working parents from predatory loans and high-interest debt, preserving their honor and social dignity in the community.'
                  )}
                </p>
              </div>
            </article>

            <article className="mission-pillar-card">
              <div className="pillar-media">
                <ImageWithFallback
                  src="/images/foundation/foundation-community.jpg"
                  alt="Social welfare community support gathering"
                  loading="lazy"
                />
              </div>
              <div className="pillar-body">
                <h3>{t('donation.focus3Title', 'Grassroots Social Welfare')}</h3>
                <p>
                  {t(
                    'donation.focus3Desc',
                    'Direct collaboration with Yuva Prerna Foundation ensures that community blessings reach verified local families without middlemen.'
                  )}
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* 4. Suggested Contribution Amount Cards */}
        <section id="payment-section" className="donation-payment-area">
          <AmountSelector
            selectedAmount={selectedAmount}
            onSelectAmount={setSelectedAmount}
          />

          {/* 5. Two-Column Payment Section: QR Frame + Bank Details */}
          <div className="donation-two-column-grid">
            <div className="column-qr">
              <DonationQRCard selectedAmount={selectedAmount} />
            </div>

            <div className="column-bank">
              <BankDetailsCard />
            </div>
          </div>
        </section>

        {/* 6. Direct Contact & Enquiry Information */}
        <section className="donation-enquiry-banner" style={{ marginBlock: '36px 40px' }}>
          <div className="enquiry-card" style={{ background: '#FFFDF8', border: '1.5px solid var(--color-champagne)', borderRadius: '14px', padding: '24px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ maxWidth: '680px' }}>
              <span style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 700, color: 'var(--color-primary-dark)' }}>
                ✦ {t('donation.enquiryEyebrow', 'Contributor Support & Assistance')}
              </span>
              <h3 style={{ margin: '6px 0 8px', color: 'var(--color-primary-dark)', fontSize: '20px' }}>
                {t('donation.enquiryTitle', 'Need Assistance with Your Contribution?')}
              </h3>
              <p style={{ margin: 0, color: 'var(--color-text-secondary)', fontSize: '14px', lineHeight: 1.6 }}>
                {t(
                  'donation.enquiryDesc',
                  'If you need formal donation receipts from Yuva Prerna Foundation, wish to discuss larger welfare contributions, or have banking questions, our team is at your service.'
                )}
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/contact" className="button button-outline">
                ✉ {t('common.contactUs', 'Send Enquiry')}
              </Link>
              <a href="tel:+919876543210" className="button button-primary" style={{ backgroundColor: 'var(--color-primary)', color: '#FFF' }}>
                📞 +91 98765 43210
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* 7. Trust, Transparency & Responsible Contribution Section */}
      <TrustSection />

      {/* 8. Frequently Asked Questions */}
      <DonationFAQ />

      {/* 9. Final Call to Action */}
      <div className="container" style={{ marginBlock: '40px 60px' }}>
        <section className="donation-final-cta">
          <div className="final-cta-content">
            <p className="eyebrow" style={{ color: 'var(--color-champagne)' }}>
              {t('donation.finalCtaEyebrow', 'Join Hands for a Noble Cause')}
            </p>
            <h2>{t('donation.finalCtaTitle', 'Every Blessing Lightens a Family\'s Heart')}</h2>
            <p>
              {t(
                'donation.finalCtaDesc',
                'Whether you contribute ₹101, ₹1,001, or simply share this initiative with your community, your kindness brings hope and dignity to deserving brides.'
              )}
            </p>
            <div className="button-row center-actions" style={{ marginTop: '20px' }}>
              <a href="#payment-section" className="button button-primary" onClick={scrollToPayment} style={{ backgroundColor: 'var(--color-haldi)', color: 'var(--color-primary-dark)', fontWeight: '700' }}>
                💛 {t('donation.contributeNow', 'Contribute via QR / Bank')}
              </a>
              <Link to="/contact" className="button button-light">
                {t('common.contactUs', 'Contact Helpline')}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
