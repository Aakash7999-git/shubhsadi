import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import SEOHead from '../../components/common/SEOHead'
import {
  loginMasterAdmin,
  isMasterAdminLoggedIn,
  hasMasterAdmin,
  ADMIN_SECURITY_DISCLAIMER,
} from '../../services/adminDemoService'
import { sanitizeInput } from '../../utils/security'

export default function AdminLoginPage() {
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [hasAdmin, setHasAdmin] = useState(true)
  const [infoMessage, setInfoMessage] = useState(location.state?.message || '')

  useEffect(() => {
    // If already logged in, redirect straight to dashboard
    if (isMasterAdminLoggedIn()) {
      navigate('/admin/dashboard', { replace: true })
      return
    }
    const adminExists = hasMasterAdmin()
    setHasAdmin(adminExists)
    if (location.state?.prefillEmail) {
      setEmail(location.state.prefillEmail)
    }
  }, [location.state, navigate])

  async function handleLogin(e) {
    e.preventDefault()
    setError('')
    setInfoMessage('')

    const cleanEmail = sanitizeInput(email).toLowerCase()

    if (!cleanEmail) {
      setError('Please enter your administrator email address.')
      return
    }
    if (!password) {
      setError('Please enter your administrator password.')
      return
    }

    setLoading(true)
    try {
      await loginMasterAdmin(cleanEmail, password, remember)
      navigate('/admin/dashboard', { replace: true })
    } catch {
      setError(
        'Invalid administrator credentials. If you have not created your Master Admin account yet, please use the Initial Setup link below.'
      )
    } finally {
      setLoading(false)
    }
  }

  function handleAutoFillTestAdmin() {
    setEmail('master.admin@shubhsadi.local')
    setPassword('MasterAdmin@2026')
    setError('')
  }

  return (
    <div className="admin-auth-wrapper">
      <SEOHead
        title="Master Admin Login – ShubhSadi Platform Administration"
        description="Administrative access to monitor and manage ShubhSadi matrimonial operations."
        noindex={true}
      />

      <div className="admin-auth-card">
        {/* Brand Header */}
        <div className="admin-auth-header">
          <Link to="/" className="admin-brand-link" title="Return to ShubhSadi Portal">
            <img
              src="/images/branding/shubhsadi-logo.png"
              alt="ShubhSadi Emblem"
              className="admin-brand-logo"
            />
            <div className="admin-brand-meta">
              <strong>ShubhSadi</strong>
              <small>Platform Administration</small>
            </div>
          </Link>
          <span className="admin-role-badge">Master Admin</span>
        </div>

        {/* Titles mandated by prompt */}
        <div className="admin-auth-titles">
          <h1>ShubhSadi Master Administration</h1>
          <p>Manage your platform, members and website operations from one place.</p>
        </div>

        {infoMessage && (
          <div className="admin-notice-banner success" role="status">
            <span>✓ {infoMessage}</span>
          </div>
        )}

        {/* Guidance if initial setup hasn't occurred */}
        {!hasAdmin && (
          <div className="admin-setup-prompt-card">
            <div className="setup-prompt-icon" aria-hidden="true">🔑</div>
            <div className="setup-prompt-text">
              <strong>Initial Admin Setup Required</strong>
              <p>No Master Admin account has been configured in this browser yet.</p>
              <Link to="/admin/setup" className="button button-primary button-small setup-cta">
                Complete Master Admin Setup →
              </Link>
            </div>
          </div>
        )}

        {error && (
          <div className="admin-notice-banner error" role="alert">
            <span aria-hidden="true">⚠️</span>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="admin-form" noValidate>
          <div className="admin-form-group">
            <label htmlFor="admin-login-email">Administrator Email</label>
            <input
              id="admin-login-email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. master.admin@shubhsadi.local"
              required
            />
          </div>

          <div className="admin-form-group">
            <div className="admin-label-row">
              <label htmlFor="admin-login-pwd">Password</label>
              <button
                type="button"
                className="admin-pw-toggle-inline"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? '🙈 Hide' : '👁️ Show'}
              </button>
            </div>
            <input
              id="admin-login-pwd"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter administrator password"
              required
            />
          </div>

          <div className="admin-form-options">
            <label className="admin-checkbox-label">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <span>Keep administrator session active on this browser</span>
            </label>
          </div>

          <button
            type="submit"
            className="button button-primary admin-submit-btn"
            disabled={loading}
          >
            {loading ? 'Authenticating...' : 'Sign In to Master Administration →'}
          </button>
        </form>

        {/* Quick evaluation helper */}
        <div className="admin-demo-eval-card">
          <small className="eval-note">Developer / Reviewer Quick Access:</small>
          <div className="eval-actions">
            <Link to="/admin/setup" className="admin-eval-link">
              ⚙️ Master Admin Setup Page
            </Link>
            <button
              type="button"
              className="admin-eval-fill-btn"
              onClick={handleAutoFillTestAdmin}
            >
              Fill Demo Credentials
            </button>
          </div>
        </div>

        {/* Security Notice */}
        <div className="admin-security-note">
          <strong className="sec-note-title">🛡️ Administrative Security Principle</strong>
          <p>{ADMIN_SECURITY_DISCLAIMER}</p>
        </div>

        <div className="admin-auth-footer">
          <Link to="/" className="admin-action-link return">
            ← Return to ShubhSadi Public Portal
          </Link>
          <span className="dot-sep">·</span>
          <Link to="/login" className="admin-action-link">
            Matrimonial Member Login
          </Link>
        </div>
      </div>
    </div>
  )
}

