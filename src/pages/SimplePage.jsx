import { useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import SEOHead from '../components/common/SEOHead'
import PageHeader from '../components/layout/PageHeader'

const pageDetails = {
  '/about': {
    title: 'About Us – ShubhSadi | Rishtey Jo Dil Se Judey',
    description: 'Learn about ShubhSadi, a premium Indian matrimonial platform grounded in traditional cultural values, family trust, and dignified matchmaking.',
    eyebrow: 'Our Vision & Purpose',
    lead: 'A modern matrimonial experience rooted in timeless Indian traditions, cultural understanding, and mutual respect.',
    content: (
      <>
        <div className="simple-page-media" style={{ marginBlock: '20px 28px', borderRadius: 'var(--radius)', overflow: 'hidden', border: '1px solid var(--color-champagne)' }}>
          <img
            src="/images/families/family-celebration.jpg"
            alt="Traditional Indian family celebrating an auspicious wedding gathering"
            style={{ width: '100%', height: '320px', objectFit: 'cover', display: 'block' }}
          />
        </div>
        <p>
          At ShubhSadi, we believe that marriage is not merely the union of two individuals, but a sacred bond connecting two families, their values, and their shared futures. Our platform provides a warm, respectful environment where brides, grooms, parents, and siblings can find authentic life partners.
        </p>
        <p>
          Inspired by auspicious Indian wedding aesthetics and the joyful warmth of haldi ceremonies, ShubhSadi brings intentionality, elegance, and modern digital privacy to the sacred journey of matrimony.
        </p>
        <div className="value-list" style={{ marginTop: '30px' }}>
          <div>
            <b>✦</b>
            <span>
              <strong>Cultural Inclusivity</strong>
              <small>Embracing diverse Indian traditions, religions, and mother tongues with equal dignity.</small>
            </span>
          </div>
          <div>
            <b>◌</b>
            <span>
              <strong>Dignified Privacy</strong>
              <small>Empowering members to control photograph visibility and personal contact details.</small>
            </span>
          </div>
        </div>
        <div className="foundation-callout-card" style={{ marginTop: '32px', padding: '20px 24px', background: 'var(--color-haldi-soft)', border: '1.5px solid var(--color-champagne)', borderRadius: 'var(--radius)' }}>
          <strong style={{ display: 'block', fontSize: '17px', color: 'var(--color-primary-dark)', marginBottom: '6px' }}>
            🌸 Social Mission: Supporting Daughters' Marriages
          </strong>
          <p style={{ margin: '0 0 14px', fontSize: '14.5px', color: 'var(--color-text-secondary)' }}>
            Beyond matrimonial matchmaking, ShubhSadi collaborates with Yuva Prerna Foundation to help financially disadvantaged families fulfill their daughters' marriage expenses with dignity and community care.
          </p>
          <Link to="/donate" className="button button-primary" style={{ backgroundColor: 'var(--color-haldi)', color: 'var(--color-primary-dark)', fontWeight: '700' }}>
            💛 Support This Initiative →
          </Link>
        </div>
      </>
    ),
  },
  '/how-it-works': {
    title: 'How It Works – Step-by-Step Matrimonial Journey | ShubhSadi',
    description: 'Understand how ShubhSadi facilitates authentic connections: from biodata creation and verified discovery to mutual interest and family meetings.',
    eyebrow: 'Your Journey Ahead',
    lead: 'A clear, comfortable, and respectful path from initial introduction to a joyous wedding celebration.',
    content: (
      <>
        <div className="steps-grid" style={{ marginBlock: '25px' }}>
          <article className="step-card">
            <span>01</span>
            <h3>Create Your Biodata</h3>
            <p>Share your authentic education, career accomplishments, lifestyle, and family background.</p>
          </article>
          <article className="step-card">
            <span>02</span>
            <h3>Explore Matches</h3>
            <p>Filter candidates by community, location, age, and transparent compatibility factors.</p>
          </article>
          <article className="step-card">
            <span>03</span>
            <h3>Express Interest</h3>
            <p>Send respectful expressions of interest and unlock private communication upon mutual consent.</p>
          </article>
          <article className="step-card">
            <span>04</span>
            <h3>Connect Families</h3>
            <p>Proceed with comfortable conversations and take the next step towards a beautiful wedding.</p>
          </article>
        </div>
      </>
    ),
  },
  '/community': {
    title: 'Community & Cultural Matchmaking | ShubhSadi',
    description: 'Explore matrimonial connections across Hindu, Muslim, Sikh, Christian, Jain, Buddhist and regional Indian communities with care and mutual respect.',
    eyebrow: 'Cultural Diversity',
    lead: 'Celebrating the rich cultural tapestry of India through inclusive and dedicated partner search.',
    content: (
      <>
        <div className="simple-page-media" style={{ marginBlock: '20px 28px', borderRadius: 'var(--radius)', overflow: 'hidden', border: '1px solid var(--color-champagne)' }}>
          <img
            src="/images/wedding/wedding-sangeet.jpg"
            alt="Joyous Indian wedding sangeet and community festivities"
            style={{ width: '100%', height: '300px', objectFit: 'cover', display: 'block' }}
          />
        </div>
        <p>
          ShubhSadi honours the cultural traditions, languages, and rituals that make each Indian community unique. Whether you are looking within your mother tongue or exploring diverse backgrounds, our platform offers a welcoming, prejudice-free experience.
        </p>
        <p>
          Browse by religion, mother tongue, gotra, or regional background. We encourage members to interact with honesty, family dignity, and mutual respect.
        </p>
        <div className="button-row" style={{ marginTop: '28px', justifyContent: 'flex-start' }}>
          <Link className="button button-primary" to="/matches">
            Browse All Communities
          </Link>
          <Link className="button button-outline" to="/register">
            Register Free
          </Link>
        </div>
      </>
    ),
  },
  '/foundation': {
    title: 'Our Foundation Initiative – Social Welfare & Support | ShubhSadi',
    description: 'Learn about the planned ShubhSadi Foundation initiative envisioned to assist financially disadvantaged families with marriage-related expenses with dignity and transparency.',
    eyebrow: 'Social Welfare & Mission',
    lead: 'Envisioning meaningful social support to ensure that financial hardship never stands in the way of a dignified marriage.',
    content: (
      <>
        <div className="simple-page-media" style={{ marginBlock: '20px 28px', borderRadius: 'var(--radius)', overflow: 'hidden', border: '1px solid var(--color-champagne)' }}>
          <img
            src="/images/foundation/foundation-community.jpg"
            alt="Community welfare initiative supporting families in need"
            style={{ width: '100%', height: '320px', objectFit: 'cover', display: 'block' }}
          />
        </div>
        <p>
          As part of our commitment to social responsibility, ShubhSadi partners with Yuva Prerna Foundation to assist financially disadvantaged families with daughters' marriage expenses.
        </p>
        <div className="foundation-callout-card" style={{ marginBlock: '24px', padding: '24px', background: 'var(--color-haldi-soft)', border: '1.5px solid var(--color-champagne)', borderRadius: 'var(--radius)' }}>
          <h3 style={{ margin: '0 0 8px', color: 'var(--color-primary-dark)', fontSize: '20px' }}>
            💛 Support Our Mission: Official Donation &amp; UPI QR
          </h3>
          <p style={{ margin: '0 0 16px', fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
            You can make an auspicious voluntary contribution via our framed UPI QR code or direct bank transfer to <strong>Yuva Prerna Foundation</strong> (Union Bank of India). Every contribution directly assists deserving families.
          </p>
          <div className="button-row" style={{ marginTop: '14px', flexWrap: 'wrap', gap: '12px' }}>
            <Link to="/donate" className="button button-primary" style={{ backgroundColor: 'var(--color-haldi)', color: 'var(--color-primary-dark)', fontWeight: '700' }}>
              💛 Donate via UPI QR Code →
            </Link>
            <Link to="/donate#payment-section" className="button button-outline">
              View Official Bank Details
            </Link>
          </div>
        </div>
        <div className="prototype-notice">
          <strong>Transparency &amp; Responsible Contribution Pledge</strong>
          <p>
            Donations are 100% voluntary. All contributions are directed to the official account of Yuva Prerna Foundation. Please verify the recipient name in your UPI application before transferring. Contributors requiring tax exemption or formal receipts should contact the foundation directly.
          </p>
        </div>
      </>
    ),
  },
}

export default function SimplePage({ title, description }) {
  const location = useLocation()
  const custom = pageDetails[location.pathname]

  const canonicalUrl = `https://shubhsadi.com${location.pathname}`
  const pageTitle = custom ? custom.title : `${title} | ShubhSadi`
  const pageDesc = custom ? custom.description : description

  const structuredData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://shubhsadi.com/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: title,
          item: canonicalUrl,
        },
      ],
    }),
    [title, canonicalUrl]
  )
  const { t } = useTranslation()

  return (
    <section className="simple-page">
      <SEOHead
        title={pageTitle}
        description={pageDesc}
        canonical={canonicalUrl}
        structuredData={structuredData}
      />
      <div className="container">
        <PageHeader
          breadcrumbs={[
            { label: t('common.home', 'Home'), to: '/' },
            { label: title },
          ]}
          eyebrow={custom?.eyebrow || `${t('common.brandName', 'ShubhSadi')} Information`}
          title={title}
          subtitle={custom?.lead || description}
        />

        {custom?.content ? (
          <div className="simple-page-body" style={{ marginTop: '24px', lineHeight: '1.75' }}>
            {custom.content}
            <div className="button-row" style={{ marginTop: '36px', paddingTop: '24px', borderTop: '1px solid var(--color-border)' }}>
              <Link to="/" className="button button-light">
                {t('common.returnHome', '← Back to Home')}
              </Link>
              <Link to="/matches" className="button button-outline">
                {t('common.findMatches', 'Find Matches')}
              </Link>
              <Link to="/contact" className="button button-primary">
                {t('common.contactUs', 'Contact Helpline')} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="notice">
            <strong>Platform Information</strong>
            <span>
              This section is presented as an illustrative preview for the ShubhSadi static release.
            </span>
          </div>
        )}
      </div>
    </section>
  )
}
