import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()

  const columns = [
    [
      t('footer.company', 'Company'),
      [
        [t('common.aboutUs', 'About ShubhSadi'), '/about'],
        [t('common.howItWorks', 'How It Works'), '/how-it-works'],
        [t('footer.foundation', 'Our Foundation'), '/foundation'],
        [t('home.stories.eyebrow', 'Community Stories'), '/community'],
      ],
    ],
    [
      t('footer.discovery', 'Matrimonial Discovery'),
      [
        [t('home.categories.bridesTitle', 'Search Brides'), '/search-brides'],
        [t('home.categories.groomsTitle', 'Search Grooms'), '/search-grooms'],
        [t('common.findMatches', 'Browse Matches'), '/matches'],
        [t('common.membership', 'Membership Plans'), '/pricing'],
      ],
    ],
    [
      t('donation.supportOurMission', 'Support Our Mission'),
      [
        [t('donation.donateNow', 'Donate Now (UPI QR)'), '/donate'],
        [t('donation.supportDaughters', 'Support Daughters\' Marriages'), '/donate'],
        [t('donation.bankDetailsTitle', 'Bank Transfer Details'), '/donate'],
        [t('donation.transparencyEyebrow', 'Transparency & Trust'), '/donate#transparency'],
        [t('footer.foundation', 'Our Social Initiative'), '/foundation'],
      ],
    ],
    [
      t('footer.help', 'Help & Guidelines'),
      [
        [t('common.contactUs', 'Family Helpline & Contact'), '/contact'],
        [t('home.faq.eyebrow', 'Frequently Asked Questions'), '/#faq'],
        [t('home.whyChoose.point5Title', 'Privacy & Data Safety'), '/about'],
        [t('footer.help', 'Community Guidelines'), '/community'],
        [t('common.accountSettings', 'Demo Admin Operations'), '/admin/login'],
      ],
    ],
  ]

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link className="brand brand-light" to="/" aria-label="ShubhSadi homepage">
            <img
              src="/images/branding/shubhsadi-logo.png"
              alt="ShubhSadi Emblem"
              className="brand-logo-img"
            />
            <span>
              <strong>ShubhSadi</strong>
              <small>{t('common.tagline', 'Rishtey Jo Dil Se Judey')}</small>
            </span>
          </Link>
          <p>
            {t('home.hero.description', 'A warm, dignified Indian matrimonial platform celebrating tradition, genuine family values, and thoughtful beginnings.')}
          </p>
          <span className="footer-note">
            {t('common.demoNotice', 'Frontend-only demonstration · Browser-local prototype · No live data transmission, payment processing or server administration.')}
          </span>
        </div>

        {columns.map(([title, links]) => (
          <div key={title}>
            <h3>{title}</h3>
            {links.map(([label, path]) => (
              <Link key={label} to={path}>
                {label}
              </Link>
            ))}
          </div>
        ))}
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} ShubhSadi. {t('footer.copyright', 'All rights reserved. Traditional Matrimony with Heart.')}</span>
        <span>{t('common.tagline', 'Rishtey Jo Dil Se Judey')} · Haldi &amp; Burgundy Edition</span>
      </div>
    </footer>
  )
}
