import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import SEOHead from '../components/common/SEOHead'

export default function RegistrationSuccessPage() {
  const { t } = useTranslation()
  const account = useLocation().state?.account

  return (
    <section className="success-page">
      <SEOHead title="Registration Complete | ShubhSadi" noindex={true} />
      <div className="container success-card">
        <span className="success-mark" aria-hidden="true">✓</span>
        <p className="eyebrow">Auspicious Beginning</p>
        <h1>
          Your ShubhSadi journey <em>begins.</em>
        </h1>
        <p>
          {account?.displayName || 'Your candidate profile'} now has an active demonstration account saved locally in this browser. You can now explore matches, manage privacy, and complete your biodata.
        </p>

        <div className="success-summary">
          <span>Demonstration Profile Identifier</span>
          <strong>{account?.id || 'SS-DEMO-NEW'} · Ready for Exploration</strong>
        </div>

        <div className="button-row">
          <Link className="button button-primary" to="/account">
            {t('common.accountSettings', 'Go to My Account')}
          </Link>
          <Link className="button button-outline" to="/profile">
            {t('common.myBiodata', 'Complete My Biodata')}
          </Link>
          <Link className="text-link" to="/matches">
            {t('common.findMatches', 'Explore Matches')} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
