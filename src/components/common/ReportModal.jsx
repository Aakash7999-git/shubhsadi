import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { addReport } from '../../utils/profileStore'
import { addAdminLog } from '../../services/adminDemoService'
import { sanitizeInput } from '../../utils/security'

const reasons = [
  'Inappropriate or offensive photo',
  'Misrepresented details or impersonation',
  'Commercial or promotional solicitation',
  'Spam or harassment',
  'Duplicate or outdated profile',
  'Other concern',
]

export default function ReportModal({ profile, currentProfile, onClose, onSuccess }) {
  const { t } = useTranslation()
  const [reason, setReason] = useState('')
  const [description, setDescription] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (!reason) {
      setError(t('reportModal.reasonRequired', 'Please choose a reason for reporting.'))
      return
    }
    const cleanDesc = sanitizeInput(description)
    const reportData = {
      accountId: currentProfile?.accountId || 'anonymous-demo',
      profileId: profile.profileId,
      profileName: `${profile.firstName} ${profile.lastName}`,
      reason,
      description: cleanDesc,
    }

    addReport(reportData)
    addAdminLog('profile-reported', profile.profileId, `Demo report filed for ${profile.profileId}: ${reason}`)
    
    setSubmitted(true)
    if (onSuccess) onSuccess(t('reportModal.success', 'Your report was recorded locally for administrative demonstration.'))
    setTimeout(() => {
      onClose()
    }, 1400)
  }

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="report-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="report-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label={t('common.cancel', 'Close modal')}>
          ×
        </button>
        <p className="eyebrow">{t('reportModal.subtitle', 'Matrimonial Safety & Care')}</p>
        <h3 id="report-modal-title">{t('reportModal.title', 'Report Profile')}: {profile.firstName} {profile.lastName}</h3>
        <p className="report-lead">
          ShubhSadi values respect, honesty, and safety. Reports in this demo update the local admin moderation log.
        </p>

        {submitted ? (
          <div className="form-success" role="status">
            {t('reportModal.success', 'Thank you. Your report has been submitted to the demonstration safety log.')}
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <label>
              {t('reportModal.reasonLabel', 'Reason for concern *')}
              <select value={reason} onChange={(e) => { setReason(e.target.value); setError('') }}>
                <option value="">{t('common.selectOption', 'Select a reason')}</option>
                {reasons.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </label>

            <label>
              {t('reportModal.descLabel', 'Additional details (optional)')}
              <textarea
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Provide any additional context to assist the demo moderation team…"
                maxLength="500"
              />
            </label>

            {error && <p className="form-error" role="alert">{error}</p>}

            <div className="button-row">
              <button className="button button-primary" type="submit">
                {t('reportModal.submit', 'Submit Report')}
              </button>
              <button className="button button-outline" type="button" onClick={onClose}>
                {t('reportModal.cancel', 'Cancel')}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

