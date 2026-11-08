import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import SEOHead from '../../components/common/SEOHead'
import {
  setupMasterAdmin,
  hasMasterAdmin,
  isMasterAdminLoggedIn,
  ADMIN_SECURITY_DISCLAIMER,
} from '../../services/adminDemoService'
import { sanitizeInput } from '../../utils/security'

export default function AdminSetupPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const [alreadyConfigured, setAlreadyConfigured] = useState(false)

  useEffect(() => {
    if (isMasterAdminLoggedIn()) {
      navigate('/admin/dashboard', { replace: true })
      return
    }
    setAlreadyConfigured(hasMasterAdmin())
  }, [navigate])

  function handleQuickFill() {
    setForm({
      fullName: 'Chief Administrative Officer',
      email: 'master.admin@shubhsadi.local',
      mobile: '+91 98765 00001',
      password: 'MasterAdmin@2026',
      confirmPassword: 'MasterAdmin@2026',
    })
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess('')

    const cleanName = sanitizeInput(form.fullName)
    const cleanEmail = sanitizeInput(form.email).toLowerCase()
    const cleanMobile = sanitizeInput(form.mobile)
    const { password, confirmPassword } = form

    if (!cleanName) {
      setError('Please provide your Full Name.')
      return
    }
    if (!cleanEmail || !cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      setError('Please enter a valid administrator email address.')
      return
    }
    if (!password || password.length < 8) {
      setError('Password must be at least 8 characters long.')
      return
    }
    if (password !== confirmPassword) {
      setError('The passwords do not match. Please verify both fields.')
      return
    }

    setLoading(true)
    try {
      await setupMasterAdmin({
        fullName: cleanName,
        email: cleanEmail,
        mobile: cleanMobile,
        password,
      })
      setSuccess('Master Admin account created successfully! Redirecting to login...')
      setTimeout(() => {
        navigate('/admin/login', {
          state: {
            message: 'Master Admin account initialized! Sign in with your registered credentials.',
            prefillEmail: cleanEmail,
          },
        })
      }, 1500)
    } catch (err) {
      setError(err.message || 'Unable to complete setup. Please check your details.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="admin-auth-wrapper">
      <SEOHead
        title="Master Admin Account Setup – ShubhSadi Platform Administration"
        description="Configure Master Administrator credentials for ShubhSadi operations."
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
          <span className="admin-role-badge">Master Admin Setup</span>
        </div>

        <div className="admin-auth-titles">
          <h1>Configure Master Administrator</h1>
          <p>
            Set up the primary administrative account to manage all matrimonial operations,
            profiles, donations, and platform configurations.
          </p>
        </div>

        {alreadyConfigured && (
          <div className="admin-info-banner">
            <span>ℹ️ An authorized Master Admin is already configured in this browser. You can still set up an additional administrator or go straight to login.</span>
            <Link to="/admin/login" className="admin-inline-link">
              Go to Master Admin Login →
            </Link>
          </div>
        )}

        {/* 1-Click Demo Evaluation Shortcut */}
        <div className="admin-quick-fill-row">
          <span className="quick-fill-label">Evaluating this prototype?</span>
          <button
            type="button"
            className="button button-light button-small"
            onClick={handleQuickFill}
          >
            ✦ Auto-Fill Setup Details
          </button>
        </div>

        {error && (
          <div className="admin-notice-banner error" role="alert">
            <span aria-hidden="true">⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="admin-notice-banner success" role="status">
            <span aria-hidden="true">✓</span>
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="admin-form" noValidate>
          <div className="admin-form-group">
            <label htmlFor="admin-name">
              Full Name <span className="req">*</span>
            </label>
            <input
              id="admin-name"
              type="text"
              autoComplete="name"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              placeholder="e.g. Narendra Verma"
              required
            />
          </div>

          <div className="admin-form-group">
            <label htmlFor="admin-email">
              Administrator Email <span className="req">*</span>
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="e.g. admin@shubhsadi.com"
              required
            />
            <small className="field-hint">This will be your administrative login identifier.</small>
          </div>

          <div className="admin-form-group">
            <label htmlFor="admin-mobile">
              Mobile Contact <span className="optional">(Optional)</span>
            </label>
            <input
              id="admin-mobile"
              type="tel"
              autoComplete="tel"
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
              placeholder="e.g. +91 98765 43210"
            />
          </div>

          <div className="admin-form-group">
            <label htmlFor="admin-pwd">
              Password <span className="req">*</span>
            </label>
            <div className="admin-password-field">
              <input
                id="admin-pwd"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="At least 8 characters"
                required
              />
              <button
                type="button"
                className="admin-pw-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? '🙈 Hide' : '👁️ Show'}
              </button>
            </div>
          </div>

          <div className="admin-form-group">
            <label htmlFor="admin-pwd-confirm">
              Confirm Password <span className="req">*</span>
            </label>
            <input
              id="admin-pwd-confirm"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              placeholder="Re-enter password to verify"
              required
            />
          </div>

          {/* Prototype Security Disclaimer Box */}
          <div className="admin-security-note">
            <strong className="sec-note-title">🛡️ Prototype Security Notice</strong>
            <p>{ADMIN_SECURITY_DISCLAIMER}</p>
          </div>

          <button
            type="submit"
            className="button button-primary admin-submit-btn"
            disabled={loading}
          >
            {loading ? 'Creating Master Admin...' : 'Complete Master Admin Setup →'}
          </button>
        </form>

        <div className="admin-auth-footer">
          <span>Already configured an account?</span>
          <Link to="/admin/login" className="admin-action-link">
            Master Admin Login
          </Link>
          <span className="dot-sep">·</span>
          <Link to="/" className="admin-action-link return">
            ← Return to ShubhSadi
          </Link>
        </div>
      </div>
    </div>
  )
}

