import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import SEOHead from '../components/common/SEOHead'
import { sanitizeInput } from '../utils/security'
import PageHeader from '../components/layout/PageHeader'
import { addContactEnquiry } from '../services/adminDemoService'

export default function ContactPage() {
  const { t } = useTranslation()
  const [form, setForm] = useState({
    name: '',
    relationship: 'Self',
    contact: '',
    topic: 'General Inquiry',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const sanitizedName = sanitizeInput(form.name)
    const sanitizedContact = sanitizeInput(form.contact)
    const sanitizedMessage = sanitizeInput(form.message)

    if (!sanitizedName || !sanitizedContact || !sanitizedMessage) {
      setError('Please fill in your name, contact number/email, and query message.')
      return
    }

    addContactEnquiry({
      name: sanitizedName,
      relationship: form.relationship,
      contact: sanitizedContact,
      topic: form.topic,
      message: sanitizedMessage,
    })

    setError('')
    setSubmitted(true)
  }

  return (
    <div className="contact-page">
      <SEOHead
        title="Contact Us – Family Helpline & Support | ShubhSadi"
        description="Get in touch with ShubhSadi's dedicated family helpline. We guide parents, guardians, and brides and grooms with care and patience."
        canonical="https://shubhsadi.com/contact"
      />

      <div className="container">
        <PageHeader
          breadcrumbs={[
            { label: t('common.home', 'Home'), to: '/' },
            { label: t('common.contactUs', 'Contact Us') },
          ]}
          eyebrow={`✦ ${t('common.helpline', 'Family Helpline & Assistance')}`}
          title={t('contact.title', 'We are here to help your family.')}
          subtitle={t('contact.subtitle', 'Whether you need help creating a biodata, understanding privacy settings, or finding suitable matches for your son, daughter, or yourself — our team is ready to guide you in simple, comfortable language.')}
        />

        <div className="contact-grid">
          {/* Contact Details Card */}
          <aside className="contact-info-card">
            <div className="info-block">
              <span className="info-icon" aria-hidden="true">☎</span>
              <div>
                <h3>{t('contact.phoneHeading', 'Phone & WhatsApp Helpline')}</h3>
                <p><strong>+91 98765 43210</strong></p>
                <small>{t('contact.phoneSub', 'Monday to Saturday, 9:30 AM – 6:30 PM IST')}</small>
              </div>
            </div>

            <div className="info-block">
              <span className="info-icon" aria-hidden="true">✉</span>
              <div>
                <h3>{t('contact.emailHeading', 'Email Support')}</h3>
                <p><strong>help@shubhsadi.com</strong></p>
                <small>{t('contact.emailSub', 'We typically respond within 24 business hours')}</small>
              </div>
            </div>

            <div className="info-block">
              <span className="info-icon" aria-hidden="true">⌂</span>
              <div>
                <h3>Head Office &amp; Operations</h3>
                <p>
                  ShubhSadi Matrimony Care<br />
                  Bandra Kurla Complex (BKC)<br />
                  Mumbai, Maharashtra 400051, India
                </p>
              </div>
            </div>

            <div className="prototype-notice" style={{ marginTop: '24px' }}>
              <strong>Family Assistance Note</strong>
              <p>
                Parents who prefer telephone or WhatsApp assistance are warmly welcome to contact our matrimonial guide desk.
              </p>
            </div>
          </aside>

          {/* Contact Form */}
          <main className="contact-form-panel">
            {submitted ? (
              <div className="contact-success" role="status">
                <span className="success-icon" aria-hidden="true">✓</span>
                <h2>Thank You, {form.name}!</h2>
                <p>
                  Your message has been received locally in this demonstration platform. In a production environment, our family advisor would reach out to you within 24 hours.
                </p>
                <div className="button-row" style={{ marginTop: '24px' }}>
                  <button
                    className="button button-primary"
                    type="button"
                    onClick={() => {
                      setSubmitted(false)
                      setForm({ name: '', relationship: 'Self', contact: '', topic: 'General Inquiry', message: '' })
                    }}
                  >
                    Send Another Message
                  </button>
                  <Link className="button button-outline" to="/">
                    {t('common.returnHome', 'Return to Home')}
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h2>{t('contact.formTitle', 'Send Us a Message')}</h2>
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: '20px', fontSize: '14.5px' }}>
                  {t('contact.subtitle', 'Fill in this simple form and we will gladly answer your questions.')}
                </p>

                {error && (
                  <p className="profile-notice" role="alert" style={{ marginBottom: '16px' }}>
                    {error}
                  </p>
                )}

                <div className="form-group">
                  <label htmlFor="contact-name">
                    {t('contact.nameLabel', 'Your Full Name')} <span className="required-star">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Ramesh Chandra Sharma"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contact-rel">
                      {t('auth.profileFor', 'Creating Profile For')}
                    </label>
                    <select
                      id="contact-rel"
                      value={form.relationship}
                      onChange={(e) => setForm({ ...form, relationship: e.target.value })}
                    >
                      <option value="Self">{t('auth.self', 'Myself (Self)')}</option>
                      <option value="Son">{t('auth.son', 'My Son')}</option>
                      <option value="Daughter">{t('auth.daughter', 'My Daughter')}</option>
                      <option value="Brother">{t('auth.brother', 'My Brother')}</option>
                      <option value="Sister">{t('auth.sister', 'My Sister')}</option>
                      <option value="Relative/Friend">{t('auth.friend', 'Relative or Friend')}</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-detail">
                      {t('contact.emailLabel', 'Mobile Number or Email')} <span className="required-star">*</span>
                    </label>
                    <input
                      id="contact-detail"
                      type="text"
                      required
                      value={form.contact}
                      onChange={(e) => setForm({ ...form, contact: e.target.value })}
                      placeholder="e.g. +91 98765 00000 or email@domain.com"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-topic">
                    {t('contact.subjectLabel', 'What can we help you with?')}
                  </label>
                  <select
                    id="contact-topic"
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  >
                    <option value="General Inquiry">General Inquiry about ShubhSadi</option>
                    <option value="Help Creating Biodata">Help Creating or Editing Biodata</option>
                    <option value="Privacy & Photo Security">Privacy, Photo &amp; Contact Safety</option>
                    <option value="Finding Matches">Help Finding Matches in My Community</option>
                    <option value="Membership Plans">Questions about Membership Plans</option>
                    <option value="Foundation Initiative">ShubhSadi Foundation Inquiries</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message">
                    {t('contact.messageLabel', 'Your Message or Question')} <span className="required-star">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Write your question here in simple English or your mother tongue..."
                  />
                </div>

                <div className="button-row" style={{ marginTop: '20px' }}>
                  <button className="button button-primary" type="submit">
                    {t('contact.submitBtn', 'Send Message')} <span aria-hidden="true">→</span>
                  </button>
                  <Link className="button button-light" to="/">
                    {t('common.returnHome', 'Back to Home')}
                  </Link>
                </div>
              </form>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

