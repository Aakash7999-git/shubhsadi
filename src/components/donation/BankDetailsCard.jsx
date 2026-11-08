import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { DONATION_CONFIG } from '../../data/donationConfig'

export default function BankDetailsCard() {
  const { t } = useTranslation()
  const [activeCopied, setActiveCopied] = useState(null)

  const copyToClipboard = async (text, key) => {
    try {
      const cleanText = String(text).trim()
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(cleanText)
      } else {
        const input = document.createElement('textarea')
        input.value = cleanText
        document.body.appendChild(input)
        input.select()
        document.execCommand('copy')
        document.body.removeChild(input)
      }
      setActiveCopied(key)
      setTimeout(() => setActiveCopied(null), 2500)
    } catch {
      setActiveCopied(null)
    }
  }

  const allBankDetails = `Beneficiary Name: ${DONATION_CONFIG.beneficiaryName}
Account Number: ${DONATION_CONFIG.accountNumber}
IFSC Code: ${DONATION_CONFIG.ifscCode}
Bank Name: ${DONATION_CONFIG.bankName}
UPI ID: ${DONATION_CONFIG.upiId}`

  return (
    <article className="bank-details-card">
      <header className="bank-card-header">
        <div className="bank-icon-wrap" aria-hidden="true">🏛</div>
        <div>
          <p className="eyebrow" style={{ color: 'var(--color-primary-dark)', margin: 0 }}>
            {t('donation.bankDetailsEyebrow', 'Direct Bank Transfer')}
          </p>
          <h2 style={{ margin: '4px 0 0', fontSize: '22px' }}>
            {t('donation.bankDetailsTitle', 'Official Bank Account Details')}
          </h2>
          <small style={{ color: 'var(--color-text-secondary)', fontSize: '13px' }}>
            {t('donation.bankDetailsSubtitle', 'Transfer directly via NEFT, RTGS, IMPS or Net Banking')}
          </small>
        </div>
      </header>

      <div className="bank-card-body">
        {/* Row 1: Account Holder */}
        <div className="bank-field-row">
          <div className="bank-field-meta">
            <span className="field-label">{t('donation.accountNameLabel', 'Account Name')}</span>
            <strong className="field-value">{DONATION_CONFIG.beneficiaryName}</strong>
          </div>
          <button
            type="button"
            className="copy-field-btn"
            onClick={() => copyToClipboard(DONATION_CONFIG.beneficiaryName, 'name')}
            aria-label={t('donation.copyAccountName', 'Copy Account Name')}
          >
            {activeCopied === 'name' ? `✓ ${t('donation.copied', 'Copied')}` : t('donation.copy', 'Copy')}
          </button>
        </div>

        {/* Row 2: Account Number */}
        <div className="bank-field-row highlight-row">
          <div className="bank-field-meta">
            <span className="field-label">{t('donation.accountNumberLabel', 'Account Number')}</span>
            <code className="field-code">{DONATION_CONFIG.accountNumber}</code>
          </div>
          <button
            type="button"
            className="copy-field-btn primary"
            onClick={() => copyToClipboard(DONATION_CONFIG.accountNumber, 'acc')}
            aria-label={t('donation.copyAccountNumber', 'Copy Account Number')}
          >
            {activeCopied === 'acc' ? `✓ ${t('donation.copied', 'Copied')}` : t('donation.copyAccountNumber', 'Copy Account Number')}
          </button>
        </div>

        {/* Row 3: IFSC Code */}
        <div className="bank-field-row highlight-row">
          <div className="bank-field-meta">
            <span className="field-label">{t('donation.ifscLabel', 'IFSC Code')}</span>
            <code className="field-code">{DONATION_CONFIG.ifscCode}</code>
          </div>
          <button
            type="button"
            className="copy-field-btn primary"
            onClick={() => copyToClipboard(DONATION_CONFIG.ifscCode, 'ifsc')}
            aria-label={t('donation.copyIfsc', 'Copy IFSC Code')}
          >
            {activeCopied === 'ifsc' ? `✓ ${t('donation.copied', 'Copied')}` : t('donation.copyIfsc', 'Copy IFSC Code')}
          </button>
        </div>

        {/* Row 4: Bank Name */}
        <div className="bank-field-row">
          <div className="bank-field-meta">
            <span className="field-label">{t('donation.bankNameLabel', 'Bank Name')}</span>
            <strong className="field-value">{DONATION_CONFIG.bankName}</strong>
          </div>
        </div>

        {/* Row 5: UPI ID */}
        <div className="bank-field-row highlight-row">
          <div className="bank-field-meta">
            <span className="field-label">{t('donation.upiIdLabel', 'Official UPI ID')}</span>
            <code className="field-code upi-code">{DONATION_CONFIG.upiId}</code>
          </div>
          <button
            type="button"
            className="copy-field-btn primary"
            onClick={() => copyToClipboard(DONATION_CONFIG.upiId, 'upi')}
            aria-label={t('donation.copyUpi', 'Copy UPI ID')}
          >
            {activeCopied === 'upi' ? `✓ ${t('donation.copied', 'Copied')}` : t('donation.copyUpi', 'Copy UPI ID')}
          </button>
        </div>
      </div>

      <footer className="bank-card-footer">
        <button
          type="button"
          className="button button-outline copy-all-btn"
          onClick={() => copyToClipboard(allBankDetails, 'all')}
        >
          {activeCopied === 'all'
            ? `✓ ${t('donation.copiedSuccess', 'All Bank Details Copied!')}`
            : `📋 ${t('donation.copyAllBankDetails', 'Copy Complete Bank Details')}`}
        </button>

        <p className="bank-guarantee-note">
          <span aria-hidden="true">🔒</span>
          {t('donation.secureTransferNote', 'Direct bank transfers are secure and encrypted end-to-end through the Reserve Bank of India (RBI) and National Payments Corporation of India (NPCI) network.')}
        </p>
      </footer>
    </article>
  )
}

