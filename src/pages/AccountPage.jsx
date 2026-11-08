import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../context/AuthContext'
import { clearDemoData } from '../utils/demoAuth'
import SEOHead from '../components/common/SEOHead'

export default function AccountPage() {
  const { t } = useTranslation()
  const { account, logout } = useAuth()
  const navigate = useNavigate()

  function handleClear() {
    if (
      window.confirm(
        t('account.resetConfirm', 'Reset all demonstration data? This will clear your demo accounts, draft profiles, saved searches, and messages stored in this browser.')
      )
    ) {
      clearDemoData()
      logout()
      navigate('/')
    }
  }

  return (
    <section className="account-page">
      <SEOHead title={`${t('account.title', 'My Account')} | ShubhSadi`} noindex={true} />
      <div className="container account-card">
        <p className="eyebrow">{t('account.title', 'User Account & Preferences')}</p>
        <h1>
          {t('account.welcome', 'Welcome')}, <em>{account?.displayName || 'Friend'}.</em>
        </h1>
        <p>
          {t('account.subtitle', 'This is your private account management view. All data is scoped to your browser session with no live database or server transmission.')}
        </p>

        <div className="account-details">
          <div>
            <span>{t('account.relationship', 'Profile Relationship')}</span>
            <strong>{account?.creatorType || 'Self Managed'}</strong>
          </div>
          <div>
            <span>{t('account.email', 'Email / Mobile Identifier')}</span>
            <strong>{account?.email || account?.mobile || 'Not available'}</strong>
          </div>
          <div>
            <span>{t('account.securityStatus', 'Account Security Status')}</span>
            <strong>Client-Side Hash Verified</strong>
          </div>
          <div>
            <span>{t('account.storageScope', 'Storage Scope')}</span>
            <strong>Browser LocalStorage (Origin Scoped)</strong>
          </div>
        </div>

        <div className="button-row">
          <Link className="button button-primary" to="/profile">
            {t('common.myBiodata', 'Manage Matrimonial Biodata')}
          </Link>
          <Link className="button button-outline" to="/dashboard">
            {t('common.myDashboard', 'Open User Dashboard')}
          </Link>
          <Link className="button button-outline" to="/matches">
            {t('common.findMatches', 'Explore Matches')}
          </Link>
          <button
            className="button button-quiet"
            type="button"
            onClick={() => {
              logout()
              navigate('/login')
            }}
          >
            {t('common.logout', 'Log Out')}
          </button>
          <button className="text-button danger" type="button" onClick={handleClear}>
            {t('account.resetData', 'Reset All Demo Data')}
          </button>
        </div>
      </div>
    </section>
  )
}
