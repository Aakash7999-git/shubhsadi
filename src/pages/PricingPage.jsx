import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../context/AuthContext'
import { comparisonFeatures, getPlan, membershipPlans } from '../data/membershipPlans'
import { getMembership, getRemainingDays, subscribe } from '../services/membershipService'
import SEOHead from '../components/common/SEOHead'
import PageHeader from '../components/layout/PageHeader'

export default function PricingPage() {
  const { t } = useTranslation()
  const { account } = useAuth()
  const [selected, setSelected] = useState(null)
  const [notice, setNotice] = useState('')

  const membership = account ? getMembership(account.id) : null
  const current = membership && getPlan(membership.planId)

  function confirmPlan() {
    if (!account) return
    subscribe(account.id, selected.id)
    setNotice(
      `${selected.name} is now active in this browser demo. No real payment was processed.`
    )
    setSelected(null)
  }

  const structuredData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://shubhsadi.com/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Membership Plans',
          item: 'https://shubhsadi.com/pricing',
        },
      ],
    }),
    []
  )

  return (
    <section className="pricing-page">
      <SEOHead
        title="Membership Plans &amp; Benefits | ShubhSadi Matrimony"
        description="Explore transparent membership plans: Free, Silver, Gold and Platinum. Designed to give every family flexibility and thoughtful value."
        canonical="https://shubhsadi.com/pricing"
        structuredData={structuredData}
      />

      <div className="container">
        <PageHeader
          breadcrumbs={[
            { label: t('common.home', 'Home'), to: '/' },
            { label: t('common.membership', 'Membership Plans') },
          ]}
          eyebrow={t('common.membership', 'Thoughtfully Designed Membership')}
          title={t('pricing.title', 'Choose the pace that feels right.')}
          subtitle={t('pricing.subtitle', 'Experience premium matchmaking features with complete pricing transparency. In this demonstration, all plan upgrades are fully simulated without real payments.')}
        >
          {account && current && (
            <div className="prototype-notice" style={{ marginTop: '16px', maxWidth: '640px' }}>
              <strong>{t('pricing.currentPlan', 'Your Active Demonstration Plan')}</strong>
              <p>
                Currently on: <strong>{current.name}</strong>
                {membership.status === 'active' &&
                  ` · ${getRemainingDays(membership)} ${t('dashboard.daysRemaining', 'days remaining in demo')}`}
              </p>
            </div>
          )}
        </PageHeader>

        {notice && (
          <p className="profile-notice" role="status">
            {notice}
          </p>
        )}

        <div className="plan-grid">
          {membershipPlans.map((plan) => (
            <article
              className={`plan-card${plan.id === 'gold' ? ' recommended' : ''}`}
              key={plan.id}
            >
              {plan.id === 'gold' && <span className="plan-badge">Most Popular</span>}
              <p className="eyebrow">{plan.name}</p>
              <h2>
                {plan.price ? `₹${plan.price.toLocaleString('en-IN')}` : '₹0'}{' '}
                <small>{plan.durationMonths ? `/ ${plan.durationMonths} months` : 'Free forever'}</small>
              </h2>
              <p>{plan.description}</p>
              <ul>
                {plan.benefits.map((benefit) => (
                  <li key={benefit}>✓ {benefit}</li>
                ))}
              </ul>
              {account ? (
                <button
                  className="button button-primary"
                  type="button"
                  onClick={() => setSelected(plan)}
                >
                  {membership?.planId === plan.id ? 'Renew / Maintain Plan' : `${t('pricing.choosePlan', 'Choose')} ${plan.name}`}
                </button>
              ) : (
                <Link className="button button-primary" to="/login">
                  {t('common.login', 'Sign in to choose')}
                </Link>
              )}
            </article>
          ))}
        </div>

        <section className="comparison-panel">
          <p className="eyebrow">Detailed Comparison</p>
          <h2>Compare membership benefits at a glance</h2>
          <div className="comparison-table">
            <div className="comparison-row comparison-head">
              <strong>Feature / Entitlement</strong>
              {membershipPlans.map((plan) => (
                <strong key={plan.id}>{plan.name}</strong>
              ))}
            </div>
            {comparisonFeatures.map(([label, entitlement]) => (
              <div className="comparison-row" key={entitlement}>
                <span>{label}</span>
                {membershipPlans.map((plan) => (
                  <span key={plan.id}>
                    {plan.entitlements.includes(entitlement) ? 'Included ✓' : '—'}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        <div className="pricing-faq">
          <h2>Frequently Asked Questions About Membership</h2>
          <p>
            <strong>Is this a real subscription charge?</strong> No. This is a local browser prototype. No credit card, debit card, UPI or OTP information is ever asked or recorded.
          </p>
          <p>
            <strong>What happens when a demonstration plan expires?</strong> The simulated service automatically returns the account to the Free tier without any penalty.
          </p>
          <p>
            <strong>Can I upgrade or downgrade anytime?</strong> Yes, you can simulate changing plans at any time from this pricing page or your user dashboard.
          </p>
        </div>
      </div>

      {selected && (
        <div className="modal-backdrop" role="presentation" onClick={() => setSelected(null)}>
          <div
            className="confirm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="plan-confirm-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close dialog"
            >
              ×
            </button>
            <p className="eyebrow">Simulated Plan Activation</p>
            <h2 id="plan-confirm-title">Activate {selected.name} Plan</h2>
            <p>
              ₹{selected.price.toLocaleString('en-IN')} ·{' '}
              {selected.durationMonths ? `${selected.durationMonths} months demonstration duration` : 'No expiry'}
            </p>
            <div className="prototype-notice">
              <strong>Prototype Notice</strong>
              <p>Demo Subscription – No Real Payment Processed. No banking details will be collected.</p>
            </div>
            <button className="button button-primary" type="submit" onClick={confirmPlan}>
              Confirm simulated activation
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
