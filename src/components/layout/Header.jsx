import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../../context/AuthContext'
import { getProfile } from '../../utils/profileStore'
import LanguageSelector from '../common/LanguageSelector'

export default function Header() {
  const { t } = useTranslation()
  const { account, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dismissAnnouncement, setDismissAnnouncement] = useState(false)
  const userMenuRef = useRef(null)

  const appearance = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('shubhsadi_appearance_v1') || '{}')
    } catch {
      return {}
    }
  }, [])

  const profile = account ? getProfile(account) : null
  const displayName = profile?.firstName || account?.displayName?.split(' ')[0] || 'Member'
  const fullDisplayName = profile?.firstName
    ? `${profile.firstName} ${profile.lastName || ''}`.trim()
    : account?.displayName || displayName
  const userInitial = (displayName || 'Member').trim().slice(0, 1).toUpperCase() || 'U'

  const publicNav = useMemo(
    () => [
      ['/', t('nav.home', 'Home')],
      ['/matches', t('nav.findMatches', 'Find Matches')],
      ['/how-it-works', t('nav.howItWorks', 'How It Works')],
      ['/pricing', t('nav.membership', 'Membership')],
      ['/about', t('nav.aboutUs', 'About Us')],
      ['/contact', t('nav.contactUs', 'Contact Us')],
    ],
    [t]
  )

  // Note: Messages link removed from primary nav to keep navbar clean & uncluttered
  const authNav = useMemo(
    () => [
      ['/', t('nav.home', 'Home')],
      ['/matches', t('nav.findMatches', 'Find Matches')],
      ['/dashboard', t('nav.myDashboard', 'My Dashboard')],
      ['/profile', t('nav.myBiodata', 'My Biodata')],
      ['/pricing', t('nav.membership', 'Membership')],
      ['/contact', t('nav.contactUs', 'Contact Us')],
    ],
    [t]
  )

  // Handle scroll & body class
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', handleScroll, { passive: true })
    document.body.classList.toggle('menu-is-open', menuOpen)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      document.body.classList.remove('menu-is-open')
    }
  }, [menuOpen])

  // Handle closing menus on click outside & Escape key
  useEffect(() => {
    function handleClickOutside(event) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false)
      }
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setUserMenuOpen(false)
        setMenuOpen(false)
      }
    }

    if (userMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [userMenuOpen])

  // Close menus on route change
  useEffect(() => {
    setUserMenuOpen(false)
    setMenuOpen(false)
  }, [location.pathname])

  function handleLogout() {
    setUserMenuOpen(false)
    setMenuOpen(false)
    logout()
    navigate('/')
  }

  const navItems = isAuthenticated ? authNav : publicNav

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      {appearance.showAnnouncement && appearance.announcement && !dismissAnnouncement && (
        <div className="top-announcement-bar">
          <div className="container">
            <span>✦ {appearance.announcement}</span>
            <button
              type="button"
              onClick={() => setDismissAnnouncement(true)}
              aria-label="Dismiss announcement"
            >
              ×
            </button>
          </div>
        </div>
      )}
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container header-inner">
          <Link
            className="brand"
            to="/"
            onClick={() => {
              setMenuOpen(false)
              setUserMenuOpen(false)
            }}
            aria-label="ShubhSadi homepage"
          >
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

          {/* Mobile Right Controls: Avatar (if authenticated) + Menu Toggle */}
          <div className="mobile-header-controls">
            {isAuthenticated && (
              <button
                type="button"
                className="nav-avatar-btn mobile-bar-avatar"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={`Open profile menu for ${fullDisplayName}`}
                title={fullDisplayName}
              >
                <span className="avatar-letter">{userInitial}</span>
              </button>
            )}

            <button
              className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            >
              <span /> <span /> <span />
            </button>
          </div>

          {menuOpen && (
            <button
              className="nav-overlay"
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation overlay"
            />
          )}

          <nav
            id="primary-navigation"
            className={`primary-nav${menuOpen ? ' is-open' : ''}`}
            aria-label="Primary navigation"
          >
            {/* Mobile Drawer User Card (shown only on mobile when logged in) */}
            {menuOpen && isAuthenticated && (
              <div className="mobile-drawer-user-card">
                <div className="user-menu-avatar-large">
                  <span>{userInitial}</span>
                </div>
                <div className="user-menu-info">
                  <strong className="user-menu-name">{fullDisplayName}</strong>
                  <small className="user-menu-role">
                    {profile?.profileId ? `ID: ${profile.profileId}` : account?.email || 'Member'}
                  </small>
                </div>
              </div>
            )}

            {navItems.map(([path, label]) => (
              <NavLink
                key={path}
                to={path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                {label}
              </NavLink>
            ))}

            <span className="nav-actions">
              {/* Language Selector with Clear "Language:" Prefix Label */}
              <LanguageSelector />

              {/* Authentication Controls: Profile Avatar (Logged In) OR Login/Register Button (Logged Out) */}
              {isAuthenticated ? (
                <div className="header-user-dropdown-wrap" ref={userMenuRef}>
                  <button
                    type="button"
                    className={`nav-avatar-btn${userMenuOpen ? ' is-active' : ''}`}
                    onClick={() => setUserMenuOpen((prev) => !prev)}
                    aria-expanded={userMenuOpen}
                    aria-haspopup="menu"
                    aria-label={`Open account menu for ${fullDisplayName}`}
                    title={`${fullDisplayName} – Account Menu`}
                  >
                    <span className="avatar-letter">{userInitial}</span>
                  </button>

                  {userMenuOpen && (
                    <div className="header-user-menu" role="menu" aria-label="User Account Menu">
                      <div className="user-menu-header">
                        <div className="user-menu-avatar-large">
                          <span>{userInitial}</span>
                        </div>
                        <div className="user-menu-info">
                          <strong className="user-menu-name">{fullDisplayName}</strong>
                          <small className="user-menu-role">
                            {profile?.profileId ? `ID: ${profile.profileId}` : account?.email || 'Member'}
                          </small>
                        </div>
                      </div>

                      <div className="user-menu-divider" />

                      <div className="user-menu-links">
                        <Link
                          to="/profile"
                          className="user-menu-item"
                          role="menuitem"
                          onClick={() => {
                            setUserMenuOpen(false)
                            setMenuOpen(false)
                          }}
                        >
                          <span className="menu-item-icon" aria-hidden="true">👤</span>
                          <span>{t('nav.myBiodata', 'My Profile')}</span>
                        </Link>
                        <Link
                          to="/dashboard"
                          className="user-menu-item"
                          role="menuitem"
                          onClick={() => {
                            setUserMenuOpen(false)
                            setMenuOpen(false)
                          }}
                        >
                          <span className="menu-item-icon" aria-hidden="true">📊</span>
                          <span>{t('nav.myDashboard', 'Dashboard')}</span>
                        </Link>
                        <Link
                          to="/dashboard/messages"
                          className="user-menu-item"
                          role="menuitem"
                          onClick={() => {
                            setUserMenuOpen(false)
                            setMenuOpen(false)
                          }}
                        >
                          <span className="menu-item-icon" aria-hidden="true">💬</span>
                          <span>{t('nav.messages', 'Messages')}</span>
                        </Link>
                        <Link
                          to="/account"
                          className="user-menu-item"
                          role="menuitem"
                          onClick={() => {
                            setUserMenuOpen(false)
                            setMenuOpen(false)
                          }}
                        >
                          <span className="menu-item-icon" aria-hidden="true">⚙️</span>
                          <span>{t('common.accountSettings', 'Account Settings')}</span>
                        </Link>
                      </div>

                      <div className="user-menu-divider" />

                      <button
                        type="button"
                        className="user-menu-item user-menu-logout"
                        role="menuitem"
                        onClick={handleLogout}
                      >
                        <span className="menu-item-icon" aria-hidden="true">🚪</span>
                        <span>{t('common.logout', 'Logout')}</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  className="button button-primary button-small header-auth-btn"
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="auth-btn-icon" aria-hidden="true">👤</span>
                  <span>{t('common.loginRegister', 'Login / Register')}</span>
                </Link>
              )}
            </span>

            {/* Mobile Drawer Logout & Secondary Links when Menu is Open */}
            {menuOpen && isAuthenticated && (
              <div className="mobile-drawer-auth-actions">
                <Link
                  to="/dashboard/messages"
                  className="mobile-drawer-action-btn"
                  onClick={() => setMenuOpen(false)}
                >
                  💬 {t('nav.messages', 'Messages')}
                </Link>
                <Link
                  to="/account"
                  className="mobile-drawer-action-btn"
                  onClick={() => setMenuOpen(false)}
                >
                  ⚙️ {t('common.accountSettings', 'Account Settings')}
                </Link>
                <button
                  type="button"
                  className="mobile-drawer-logout-btn"
                  onClick={handleLogout}
                >
                  🚪 {t('common.logout', 'Logout')}
                </button>
              </div>
            )}

            {/* Mobile language selector inside the menu drawer only */}
            {menuOpen && (
              <div className="mobile-drawer-lang-section">
                <LanguageSelector isMobile={true} onSelect={() => setMenuOpen(false)} />
              </div>
            )}
          </nav>
        </div>
      </header>
    </>
  )
}
