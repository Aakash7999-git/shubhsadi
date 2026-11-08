import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../context/AuthContext'
import { validateEmail } from '../utils/validation'
import { safeRedirect, sanitizeInput } from '../utils/security'
import SEOHead from '../components/common/SEOHead'

export default function LoginPage() {
  const { t } = useTranslation()
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ identifier: '', password: '', remember: false })
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  // Safe redirect destination to prevent open-redirect vulnerabilities
  const destination = safeRedirect(location.state?.from, '/account')

  async function performLogin(identifier, password, remember) {
    setError('')
    const cleanIdentifier = sanitizeInput(identifier)
    if (!cleanIdentifier) {
      setError(t('auth.identifierRequired', 'Please enter your email address or mobile number.'))
      return
    }

    const isEmail = validateEmail(cleanIdentifier)
    const digitsOnly = cleanIdentifier.replace(/\D/g, '')
    const isMobile = digitsOnly.length >= 10 && digitsOnly.length <= 13

    if (!isEmail && !isMobile) {
      setError(t('auth.invalidIdentifier', 'Please enter a valid email address or 10-digit mobile number.'))
      return
    }

    if (!password) {
      setError(t('auth.passwordRequired', 'Please enter your password.'))
      return
    }

    setLoading(true)
    try {
      await login(cleanIdentifier, password, remember)
      navigate(destination, { replace: true })
    } catch (loginError) {
      setError(
        loginError.message === 'INVALID_CREDENTIALS'
          ? t('auth.invalidCredentials', 'The email/mobile or password does not match any local account. You can use the Quick Demo Logins below or create a new profile.')
          : t('auth.loginError', 'Unable to start the session. Please try again.')
      )
    } finally {
      setLoading(false)
    }
  }

  async function submit(event) {
    event.preventDefault()
    performLogin(form.identifier, form.password, form.remember)
  }

  // 1-Click Demo Login Handlers
  function handleQuickLogin(accountEmail, password = 'ShubhSadi@2026') {
    setForm({ identifier: accountEmail, password, remember: true })
    performLogin(accountEmail, password, true)
  }

  return (
    <AuthLayout
      activeTab="login"
      eyebrow={t('auth.loginTitle', 'Welcome back')}
      title={
        <>
          {t('auth.loginHeading', 'Sign In to Your Account')}
        </>
      }
      description={t('auth.loginSubtitle', 'Sign in to access your matches, conversations, and matrimonial biodata.')}
    >
      <SEOHead
        title="Sign In – Matrimonial Account | ShubhSadi"
        description="Sign in to your ShubhSadi account to discover matches and manage your biodata."
        noindex={true}
      />
      <form className="auth-form" onSubmit={submit} noValidate>
        <label>
          {t('auth.emailLabel', 'Email Address or Mobile Number')}
          <input
            type="text"
            autoComplete="username"
            value={form.identifier}
            onChange={(event) => setForm({ ...form, identifier: event.target.value })}
            placeholder="e.g. aarohi.sharma@example.com or 9876500001"
          />
        </label>

        <label>
          {t('auth.passwordLabel', 'Password')}
          <span className="input-with-action">
            <input
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              placeholder="Enter your password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              <span aria-hidden="true">{showPassword ? '🙈' : '👁️'}</span>
              <span>{showPassword ? t('common.hide', 'Hide') : t('common.show', 'Show')}</span>
            </button>
          </span>
        </label>

        <div className="form-row">
          <label className="check-label">
            <input
              type="checkbox"
              checked={form.remember}
              onChange={(event) => setForm({ ...form, remember: event.target.checked })}
            />{' '}
            {t('auth.rememberMe', 'Remember me')}
          </label>
          <Link to="/forgot-password">{t('auth.forgotPassword', 'Forgot password?')}</Link>
        </div>

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <button className="button button-primary form-submit" type="submit" disabled={loading}>
          {loading ? t('common.loading', 'Signing in…') : `${t('auth.loginButton', 'Log in to ShubhSadi')} →`}
        </button>

        {/* 1-Click Quick Demo Login Chips */}
        <div className="quick-demo-logins" style={{ marginTop: '20px', padding: '16px', background: 'var(--color-haldi-light, #FFF8E7)', borderRadius: 'var(--radius)', border: '1px solid var(--color-champagne)' }}>
          <p style={{ margin: '0 0 10px', fontSize: '13px', fontWeight: '700', color: 'var(--color-primary-dark)' }}>
            ⚡ {t('auth.demoLoginTitle', 'Quick 1-Click Demo Login (Test Immediately):')}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <button
              type="button"
              className="button button-outline"
              style={{ fontSize: '12px', padding: '6px 12px', background: '#fff' }}
              onClick={() => handleQuickLogin('aarohi.sharma@example.com')}
            >
              👰 Bride Demo (Aarohi)
            </button>
            <button
              type="button"
              className="button button-outline"
              style={{ fontSize: '12px', padding: '6px 12px', background: '#fff' }}
              onClick={() => handleQuickLogin('arjun.sharma@example.com')}
            >
              🤵 Groom Demo (Arjun)
            </button>
          </div>
          <small style={{ display: 'block', marginTop: '8px', color: '#666', fontSize: '11px' }}>
            {t('auth.demoLoginNote', 'Client-side demonstration accounts with preloaded profiles & matching data.')}
          </small>
        </div>

        <p className="form-foot" style={{ marginTop: '16px' }}>
          {t('auth.noAccount', 'New to ShubhSadi?')}{' '}
          <Link to="/register">{t('auth.registerFree', 'Create a free profile')}</Link>
        </p>
      </form>
    </AuthLayout>
  )
}

export function AuthLayout({ eyebrow, title, description, activeTab = 'login', children }) {
  const { t } = useTranslation()
  return (
    <section className="auth-page">
      <div className="container auth-grid">
        <div className="auth-aside">
          <Link className="brand" to="/" aria-label="ShubhSadi home" style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', textDecoration: 'none', marginBottom: '14px' }}>
            <img
              src="/images/branding/shubhsadi-logo.png"
              alt="ShubhSadi Emblem"
              className="brand-logo-img"
              style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--color-champagne)' }}
            />
            <span style={{ display: 'flex', flexDirection: 'column' }}>
              <strong style={{ color: 'var(--color-primary-dark)', fontSize: '20px', lineHeight: 1.2, fontFamily: 'var(--font-serif)' }}>ShubhSadi</strong>
              <small style={{ color: 'var(--color-primary)', fontSize: '11px', letterSpacing: '0.04em' }}>Rishtey Jo Dil Se Judey</small>
            </span>
          </Link>
          
          <h2 style={{ fontSize: '22px', color: 'var(--color-primary-dark)', fontFamily: 'var(--font-serif)', margin: '12px 0 8px', lineHeight: 1.3 }}>
            Find a Life Partner Who <em style={{ color: 'var(--color-primary)', fontStyle: 'italic' }}>Completes Your Story.</em>
          </h2>
          <p style={{ fontSize: '13px', color: '#555', margin: '0 0 16px', lineHeight: 1.5 }}>
            A sacred matrimonial platform connecting hearts, traditions, and families with trust and respect.
          </p>

          <div className="auth-aside-image" style={{ borderRadius: 'var(--radius)', overflow: 'hidden', marginBlock: '12px 16px', border: '1px solid var(--color-champagne)', boxShadow: '0 4px 14px rgba(116,31,53,0.08)' }}>
            <img
              src="/images/families/parents-blessing.jpg"
              alt="Parents blessing bride and groom in traditional wedding"
              style={{ width: '100%', height: '200px', objectFit: 'cover', display: 'block' }}
            />
            <div style={{ background: 'var(--color-haldi-light, #FFF8E7)', padding: '10px 14px', borderTop: '1px solid var(--color-champagne)' }}>
              <p style={{ margin: 0, fontStyle: 'italic', fontSize: '12px', color: 'var(--color-primary-dark)' }}>
                “Where parents, families and individuals find life partners with dignity and mutual respect.”
              </p>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="auth-trust-list" style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBlock: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '18px' }} aria-hidden="true">🛡️</span>
              <span style={{ fontSize: '13px', color: '#333' }}><strong>100% Verified Profiles</strong> – Authenticated matrimonial biodata</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '18px' }} aria-hidden="true">🔒</span>
              <span style={{ fontSize: '13px', color: '#333' }}><strong>Privacy &amp; Safety First</strong> – Direct control over contact details</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '18px' }} aria-hidden="true">🤝</span>
              <span style={{ fontSize: '13px', color: '#333' }}><strong>Elders &amp; Family Guided</strong> – Comfortable for parents &amp; guardians</span>
            </div>
          </div>

          <div style={{ marginTop: '20px' }}>
            <Link to="/" className="text-link" style={{ fontSize: '13px' }}>
              ← Return to Homepage
            </Link>
          </div>
        </div>

        <div className="auth-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <p className="eyebrow" style={{ margin: 0 }}>{eyebrow}</p>
            <Link to="/" style={{ fontSize: '13px', color: 'var(--color-primary)', fontWeight: '600', textDecoration: 'none' }}>
              ← Return Home
            </Link>
          </div>

          {/* Prominent Dual Authentication Tabs: Login vs Register */}
          <div className="auth-mode-switch" role="tablist" aria-label="Account Options">
            <Link
              to="/login"
              className={`auth-mode-tab${activeTab === 'login' ? ' active' : ''}`}
              role="tab"
              aria-selected={activeTab === 'login'}
            >
              <span className="auth-mode-icon" aria-hidden="true">🔑</span>
              <div>
                <strong>{t('common.login', 'Login')}</strong>
                <small>{t('auth.forExistingUsers', 'For existing accounts')}</small>
              </div>
            </Link>
            <Link
              to="/register"
              className={`auth-mode-tab${activeTab === 'register' ? ' active' : ''}`}
              role="tab"
              aria-selected={activeTab === 'register'}
            >
              <span className="auth-mode-icon" aria-hidden="true">✨</span>
              <div>
                <strong>{t('common.createProfile', 'Create New Profile')}</strong>
                <small>{t('auth.forNewUsers', 'For new members & families')}</small>
              </div>
            </Link>
          </div>

          <h1>{title}</h1>
          <p className="auth-description">{description}</p>

          <div className="prototype-notice">
            <span className="notice-icon" aria-hidden="true">✦</span>
            <div>
              <strong>Frontend Demonstration Environment</strong>
              <p>
                Authentication operates locally in this browser. Synthetic passwords are hash-checked via Web Crypto SHA-256.
              </p>
            </div>
          </div>

          {children}
        </div>
      </div>
    </section>
  )
}
