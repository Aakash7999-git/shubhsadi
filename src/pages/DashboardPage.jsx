import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../context/AuthContext'
import { demoProfiles } from '../data/demoProfiles'
import { calculateCompatibility, filterProfiles, sortProfiles } from '../services/matchmaking'
import { getProfile, calculateCompleteness } from '../utils/profileStore'
import { getShortlist, toggleShortlist } from '../utils/searchStore'
import {
  addNotification,
  getActivity,
  getBlocked,
  getInterests,
  getNotifications,
  getViewed,
  seedDemoVisitors,
  sendInterest,
  toggleBlocked,
  updateInterest,
  updateNotification,
  withdrawInterest,
} from '../utils/dashboardStore'
import { getMembership, getMembershipHistory, getRemainingDays } from '../services/membershipService'
import { getPlan } from '../data/membershipPlans'
import SEOHead from '../components/common/SEOHead'

const menu = [
  ['/dashboard', 'dashboard.overview', 'Overview'],
  ['/profile', 'nav.myBiodata', 'My Profile'],
  ['/dashboard/recommended', 'dashboard.recommended', 'Find Matches'],
  ['/dashboard/interests', 'dashboard.interests', 'Interests & Requests'],
  ['/dashboard/shortlist', 'dashboard.shortlist', 'My Shortlist'],
  ['/dashboard/messages', 'dashboard.messages', 'Messages'],
  ['/dashboard/notifications', 'dashboard.notifications', 'Notifications'],
  ['/dashboard/membership', 'dashboard.membership', 'Membership Plan'],
  ['/dashboard/blocked', 'dashboard.blocked', 'Blocked Profiles'],
  ['/account', 'common.accountSettings', 'Account Settings'],
]

export default function DashboardPage() {
  const { t } = useTranslation()
  const { account } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const profile = getProfile(account)
  const [refresh, setRefresh] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [message, setMessage] = useState('')

  const completeness = calculateCompleteness(profile)
  const shortlist = getShortlist(account.id)
  const blocked = getBlocked(account.id)
  const interests = getInterests(profile.profileId)
  const notifications = getNotifications(profile.profileId)
  const activities = getActivity(profile.profileId)
  const viewed = getViewed(profile.profileId)

  const refreshPage = (text) => {
    setMessage(text)
    setRefresh((val) => val + 1)
  }

  const currentTab = menu.find(([path]) => location.pathname === path)
  const title = currentTab ? t(currentTab[1], currentTab[2]) : t('dashboard.title', 'Dashboard Overview')

  return (
    <section className="dashboard-page">
      <SEOHead
        title={`${title} – User Dashboard | ShubhSadi`}
        description="Manage your matrimonial profile, recommendations, interests and notifications."
        noindex={true}
      />

      <div className="container dashboard-layout">
        <aside className={`dashboard-sidebar${mobileOpen ? ' open' : ''}`}>
          <Link to="/" className="dashboard-brand" style={{ textDecoration: 'none' }}>
            <img
              src="/images/branding/shubhsadi-logo.png"
              alt="ShubhSadi Emblem"
              className="brand-logo-img"
            />
            <strong>ShubhSadi</strong>
          </Link>
          <p className="eyebrow">{t('dashboard.title', 'Matrimonial Dashboard')}</p>
          <nav>
            {menu.map(([path, key, label]) => (
              <Link
                className={location.pathname === path ? 'active' : ''}
                key={path}
                to={path}
                onClick={() => setMobileOpen(false)}
              >
                {t(key, label)}
                {key === 'dashboard.notifications' &&
                  notifications.filter((item) => !item.read).length > 0 && (
                    <b>{notifications.filter((item) => !item.read).length}</b>
                  )}
              </Link>
            ))}
          </nav>
          <Link className="dashboard-home-link" to="/">
            {t('common.returnHome', '← Back to ShubhSadi website')}
          </Link>
        </aside>

        <main className="dashboard-main">
          <div className="dashboard-topbar">
            <button
              className="dashboard-menu-toggle"
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              ☰ <span>Portal Menu</span>
            </button>
            <div>
              <p className="eyebrow">Local Demonstration Dashboard</p>
              <h1>{title}</h1>
            </div>
            <div className="dashboard-user">
              <span>{profile.firstName?.slice(0, 1) || 'S'}</span>
              <strong>{profile.firstName || account.displayName}</strong>
            </div>
          </div>

          {message && (
            <p className="profile-notice" role="status">
              {message}
            </p>
          )}

          {location.pathname === '/dashboard' && (
            <Overview
              profile={profile}
              completeness={completeness}
              shortlist={shortlist}
              interests={interests}
              notifications={notifications}
              activities={activities}
              navigate={navigate}
            />
          )}
          {location.pathname === '/dashboard/recommended' && (
            <Recommendations
              profile={profile}
              blocked={blocked}
              shortlist={shortlist}
              refreshPage={refreshPage}
            />
          )}
          {location.pathname === '/dashboard/shortlist' && (
            <Shortlist profile={profile} shortlist={shortlist} refreshPage={refreshPage} />
          )}
          {location.pathname === '/dashboard/interests' && (
            <Interests profile={profile} interests={interests} refreshPage={refreshPage} />
          )}
          {location.pathname === '/dashboard/visitors' && (
            <Visitors profile={profile} activities={activities} />
          )}
          {location.pathname === '/dashboard/viewed' && (
            <Viewed profile={profile} viewed={viewed} shortlist={shortlist} refreshPage={refreshPage} />
          )}
          {location.pathname === '/dashboard/activity' && <Activity activities={activities} />}
          {location.pathname === '/dashboard/notifications' && (
            <Notifications
              accountId={profile.profileId}
              notifications={notifications}
              refreshPage={refreshPage}
            />
          )}
          {location.pathname === '/dashboard/blocked' && (
            <Blocked profile={profile} blocked={blocked} refreshPage={refreshPage} />
          )}
          {location.pathname === '/dashboard/membership' && <Membership />}
        </main>
      </div>
    </section>
  )
}

function Overview({ profile, completeness, shortlist, interests, notifications, activities }) {
  const pendingReceived = interests.filter(
    (item) => item.receiverId === profile.profileId && item.status === 'pending'
  ).length
  const pendingSent = interests.filter(
    (item) => item.senderId === profile.profileId && item.status === 'pending'
  ).length

  const cards = [
    ['Profile Completeness', `${completeness.score}%`, '/profile/edit'],
    ['Recommended Matches', '48 profiles', '/dashboard/recommended'],
    ['Received Interests', pendingReceived, '/dashboard/interests'],
    ['Sent Interests', pendingSent, '/dashboard/interests'],
    ['Shortlisted Profiles', shortlist.length, '/dashboard/shortlist'],
    ['Unread Notifications', notifications.filter((item) => !item.read).length, '/dashboard/notifications'],
  ]

  return (
    <>
      <div className="dashboard-welcome">
        <div>
          <p className="eyebrow">Namaste &amp; Welcome</p>
          <h2>
            Welcome back, <em>{profile.firstName || 'Friend'}.</em>
          </h2>
          <p>
            Your matrimonial profile is{' '}
            <strong>{profile.visibility === 'hidden' ? 'Hidden from discovery' : 'Active and Visible'}</strong>.
          </p>
        </div>
        <Link className="button button-light" to="/profile/edit">
          Complete Biodata →
        </Link>
      </div>

      <div className="dashboard-summary-grid">
        {cards.map(([label, value, path]) => (
          <Link className="dashboard-summary-card" to={path} key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
            <b>View Details →</b>
          </Link>
        ))}
      </div>

      <div className="dashboard-columns">
        <section className="dashboard-panel profile-progress-panel">
          <div className="panel-heading">
            <h3>Profile Completeness</h3>
            <Link to="/profile/edit">Edit details</Link>
          </div>
          <div className="dashboard-progress">
            <strong>{completeness.score}%</strong>
            <i>
              <em style={{ width: `${completeness.score}%` }} />
            </i>
            <p>
              {completeness.missing.length
                ? `Suggested next section: ${completeness.missing[0]}`
                : 'Excellent! Your biodata covers all foundational sections.'}
            </p>
          </div>
          <Link className="text-link" to="/profile">
            Preview my full biodata <span>→</span>
          </Link>
        </section>

        <section className="dashboard-panel">
          <div className="panel-heading">
            <h3>Quick Actions</h3>
            <Link to="/dashboard/recommended">See matches</Link>
          </div>
          <div className="quick-links">
            <Link to="/search-brides">Search Brides <span>→</span></Link>
            <Link to="/search-grooms">Search Grooms <span>→</span></Link>
            <Link to="/profile/privacy">Privacy &amp; Visibility Settings <span>→</span></Link>
            <Link to="/pricing">Compare Membership Plans <span>→</span></Link>
          </div>
        </section>
      </div>

      <section className="dashboard-panel">
        <div className="panel-heading">
          <h3>Recent Demonstration Activity</h3>
          <Link to="/dashboard/activity">View all history</Link>
        </div>
        {activities.length ? (
          activities.slice(0, 4).map((item) => <ActivityRow key={item.id} item={item} />)
        ) : (
          <Empty text="Your interactions will appear here as you browse candidates in the demo." />
        )}
      </section>
    </>
  )
}

function Recommendations({ profile, blocked, shortlist, refreshPage }) {
  const candidates = sortProfiles(
    filterProfiles(
      demoProfiles.filter((item) => !blocked.includes(item.profileId)),
      { mode: 'all' },
      profile
    ),
    'compatibility',
    profile
  ).slice(0, 6)

  return (
    <section>
      <div className="prototype-notice">
        <strong>Transparent Recommendation Algorithm</strong>
        <p>
          Recommendations compare community, preferred age, education and lifestyle against your profile. They are illustrative suggestions for demonstration.
        </p>
      </div>
      <div className="dashboard-recommendations">
        {candidates.map((candidate) => (
          <DashboardProfile
            key={candidate.profileId}
            profile={candidate}
            currentProfile={profile}
            shortlisted={shortlist.includes(candidate.profileId)}
            refreshPage={refreshPage}
          />
        ))}
      </div>
    </section>
  )
}

function DashboardProfile({ profile, currentProfile, shortlisted, refreshPage }) {
  const navigate = useNavigate()
  const score = calculateCompatibility(profile, currentProfile).score

  function shortlistProfile() {
    toggleShortlist(currentProfile.accountId, profile.profileId)
    refreshPage(shortlisted ? 'Removed from your shortlist.' : 'Added to your shortlist.')
  }

  function send() {
    const result = window.confirm(`Send an expression of interest to ${profile.firstName} ${profile.lastName}?`)
    if (!result) return
    const response = sendInterest(currentProfile.profileId, profile.profileId)
    if (response.interest) {
      addNotification(
        profile.profileId,
        'New demo interest',
        `${currentProfile.firstName || 'A candidate'} expressed interest in your profile.`,
        '/dashboard/interests'
      )
    }
    refreshPage(
      response.error === 'ALREADY_SENT'
        ? 'Expression of interest is already pending.'
        : 'Expression of interest sent locally.'
    )
  }

  return (
    <article className="dashboard-profile-card">
      <div className="dashboard-avatar-wrap">
        {profile.photoUrl ? (
          <img
            src={profile.photoUrl}
            alt={`${profile.firstName} ${profile.lastName}`}
            className="dashboard-avatar-img"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
              e.currentTarget.nextElementSibling.style.display = 'grid'
            }}
          />
        ) : null}
        <div
          className={`dashboard-avatar avatar-${profile.gender.toLowerCase()}`}
          style={{ display: profile.photoUrl ? 'none' : 'grid' }}
        >
          {profile.firstName.slice(0, 1)}
        </div>
      </div>
      <div>
        <p className="profile-id">{profile.profileId}</p>
        <h3>
          {profile.firstName} {profile.lastName}, {profile.age}
        </h3>
        <p>
          {profile.city} · {profile.occupation}
        </p>
        <span className="dashboard-match">{score}% preference match</span>
        <div className="button-row">
          <button
            className="button button-primary"
            type="button"
            onClick={() => navigate(`/matches`)}
          >
            View profile
          </button>
          <button className="button button-outline" type="button" onClick={shortlistProfile}>
            {shortlisted ? 'Shortlisted ✓' : 'Shortlist'}
          </button>
          <button className="text-button" type="button" onClick={send}>
            Send interest
          </button>
        </div>
      </div>
    </article>
  )
}

function Shortlist({ profile, shortlist, refreshPage }) {
  const items = demoProfiles.filter((item) => shortlist.includes(item.profileId))
  return (
    <section>
      <div className="section-intro-row">
        <p>Profiles you chose to bookmark and revisit.</p>
        <Link className="button button-outline" to="/matches">
          Discover more candidates
        </Link>
      </div>
      {items.length ? (
        <div className="dashboard-recommendations">
          {items.map((item) => (
            <DashboardProfile
              key={item.profileId}
              profile={item}
              currentProfile={profile}
              shortlisted
              refreshPage={refreshPage}
            />
          ))}
        </div>
      ) : (
        <Empty text="You have not shortlisted any candidates yet. Click 'Shortlist' on any profile card to save it." />
      )}
    </section>
  )
}

function Interests({ profile, interests, refreshPage }) {
  const received = interests.filter((item) => item.receiverId === profile.profileId)
  const sent = interests.filter((item) => item.senderId === profile.profileId)

  return (
    <section className="interest-columns">
      <InterestList
        title="Received Interests"
        items={received}
        profile={profile}
        received
        refreshPage={refreshPage}
      />
      <InterestList
        title="Sent Interests"
        items={sent}
        profile={profile}
        refreshPage={refreshPage}
      />
    </section>
  )
}

function InterestList({ title, items, profile, received, refreshPage }) {
  return (
    <section className="dashboard-panel">
      <h3>{title}</h3>
      {items.length ? (
        items.map((item) => {
          const other = demoProfiles.find(
            (c) => c.profileId === (received ? item.senderId : item.receiverId)
          )
          return (
            <div className="interest-row" key={item.id}>
              <div className="dashboard-avatar avatar-bride">
                {other?.firstName?.slice(0, 1) || '?'}
              </div>
              <span>
                <strong>{other ? `${other.firstName} ${other.lastName}` : item.senderId}</strong>
                <small>Status: {item.status} · demonstration record</small>
              </span>
              <div className="button-row">
                {received && item.status === 'pending' && (
                  <>
                    <button
                      className="button button-primary button-small"
                      type="button"
                      onClick={() => {
                        updateInterest(profile.profileId, item.id, 'accepted')
                        addNotification(
                          item.senderId,
                          'Interest Accepted',
                          'Your expression of interest was accepted! You can now exchange demo messages.',
                          '/dashboard/messages'
                        )
                        refreshPage('Interest accepted. Private messaging unlocked!')
                      }}
                    >
                      Accept
                    </button>
                    <button
                      className="text-button danger"
                      type="button"
                      onClick={() => {
                        updateInterest(profile.profileId, item.id, 'declined')
                        refreshPage('Interest declined respectfully.')
                      }}
                    >
                      Decline
                    </button>
                  </>
                )}
                {!received && item.status === 'pending' && (
                  <button
                    className="text-button danger"
                    type="button"
                    onClick={() => {
                      withdrawInterest(profile.profileId, item.id)
                      refreshPage('Expression of interest withdrawn.')
                    }}
                  >
                    Withdraw
                  </button>
                )}
                {item.status === 'accepted' && (
                  <Link className="button button-outline button-small" to="/dashboard/messages">
                    Message
                  </Link>
                )}
              </div>
            </div>
          )
        })
      ) : (
        <Empty text="No demonstration interest records in this list." />
      )}
    </section>
  )
}

function Visitors({ activities }) {
  const visitors = activities.filter((item) => item.type === 'profile-visitor')
  return (
    <section className="dashboard-panel">
      <div className="prototype-notice">
        <strong>Simulated Visitors</strong>
        <p>These are synthetic demonstration visitor records for usability testing.</p>
      </div>
      {visitors.length ? (
        visitors.map((item) => <ActivityRow key={item.id} item={item} />)
      ) : (
        <Empty text="No simulated visitor activity recorded yet." />
      )}
    </section>
  )
}

function Viewed({ viewed, shortlist, refreshPage }) {
  const items = viewed
    .map((item) => demoProfiles.find((p) => p.profileId === item.profileId))
    .filter(Boolean)

  return (
    <section className="dashboard-recommendations">
      {items.length ? (
        items.map((item) => (
          <DashboardProfile
            key={item.profileId}
            profile={item}
            currentProfile={{ accountId: '', preferredAge: '' }}
            shortlisted={shortlist.includes(item.profileId)}
            refreshPage={refreshPage}
          />
        ))
      ) : (
        <Empty text="Profiles you view in discovery will be saved here for easy reference." />
      )}
    </section>
  )
}

function Activity({ activities }) {
  return (
    <section className="dashboard-panel">
      {activities.length ? (
        activities.map((item) => <ActivityRow key={item.id} item={item} />)
      ) : (
        <Empty text="No demonstration activity recorded in this session yet." />
      )}
    </section>
  )
}

function Notifications({ accountId, notifications, refreshPage }) {
  return (
    <section className="dashboard-panel">
      <div className="panel-heading">
        <h3>In-app Demonstration Notifications</h3>
        <button
          className="text-button"
          type="button"
          onClick={() => {
            notifications.forEach((item) => updateNotification(accountId, item.id, { read: true }))
            refreshPage('All notifications marked as read.')
          }}
        >
          Mark all as read
        </button>
      </div>
      {notifications.length ? (
        notifications.map((item) => (
          <div className={`notification-row${item.read ? '' : ' unread'}`} key={item.id}>
            <span>✦</span>
            <div>
              <strong>{item.title}</strong>
              <p>{item.message}</p>
              <small>{new Date(item.createdAt).toLocaleString()}</small>
            </div>
            {!item.read && (
              <button
                className="text-button"
                type="button"
                onClick={() => {
                  updateNotification(accountId, item.id, { read: true })
                  refreshPage('Notification marked as read.')
                }}
              >
                Mark read
              </button>
            )}
          </div>
        ))
      ) : (
        <Empty text="You have no notifications at this time." />
      )}
    </section>
  )
}

function Blocked({ profile, blocked, refreshPage }) {
  const items = demoProfiles.filter((item) => blocked.includes(item.profileId))
  return (
    <section className="dashboard-panel">
      <p>
        Blocked profiles cannot see your biodata, view your activity or send you expressions of interest.
      </p>
      {items.length ? (
        items.map((item) => (
          <div className="interest-row" key={item.profileId}>
            <span>
              <strong>{item.firstName} {item.lastName}</strong>
              <small>Profile ID: {item.profileId} · Blocked</small>
            </span>
            <button
              className="text-button"
              type="button"
              onClick={() => {
                toggleBlocked(profile.profileId, item.profileId)
                refreshPage('Profile unblocked successfully.')
              }}
            >
              Unblock
            </button>
          </div>
        ))
      ) : (
        <Empty text="No profiles are currently blocked." />
      )}
    </section>
  )
}

function Membership() {
  const { account } = useAuth()
  const membership = getMembership(account.id)
  const history = getMembershipHistory(account.id)
  const plan = getPlan(membership.planId)
  const remaining = getRemainingDays(membership)

  return (
    <section className="membership-demo">
      <p className="eyebrow">Membership &amp; Subscription</p>
      <h2>
        Your current plan: <em>{plan.name}</em>
      </h2>
      <p>Explore privileges, entitlements, and subscription history simulated in this prototype.</p>

      <div className="membership-demo-card">
        <strong>{plan.name} Plan</strong>
        <span>
          {membership.status === 'active'
            ? `${remaining} days remaining in demonstration subscription`
            : 'Standard Free Tier'}
        </span>
        <ul>
          {plan.benefits.map((benefit) => (
            <li key={benefit}>✓ {benefit}</li>
          ))}
        </ul>
        <Link className="button button-primary" to="/pricing">
          Upgrade / Change Plan
        </Link>
      </div>

      <div className="prototype-notice">
        <strong>Simulation Transparency</strong>
        <p>No financial credentials or payment processors are active. All plan upgrades are local demo records.</p>
      </div>

      <div className="membership-history">
        <h3>Simulated Transaction History</h3>
        {history.length ? (
          history.map((record) => (
            <p key={record.id}>
              <strong>{record.reference}</strong> · {getPlan(record.planId).name} · ₹
              {record.amount.toLocaleString('en-IN')} · {new Date(record.createdAt).toLocaleDateString()}
            </p>
          ))
        ) : (
          <small>No simulated subscription records yet.</small>
        )}
      </div>
    </section>
  )
}

function ActivityRow({ item }) {
  return (
    <div className="activity-row">
      <span>✦</span>
      <div>
        <strong>{item.message}</strong>
        <small>{new Date(item.createdAt).toLocaleString()} · Demonstration event</small>
      </div>
    </div>
  )
}

function Empty({ text }) {
  return (
    <div className="dashboard-empty">
      <span aria-hidden="true">◌</span>
      <p>{text}</p>
    </div>
  )
}
