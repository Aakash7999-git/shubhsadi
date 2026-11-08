import { useLocation, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

/**
 * Global Floating Donate Button
 * Positioned fixed at the top-right of the viewport below the sticky header.
 * Provides easy, omnipresent access to ShubhSadi's social welfare mission
 * without cluttering the primary navigation bar.
 */
export default function FloatingDonateButton() {
  const { t } = useTranslation()
  const location = useLocation()

  // Suppress when user is already on the donation / foundation pages, print preview, or admin console
  const isDonationPage =
    location.pathname === '/donate' ||
    location.pathname === '/foundation-support' ||
    location.pathname === '/foundation'
  const isPrintPage = location.pathname === '/profile/print'
  const isAdminPage = location.pathname.startsWith('/admin')

  if (isDonationPage || isPrintPage || isAdminPage) {
    return null
  }

  return (
    <aside className="global-floating-donate-wrapper" aria-label="Social Mission Voluntary Contribution">
      <Link
        to="/donate"
        className="global-floating-donate-btn"
        aria-label={t('donation.supportOurMission', 'Support Our Mission – Voluntary Donations')}
        title={t('donation.supportOurMission', 'Support Our Mission – Voluntary Donations')}
      >
        <span className="floating-donate-icon" aria-hidden="true">♥</span>
        <span className="floating-donate-label-desktop">
          {t('donation.supportOurMission', 'Support Our Mission')}
        </span>
        <span className="floating-donate-label-mobile">
          {t('donation.donateNav', 'Donate')}
        </span>
      </Link>
    </aside>
  )
}

