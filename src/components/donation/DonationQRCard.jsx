import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { DONATION_CONFIG, buildUpiLink } from '../../data/donationConfig'

export default function DonationQRCard({ selectedAmount = null }) {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)

  const copyUpiId = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(DONATION_CONFIG.upiId.trim())
      } else {
        const input = document.createElement('textarea')
        input.value = DONATION_CONFIG.upiId.trim()
        document.body.appendChild(input)
        input.select()
        document.execCommand('copy')
        document.body.removeChild(input)
      }
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  const upiLink = buildUpiLink(selectedAmount)

  return (
    <article className="qr-frame-card">
      <div className="qr-frame-outer">
        {/* Traditional Ornate Corner Florets */}
        <span className="qr-corner-decor qr-corner-tl" aria-hidden="true">✦</span>
        <span className="qr-corner-decor qr-corner-tr" aria-hidden="true">✦</span>
        <span className="qr-corner-decor qr-corner-bl" aria-hidden="true">✦</span>
        <span className="qr-corner-decor qr-corner-br" aria-hidden="true">✦</span>

        <header className="qr-frame-header">
          <p className="eyebrow" style={{ color: 'var(--color-primary-dark)', margin: 0 }}>
            {t('donation.qrEyebrow', 'Official UPI Payment')}
          </p>
          <h2 className="qr-title" style={{ margin: '4px 0 2px' }}>
            {t('donation.scanAndContribute', 'Scan & Contribute')}
          </h2>
          <small className="qr-subtitle" style={{ color: 'var(--color-text-secondary)', display: 'block', fontSize: '13px' }}>
            {t('donation.qrSubtitle', 'Supported by all UPI applications in India')}
          </small>
        </header>

        {/* Clean White/Ivory Inner Canvas with Golden Trim */}
        <div className="qr-frame-inner">
          <div className="qr-image-wrapper">
            <img
              src={DONATION_CONFIG.qrImagePath}
              alt={t('donation.qrAlt', 'Official Union Bank of India UPI QR code for Yuva Prerna Foundation')}
              className="donation-qr-img"
              loading="eager"
              decoding="async"
              width="280"
              height="280"
            />
          </div>

          <div className="qr-payee-badge">
            <span className="payee-label">{t('donation.beneficiary', 'Official Beneficiary')}</span>
            <strong className="payee-name">{DONATION_CONFIG.beneficiaryName}</strong>
            <span className="payee-bank">{DONATION_CONFIG.bankName}</span>
          </div>
        </div>

        <p className="qr-inspirational-quote">
          {t('donation.qrQuote', 'Your contribution can help a family move one step closer to a happier future.')}
        </p>

        {/* Quick UPI ID Display & Copy Button */}
        <div className="upi-quick-bar">
          <div className="upi-id-display">
            <small>{t('donation.upiIdLabel', 'UPI ID')}:</small>
            <code>{DONATION_CONFIG.upiId}</code>
          </div>
          <button
            type="button"
            className="button button-outline copy-upi-btn"
            onClick={copyUpiId}
            aria-label={t('donation.copyUpi', 'Copy UPI ID')}
          >
            {copied ? `✓ ${t('donation.copied', 'Copied')}` : t('donation.copyUpi', 'Copy UPI ID')}
          </button>
        </div>

        {/* Deep Link for Mobile Devices */}
        <div className="mobile-upi-intent">
          <a
            href={upiLink}
            className="button button-primary mobile-upi-btn"
            rel="noopener noreferrer"
          >
            📱 {t('donation.openUpiApp', 'Open in UPI App (Mobile)')}
            {selectedAmount ? ` · ₹${selectedAmount}` : ''}
          </a>
        </div>

        {/* Clear Instructions */}
        <div className="qr-instructions">
          <h4>{t('donation.howToContribute', 'How to Contribute via QR')}:</h4>
          <ol>
            <li>{t('donation.instructionStep1', 'Open any UPI payment application (GPay, PhonePe, Paytm, BHIM, etc.).')}</li>
            <li>{t('donation.instructionStep2', 'Scan the QR code displayed above.')}</li>
            <li>{t('donation.instructionStep3', 'Enter the amount you wish to contribute.')}</li>
            <li>{t('donation.instructionStep4', 'Review the payment details and verify the recipient before completing the transaction.')}</li>
          </ol>
        </div>

        <div className="qr-verification-note">
          <span className="note-icon" aria-hidden="true">ℹ</span>
          <p>
            {t('donation.verificationNote', 'Please verify the recipient name (Yuva Prerna Foundation) and payment details in your UPI application before making a payment.')}
          </p>
        </div>
      </div>
    </article>
  )
}

