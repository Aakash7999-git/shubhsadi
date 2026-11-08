import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { DONATION_CONFIG } from '../../data/donationConfig'

export default function AmountSelector({ selectedAmount, onSelectAmount }) {
  const { t } = useTranslation()
  const [customInput, setCustomInput] = useState('')
  const [isCustomMode, setIsCustomMode] = useState(false)

  const handleSelectPreset = (amt) => {
    setIsCustomMode(false)
    setCustomInput('')
    onSelectAmount(amt)
  }

  const handleCustomChange = (e) => {
    const val = e.target.value.replace(/\D/g, '') // only digits
    setCustomInput(val)
    if (val && Number(val) > 0) {
      onSelectAmount(Number(val))
    } else {
      onSelectAmount(null)
    }
  }

  const handleCustomFocus = () => {
    setIsCustomMode(true)
    if (customInput && Number(customInput) > 0) {
      onSelectAmount(Number(customInput))
    }
  }

  return (
    <div className="amount-selector-container">
      <div className="amount-selector-header">
        <span className="voluntary-badge">
          ✦ {t('donation.voluntaryContribution', '100% Voluntary Contribution')}
        </span>
        <h3 style={{ margin: '8px 0 4px', fontSize: '20px' }}>
          {t('donation.selectAmountTitle', 'Suggested Auspicious Contribution')}
        </h3>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', margin: 0 }}>
          {t('donation.selectAmountDesc', 'Choose a suggested amount or enter your own. Every gift given with heart brings dignity and hope.')}
        </p>
      </div>

      <div className="amount-grid">
        {DONATION_CONFIG.suggestedAmounts.map((item) => {
          const isSelected = !isCustomMode && selectedAmount === item.amount
          return (
            <button
              key={item.amount}
              type="button"
              className={`amount-card${isSelected ? ' selected' : ''}`}
              onClick={() => handleSelectPreset(item.amount)}
              aria-pressed={isSelected}
            >
              <div className="amount-val">
                <span className="currency-symbol">₹</span>
                <span className="amount-number">{item.amount.toLocaleString('en-IN')}</span>
              </div>
              <strong className="amount-label">{item.label}</strong>
              <small className="amount-tagline">{item.tagline}</small>
              {isSelected && <span className="selected-check">✓</span>}
            </button>
          )
        })}

        {/* Custom Amount Button / Input Card */}
        <div className={`amount-card custom-amount-card${isCustomMode ? ' selected' : ''}`}>
          <div className="amount-val">
            <span className="currency-symbol">₹</span>
            <input
              type="text"
              inputMode="numeric"
              placeholder={t('donation.customPlaceholder', 'Custom')}
              value={customInput}
              onFocus={handleCustomFocus}
              onChange={handleCustomChange}
              className="custom-amount-input"
              aria-label={t('donation.customAmountLabel', 'Enter custom contribution amount')}
            />
          </div>
          <strong className="amount-label">{t('donation.customAmount', 'Custom Amount')}</strong>
          <small className="amount-tagline">{t('donation.anyAmountWelcome', 'Any blessing of your choice')}</small>
          {isCustomMode && customInput && <span className="selected-check">✓</span>}
        </div>
      </div>

      <div className="amount-notice-box">
        <span aria-hidden="true">💡</span>
        <p>
          {selectedAmount ? (
            <>
              {t('donation.selectedNotice', 'You have chosen a suggested contribution of')} <strong>₹{selectedAmount.toLocaleString('en-IN')}</strong>.{' '}
              {t('donation.selectedInstruction', 'Please scan the QR code or use the UPI payment button below to complete this voluntary transfer in your UPI application.')}
            </>
          ) : (
            t('donation.optionalNotice', 'All contribution amounts are purely suggested and voluntary. You may also enter any desired amount directly inside your UPI app.')
          )}
        </p>
      </div>
    </div>
  )
}

