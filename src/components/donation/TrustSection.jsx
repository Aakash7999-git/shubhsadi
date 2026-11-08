import { useTranslation } from 'react-i18next'

export default function TrustSection() {
  const { t } = useTranslation()

  return (
    <section className="donation-trust-section" id="transparency">
      <div className="container">
        <div className="trust-card">
          <header className="trust-header">
            <span className="trust-badge" aria-hidden="true">🛡️</span>
            <p className="eyebrow" style={{ color: 'var(--color-primary-dark)', margin: 0 }}>
              {t('donation.transparencyEyebrow', 'Ethical & Responsible Giving')}
            </p>
            <h2 style={{ margin: '6px 0 10px', fontSize: '26px' }}>
              {t('donation.trustTitle', 'Your Trust Matters to Us')}
            </h2>
            <p className="trust-lede">
              {t(
                'donation.trustLede',
                'ShubhSadi was founded on deep Indian values of family respect, mutual affection, and community support. In many underprivileged homes, the joyous occasion of a daughter\'s wedding is shadowed by severe financial strain. We believe that when families stand together, no daughter\'s wedding should become a burden.'
              )}
            </p>
          </header>

          <div className="trust-grid">
            <article className="trust-pillar">
              <span className="pillar-icon" aria-hidden="true">⚖</span>
              <h3>{t('donation.pillar1Title', '100% Voluntary Giving')}</h3>
              <p>
                {t(
                  'donation.pillar1Desc',
                  'Every contribution is completely voluntary. ShubhSadi is first and foremost an authentic matrimonial discovery platform. No user is ever pressured, gated, or manipulated into donating.'
                )}
              </p>
            </article>

            <article className="trust-pillar">
              <span className="pillar-icon" aria-hidden="true">🏛</span>
              <h3>{t('donation.pillar2Title', 'Direct Official Account')}</h3>
              <p>
                {t(
                  'donation.pillar2Desc',
                  'Funds are remitted directly to Yuva Prerna Foundation at Union Bank of India. There are no middlemen, personal wallets, or concealed processing fees.'
                )}
              </p>
            </article>

            <article className="trust-pillar">
              <span className="pillar-icon" aria-hidden="true">🌸</span>
              <h3>{t('donation.pillar3Title', 'Dignity for Every Bride')}</h3>
              <p>
                {t(
                  'donation.pillar3Desc',
                  'Our assistance is guided by the sacred cultural principle of Kanyadan with utmost respect. We never parade beneficiaries, show humiliating photos, or invent fake emotional counters.'
                )}
              </p>
            </article>

            <article className="trust-pillar">
              <span className="pillar-icon" aria-hidden="true">📜</span>
              <h3>{t('donation.pillar4Title', 'Transparent Receipts & Tax Notice')}</h3>
              <p>
                {t(
                  'donation.pillar4Desc',
                  'We do not make unverified claims regarding 80G tax exemptions or CSR certificates. Contributors requiring formal audited donation receipts are advised to contact the foundation directly.'
                )}
              </p>
            </article>
          </div>

          <div className="trust-disclaimer">
            <strong>{t('donation.transparencyNoticeTitle', 'Important Contributor Notice')}:</strong>
            <p>
              {t(
                'donation.transparencyNoticeText',
                'This platform operates as a frontend preview of the ShubhSadi matrimonial and social welfare initiative. Contributions made via the verified QR code and banking details go to Yuva Prerna Foundation. Please verify the beneficiary name before confirming any transfer in your UPI application.'
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

