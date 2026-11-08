import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { getDraft, registerDemoAccount, saveDraft } from '../utils/demoAuth'
import { calculateAge, passwordScore, validateEmail, validateIndianMobile } from '../utils/validation'
import { getCatalogOptions } from '../services/catalogService'
import { sanitizeInput } from '../utils/security'
import SEOHead from '../components/common/SEOHead'

const steps = [
  'Basic Details',
  'Background & Location',
  'Account Security',
  'Review & Confirm',
]

const initialForm = {
  creatorType: 'Self',
  relationship: '',
  gender: 'Bride',
  firstName: '',
  lastName: '',
  dob: '',
  maritalStatus: 'Never married',
  motherTongue: 'Hindi',
  religion: 'Hindu',
  community: 'General',
  qualification: "Bachelor's degree",
  profession: 'Professional',
  country: 'India',
  state: 'Maharashtra',
  city: 'Mumbai',
  email: '',
  mobile: '',
  password: '',
  confirmPassword: '',
  terms: true,
  privacy: true,
  accurate: true,
}

const options = {
  creatorType: ['Self', 'My Son', 'My Daughter', 'My Brother', 'My Sister', 'Relative or Friend'],
  gender: ['Bride', 'Groom'],
  maritalStatus: ['Never married', 'Divorced', 'Widowed'],
  motherTongue: ['Hindi', 'English', 'Marathi', 'Bengali', 'Gujarati', 'Punjabi', 'Tamil', 'Telugu', 'Kannada', 'Malayalam', 'Other'],
  religion: ['Hindu', 'Muslim', 'Sikh', 'Christian', 'Jain', 'Buddhist', 'Other'],
  qualification: ["Bachelor's degree", "Master's degree", 'Doctorate', 'High school', 'Diploma', 'Other'],
  profession: ['Software / IT Professional', 'Doctor / Medical', 'Engineer', 'Teacher / Academic', 'Business / Entrepreneur', 'Civil Services / Govt', 'Finance / Banking', 'Other'],
  state: ['Maharashtra', 'Delhi NCR', 'Karnataka', 'Uttar Pradesh', 'West Bengal', 'Gujarat', 'Tamil Nadu', 'Punjab', 'Rajasthan', 'Telangana', 'Other'],
}

function Field({
  label,
  name,
  form,
  setForm,
  error,
  type = 'text',
  children,
  optional = false,
  value,
  ...props
}) {
  return (
    <label className="form-field">
      <span className="field-label-text">
        {label} {optional && <small className="optional-tag">(Optional)</small>}
      </span>
      {children || (
        <input
          type={type}
          name={name}
          value={value ?? (form[name] || '')}
          onChange={(event) => setForm({ ...form, [name]: event.target.value })}
          {...props}
        />
      )}
      {error && (
        <span className="field-error" role="alert">
          {error}
        </span>
      )}
    </label>
  )
}

function SelectField({ label, name, choices, form, setForm, optional = false, error }) {
  return (
    <Field label={label} name={name} form={form} setForm={setForm} optional={optional} error={error}>
      <select
        name={name}
        value={form[name] || ''}
        onChange={(event) => setForm({ ...form, [name]: event.target.value })}
      >
        <option value="">Select an option</option>
        {choices.map((choice) => (
          <option key={choice} value={choice}>
            {choice}
          </option>
        ))}
      </select>
    </Field>
  )
}

export default function RegisterPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [form, setForm] = useState(() => getDraft() || initialForm)
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const dynamicOptions = {
    ...options,
    religion: getCatalogOptions('religions') || options.religion,
    community: getCatalogOptions('communities') || ['General', 'Brahmin', 'Khatri', 'Rajput', 'Jain', 'Other'],
  }

  useEffect(() => {
    saveDraft(form)
  }, [form])

  const age = calculateAge(form.dob)

  function handleAutoFillTest() {
    setForm({
      ...initialForm,
      creatorType: 'My Daughter',
      gender: 'Bride',
      firstName: 'Pooja',
      lastName: 'Sharma',
      dob: '1998-05-15',
      maritalStatus: 'Never married',
      motherTongue: 'Hindi',
      religion: 'Hindu',
      qualification: "Master's degree",
      profession: 'Software / IT Professional',
      state: 'Maharashtra',
      city: 'Pune',
      email: `pooja.demo.${Date.now().toString().slice(-4)}@example.com`,
      mobile: '9876543210',
      password: 'ShubhSadi@2026',
      confirmPassword: 'ShubhSadi@2026',
      terms: true,
      privacy: true,
      accurate: true,
    })
    setErrors({})
  }

  function validateStep(target = step) {
    const nextErrors = {}

    // Step 0: Basic Details
    if (target === 0) {
      if (!form.creatorType) nextErrors.creatorType = 'Please specify who this profile is for.'
      if (!form.gender) nextErrors.gender = 'Please select bride or groom.'
      if (!form.firstName.trim()) nextErrors.firstName = 'Please enter candidate first name.'
      if (!form.lastName.trim()) nextErrors.lastName = 'Please enter candidate last name.'
      if (!form.dob) {
        nextErrors.dob = 'Please select date of birth.'
      } else if (age < 18) {
        nextErrors.dob = 'Candidate must be at least 18 years old.'
      } else if (age > 90) {
        nextErrors.dob = 'Please verify the date of birth.'
      }
      if (!form.maritalStatus) nextErrors.maritalStatus = 'Please select marital status.'
    }

    // Step 1: Background & Location
    if (target === 1) {
      if (!form.religion) nextErrors.religion = 'Please choose candidate religion.'
      if (!form.motherTongue) nextErrors.motherTongue = 'Please select mother tongue.'
      if (!form.state) nextErrors.state = 'Please select current state.'
      if (!form.city.trim()) nextErrors.city = 'Please enter current city.'
      if (!form.qualification) nextErrors.qualification = 'Please select highest qualification.'
    }

    // Step 2: Account Security
    if (target === 2) {
      if (!validateEmail(form.email)) nextErrors.email = 'Please enter a valid email address.'
      if (!validateIndianMobile(form.mobile)) {
        nextErrors.mobile = 'Please enter a valid 10-digit mobile number.'
      }
      if (!form.password || form.password.length < 8) {
        nextErrors.password = 'Password must be at least 8 characters long.'
      }
      if (form.password !== form.confirmPassword) {
        nextErrors.confirmPassword = 'Passwords do not match.'
      }
    }

    // Step 3: Review & Confirm
    if (target === 3) {
      if (!form.terms) nextErrors.terms = 'Please accept the terms of use.'
      if (!form.privacy) nextErrors.privacy = 'Please confirm the privacy policy.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  function next() {
    if (validateStep(step)) {
      setStep((prev) => Math.min(steps.length - 1, prev + 1))
    }
  }

  function prev() {
    setStep((prev) => Math.max(0, prev - 1))
  }

  async function submit(event) {
    event.preventDefault()
    if (!validateStep(3)) return

    setSubmitting(true)
    try {
      const sanitizedProfile = Object.entries(form).reduce((acc, [k, v]) => {
        if (['password', 'confirmPassword'].includes(k)) return acc
        acc[k] = typeof v === 'string' ? sanitizeInput(v) : v
        return acc
      }, {})

      const account = await registerDemoAccount({
        email: form.email,
        password: form.password,
        displayName: `${form.firstName} ${form.lastName}`,
        creatorType: form.creatorType,
        profile: sanitizedProfile,
      })

      navigate('/registration-success', { state: { account }, replace: true })
    } catch (error) {
      setErrors({
        email:
          error.message === 'DUPLICATE_ACCOUNT'
            ? 'An account with this email address already exists. Please log in instead.'
            : 'The account could not be created. Please try again.',
      })
      setStep(2)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="auth-page">
      <SEOHead
        title="Create Free Matrimonial Profile – ShubhSadi | Rishtey Jo Dil Se Judey"
        description="Register for a free matrimonial profile on ShubhSadi. Quick, simple, and comfortable registration designed for Indian brides, grooms, and parents."
        noindex={true}
      />

      <div className="container auth-grid">
        {/* Left Side: Brand & Family Trust Panel */}
        <aside className="auth-aside">
          <Link
            className="brand"
            to="/"
            aria-label="ShubhSadi home"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', textDecoration: 'none', marginBottom: '14px' }}
          >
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
            Simple, Respectful &amp; Blessed <em style={{ color: 'var(--color-primary)', fontStyle: 'italic' }}>Matrimony.</em>
          </h2>
          <p style={{ fontSize: '13.5px', color: '#555', margin: '0 0 16px', lineHeight: 1.5 }}>
            Create a profile in just 4 simple steps. You can complete family biodata and photograph details comfortably at any time.
          </p>

          <div
            className="auth-aside-image"
            style={{ borderRadius: 'var(--radius)', overflow: 'hidden', marginBlock: '12px 16px', border: '1px solid var(--color-champagne)', boxShadow: '0 4px 14px rgba(116,31,53,0.08)' }}
          >
            <img
              src="/images/families/parents-blessing.jpg"
              alt="Parents blessing bride and groom in traditional wedding"
              style={{ width: '100%', height: '190px', objectFit: 'cover', display: 'block' }}
            />
            <div style={{ background: '#FFF8E7', padding: '10px 14px', borderTop: '1px solid var(--color-champagne)' }}>
              <p style={{ margin: 0, fontStyle: 'italic', fontSize: '12px', color: 'var(--color-primary-dark)' }}>
                “Where parents, families and individuals find life partners with dignity and mutual respect.”
              </p>
            </div>
          </div>

          <div className="auth-trust-list" style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBlock: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
              <span>✓</span> <strong>100% Free Registration</strong>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
              <span>✓</span> <strong>Direct Contact Privacy Protection</strong>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
              <span>✓</span> <strong>Easy for Parents &amp; Elders to Navigate</strong>
            </div>
          </div>
        </aside>

        {/* Right Side: Registration Wizard */}
        <div className="auth-card register-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <p className="eyebrow" style={{ margin: 0 }}>
              Step {step + 1} of {steps.length} · {steps[step]}
            </p>
            <Link to="/login" style={{ fontSize: '13px', color: 'var(--color-primary)', fontWeight: '600', textDecoration: 'none' }}>
              Existing User? Login →
            </Link>
          </div>

          {/* Mode Switch Tabs: Login vs Register */}
          <div className="auth-mode-switch" role="tablist" aria-label="Account Options">
            <Link to="/login" className="auth-mode-tab" role="tab" aria-selected="false">
              <span className="auth-mode-icon" aria-hidden="true">🔑</span>
              <div>
                <strong>{t('common.login', 'Login')}</strong>
                <small>{t('auth.forExistingUsers', 'For existing accounts')}</small>
              </div>
            </Link>
            <div className="auth-mode-tab active" role="tab" aria-selected="true">
              <span className="auth-mode-icon" aria-hidden="true">✨</span>
              <div>
                <strong>{t('common.createProfile', 'Create New Profile')}</strong>
                <small>{t('auth.forNewUsers', 'Simple 4-Step Setup')}</small>
              </div>
            </div>
          </div>

          {/* Progress Indicator */}
          <nav className="register-stepper" aria-label="Registration steps" style={{ marginBlock: '16px 20px' }}>
            <ol style={{ display: 'flex', gap: '8px', listStyle: 'none', padding: 0, margin: 0 }}>
              {steps.map((label, index) => {
                const isCurrent = index === step
                const isComplete = index < step
                return (
                  <li
                    key={label}
                    style={{
                      flex: 1,
                      height: '6px',
                      borderRadius: '3px',
                      background: isComplete ? 'var(--color-primary)' : isCurrent ? 'var(--color-champagne)' : '#E9DCC3',
                      transition: 'background 0.3s ease',
                    }}
                    title={label}
                  />
                )
              })}
            </ol>
          </nav>

          <form onSubmit={submit} noValidate>
            {/* STEP 0: Basic Details */}
            {step === 0 && (
              <div className="register-step-pane">
                <h2 style={{ fontSize: '20px', color: 'var(--color-primary-dark)', margin: '0 0 16px' }}>
                  Basic Profile Details
                </h2>

                <SelectField
                  label="This profile is being created for:"
                  name="creatorType"
                  choices={options.creatorType}
                  form={form}
                  setForm={setForm}
                  error={errors.creatorType}
                />

                <div className="form-grid-2">
                  <SelectField
                    label="Candidate Gender"
                    name="gender"
                    choices={options.gender}
                    form={form}
                    setForm={setForm}
                    error={errors.gender}
                  />
                  <SelectField
                    label="Marital Status"
                    name="maritalStatus"
                    choices={options.maritalStatus}
                    form={form}
                    setForm={setForm}
                    error={errors.maritalStatus}
                  />
                </div>

                <div className="form-grid-2">
                  <Field
                    label="First Name"
                    name="firstName"
                    form={form}
                    setForm={setForm}
                    error={errors.firstName}
                    placeholder="e.g. Pooja"
                  />
                  <Field
                    label="Last Name"
                    name="lastName"
                    form={form}
                    setForm={setForm}
                    error={errors.lastName}
                    placeholder="e.g. Sharma"
                  />
                </div>

                <Field
                  label="Date of Birth"
                  name="dob"
                  type="date"
                  form={form}
                  setForm={setForm}
                  error={errors.dob}
                />

                <div style={{ marginTop: '14px', textAlign: 'right' }}>
                  <button
                    type="button"
                    onClick={handleAutoFillTest}
                    className="button button-light button-small"
                    style={{ fontSize: '12px' }}
                  >
                    ⚡ Fill Sample Details (Demo)
                  </button>
                </div>
              </div>
            )}

            {/* STEP 1: Background & Location */}
            {step === 1 && (
              <div className="register-step-pane">
                <h2 style={{ fontSize: '20px', color: 'var(--color-primary-dark)', margin: '0 0 16px' }}>
                  Cultural Background &amp; Location
                </h2>

                <div className="form-grid-2">
                  <SelectField
                    label="Religion"
                    name="religion"
                    choices={dynamicOptions.religion}
                    form={form}
                    setForm={setForm}
                    error={errors.religion}
                  />
                  <SelectField
                    label="Mother Tongue"
                    name="motherTongue"
                    choices={options.motherTongue}
                    form={form}
                    setForm={setForm}
                    error={errors.motherTongue}
                  />
                </div>

                <div className="form-grid-2">
                  <SelectField
                    label="Current State"
                    name="state"
                    choices={options.state}
                    form={form}
                    setForm={setForm}
                    error={errors.state}
                  />
                  <Field
                    label="Current City"
                    name="city"
                    form={form}
                    setForm={setForm}
                    error={errors.city}
                    placeholder="e.g. Mumbai, Pune, Delhi"
                  />
                </div>

                <div className="form-grid-2">
                  <SelectField
                    label="Highest Qualification"
                    name="qualification"
                    choices={options.qualification}
                    form={form}
                    setForm={setForm}
                    error={errors.qualification}
                  />
                  <SelectField
                    label="Profession / Occupation"
                    name="profession"
                    choices={options.profession}
                    form={form}
                    setForm={setForm}
                    error={errors.profession}
                  />
                </div>
              </div>
            )}

            {/* STEP 2: Account Security */}
            {step === 2 && (
              <div className="register-step-pane">
                <h2 style={{ fontSize: '20px', color: 'var(--color-primary-dark)', margin: '0 0 16px' }}>
                  Account Login &amp; Contact Credentials
                </h2>

                <Field
                  label="Email Address"
                  name="email"
                  type="email"
                  form={form}
                  setForm={setForm}
                  error={errors.email}
                  placeholder="e.g. pooja.sharma@example.com"
                />

                <Field
                  label="10-Digit Mobile Number"
                  name="mobile"
                  type="tel"
                  form={form}
                  setForm={setForm}
                  error={errors.mobile}
                  placeholder="e.g. 9876543210"
                />

                <div className="form-grid-2">
                  <Field
                    label="Password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    form={form}
                    setForm={setForm}
                    error={errors.password}
                    placeholder="At least 8 characters"
                  />
                  <Field
                    label="Confirm Password"
                    name="confirmPassword"
                    type={showPassword ? 'text' : 'password'}
                    form={form}
                    setForm={setForm}
                    error={errors.confirmPassword}
                    placeholder="Repeat password"
                  />
                </div>

                <div style={{ marginTop: '8px' }}>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ background: 'none', border: 'none', color: 'var(--color-primary)', fontSize: '13px', cursor: 'pointer', padding: 0 }}
                  >
                    {showPassword ? '🙈 Hide passwords' : '👁️ Show passwords'}
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Review & Confirmation */}
            {step === 3 && (
              <div className="register-step-pane">
                <h2 style={{ fontSize: '20px', color: 'var(--color-primary-dark)', margin: '0 0 16px' }}>
                  Review &amp; Create Profile
                </h2>

                <div
                  className="registration-summary-card"
                  style={{ background: '#FFFDF8', border: '1px solid var(--color-champagne)', borderRadius: '10px', padding: '16px', marginBottom: '20px' }}
                >
                  <p style={{ margin: '0 0 10px', fontWeight: 700, color: 'var(--color-primary-dark)' }}>
                    {form.firstName} {form.lastName} ({form.gender})
                  </p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '8px', fontSize: '13px', color: '#555' }}>
                    <div><strong>Created For:</strong> {form.creatorType}</div>
                    <div><strong>Marital Status:</strong> {form.maritalStatus}</div>
                    <div><strong>Religion:</strong> {form.religion}</div>
                    <div><strong>Mother Tongue:</strong> {form.motherTongue}</div>
                    <div><strong>Location:</strong> {form.city}, {form.state}</div>
                    <div><strong>Qualification:</strong> {form.qualification}</div>
                    <div><strong>Profession:</strong> {form.profession}</div>
                    <div><strong>Email:</strong> {form.email}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', color: '#444', marginBottom: '20px' }}>
                  <label className="check-label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <input
                      type="checkbox"
                      checked={form.terms}
                      onChange={(e) => setForm({ ...form, terms: e.target.checked })}
                    />
                    <span>I accept the ShubhSadi Terms of Use and Community Guidelines.</span>
                  </label>
                  {errors.terms && <span className="field-error">{errors.terms}</span>}

                  <label className="check-label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <input
                      type="checkbox"
                      checked={form.privacy}
                      onChange={(e) => setForm({ ...form, privacy: e.target.checked })}
                    />
                    <span>I acknowledge the ShubhSadi privacy policy and member conduct pledge.</span>
                  </label>
                  {errors.privacy && <span className="field-error">{errors.privacy}</span>}
                </div>
              </div>
            )}

            {/* Stepper Navigation Buttons */}
            <div className="button-row" style={{ marginTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              {step > 0 ? (
                <button type="button" className="button button-outline" onClick={prev}>
                  ← Back
                </button>
              ) : (
                <Link to="/login" className="button button-light" style={{ fontSize: '13px' }}>
                  Cancel
                </Link>
              )}

              {step < steps.length - 1 ? (
                <button type="button" className="button button-primary" onClick={next}>
                  Continue to {steps[step + 1]} →
                </button>
              ) : (
                <button
                  type="submit"
                  className="button button-primary"
                  disabled={submitting}
                  style={{ backgroundColor: 'var(--color-primary)', fontWeight: 700 }}
                >
                  {submitting ? 'Creating Profile…' : 'Complete & Create Free Profile ✓'}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
