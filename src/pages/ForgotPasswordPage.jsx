import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { AuthLayout } from './LoginPage'
import { findDemoAccount } from '../utils/demoAuth'
import { validateEmail } from '../utils/validation'
import { sanitizeInput } from '../utils/security'
import SEOHead from '../components/common/SEOHead'

export default function ForgotPasswordPage() {
  const { t } = useTranslation()
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    setError('')
    setMessage('')
    const cleanEmail = sanitizeInput(email)
    if (!cleanEmail) {
      return setError(t('auth.identifierRequired', 'Please enter your registered demo email or mobile.'))
    }

    const found = findDemoAccount(cleanEmail)
    setMessage(
      found
        ? t('forgotPassword.foundMessage', 'Demo account found! You may log in directly with your demo password.')
        : t('forgotPassword.notFoundMessage', 'No demonstration account was found matching this email in this browser. You can create a new profile instead.')
    )
  }

  return (
    <AuthLayout
      eyebrow={t('forgotPassword.title', 'Account Recovery Preview')}
      title={
        <>
          {t('forgotPassword.title', 'A fresh start, when you need it.')}
        </>
      }
      description={t('forgotPassword.subtitle', 'Check whether a locally stored demonstration account exists in your browser. No emails or external links are transmitted.')}
    >
      <SEOHead title={`${t('forgotPassword.title', 'Recover Account')} | ShubhSadi`} noindex={true} />
      <form className="auth-form" onSubmit={submit} noValidate>
        <label>
          {t('forgotPassword.emailLabel', 'Registered demo email address or mobile')}
          <input
            type="text"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="e.g. aarohi.sharma@example.com or 9876500001"
          />
        </label>

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        {message && (
          <p className="form-success" role="status">
            {message}
          </p>
        )}

        <button className="button button-primary form-submit" type="submit">
          {t('forgotPassword.checkAccount', 'Check demo account →')}
        </button>

        <p className="form-foot">
          <Link to="/login">{t('common.login', '← Return to sign in')}</Link>
        </p>
      </form>
    </AuthLayout>
  )
}
