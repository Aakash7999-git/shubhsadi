import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { DONATION_CONFIG } from '../../data/donationConfig'

export default function DonationFAQ() {
  const { t } = useTranslation()
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <section className="donation-faq-section" id="faq">
      <div className="container narrow">
        <header className="faq-header" style={{ textAlign: 'center', marginBottom: '32px' }}>
          <p className="eyebrow" style={{ color: 'var(--color-primary-dark)', margin: 0 }}>
            {t('donation.faqEyebrow', 'Complete Clarity')}
          </p>
          <h2 style={{ fontSize: '26px', margin: '6px 0 10px' }}>
            {t('donation.faqTitle', 'Frequently Asked Questions')}
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '15px', maxWidth: '600px', margin: '0 auto' }}>
            {t('donation.faqSubtitle', 'Honest answers to common questions about our social initiative and contribution process.')}
          </p>
        </header>

        <div className="donation-faq-list">
          {DONATION_CONFIG.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={faq.question} className={`donation-faq-item${isOpen ? ' open' : ''}`}>
                <button
                  type="button"
                  className="donation-faq-question"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>
                  <span className="faq-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <div className="donation-faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

