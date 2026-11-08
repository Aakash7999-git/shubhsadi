import { useEffect, useState, useMemo } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { demoProfiles } from '../data/demoProfiles'
import { getPlan, membershipPlans } from '../data/membershipPlans'
import {
  extendMembership,
  getMembership,
  getMembershipHistory,
  simulateExpiry,
  subscribe,
} from '../services/membershipService'
import {
  isMasterAdminLoggedIn,
  getMasterAdminSession,
  logoutMasterAdmin,
  getAdminLogs,
  addAdminLog,
  getApprovalStatus,
  setApprovalStatus,
  getDemoAccounts,
  setDemoAccountStatus,
  getContactEnquiries,
  updateContactEnquiryStatus,
  getFeaturedProfiles,
  toggleFeaturedProfile,
  getAdminDonationConfig,
  saveAdminDonationConfig,
  ADMIN_SECURITY_DISCLAIMER,
} from '../services/adminDemoService'
import { getReports, updateReport } from '../utils/profileStore'
import { getCatalogRecords, saveCatalogRecords } from '../services/catalogService'
import { sanitizeInput } from '../utils/security'
import { supportedLanguages } from '../i18n'
import SEOHead from '../components/common/SEOHead'

const navItems = [
  ['/admin/dashboard', '📊', 'Overview'],
  ['/admin/users', '👥', 'Users'],
  ['/admin/profiles', '🪪', 'Profiles'],
  ['/admin/matchmaking', '💍', 'Matchmaking'],
  ['/admin/subscriptions', '💎', 'Memberships'],
  ['/admin/messages', '💬', 'Messages'],
  ['/admin/notifications', '🔔', 'Notifications'],
  ['/admin/donations', '💛', 'Donations'],
  ['/admin/content', '📝', 'Website Content'],
  ['/admin/languages', '🌐', 'Languages'],
  ['/admin/reports-analytics', '📈', 'Reports'],
  ['/admin/settings', '⚙️', 'Settings'],
]

export default function AdminPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [refresh, setRefresh] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Strictly enforce Master Admin authentication
  useEffect(() => {
    if (!isMasterAdminLoggedIn()) {
      navigate('/admin/login', {
        replace: true,
        state: { message: 'Administrative access required. Please sign in.' },
      })
    }
  }, [navigate, location.pathname])

  // Close mobile drawer on route transition
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname])

  if (!isMasterAdminLoggedIn()) {
    return null
  }

  const session = getMasterAdminSession()
  const refreshPage = () => setRefresh((val) => val + 1)

  function handleSignOut() {
    logoutMasterAdmin()
    navigate('/admin/login', { replace: true })
  }

  // Determine current active section title
  const activeNav =
    navItems.find(([path]) => path === location.pathname) ||
    navItems.find(([path]) => location.pathname.startsWith(path))
  const currentTitle = activeNav ? activeNav[2] : 'Operations'

  return (
    <div className="admin-page-container">
      <SEOHead
        title={`${currentTitle} – Master Administration | ShubhSadi`}
        description="ShubhSadi Master Administration console for complete platform operations."
        noindex={true}
      />

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          className="admin-mobile-overlay"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Administrative Sidebar */}
      <aside className={`admin-sidebar${mobileMenuOpen ? ' mobile-open' : ''}`}>
        <div className="admin-sidebar-header">
          <Link to="/" className="admin-sidebar-brand" title="ShubhSadi Public Portal">
            <img
              src="/images/branding/shubhsadi-logo.png"
              alt="ShubhSadi Emblem"
              className="admin-sidebar-logo"
            />
            <div>
              <strong>ShubhSadi</strong>
              <small>Master Admin Panel</small>
            </div>
          </Link>
          <button
            type="button"
            className="admin-close-drawer-btn"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close admin menu"
          >
            ×
          </button>
        </div>

        {/* Master Admin Profile Snippet */}
        <div className="admin-user-badge">
          <span className="admin-avatar-pill">MA</span>
          <div className="admin-meta">
            <strong className="admin-name">{session?.fullName || 'Master Admin'}</strong>
            <small className="admin-role-tag">✦ Super Administrator</small>
          </div>
        </div>

        {/* Primary Navigation List */}
        <nav className="admin-sidebar-nav" aria-label="Master Admin Navigation">
          {navItems.map(([path, icon, label]) => {
            const isActive =
              location.pathname === path ||
              (path !== '/admin/dashboard' && location.pathname.startsWith(path))
            return (
              <Link
                key={path}
                to={path}
                className={`admin-nav-item${isActive ? ' active' : ''}`}
              >
                <span className="admin-nav-icon" aria-hidden="true">
                  {icon}
                </span>
                <span className="admin-nav-label">{label}</span>
              </Link>
            )
          })}
        </nav>

        {/* Sign Out CTA */}
        <div className="admin-sidebar-footer">
          <button
            type="button"
            className="button button-light admin-signout-btn"
            onClick={handleSignOut}
          >
            <span aria-hidden="true">🚪</span> Sign Out
          </button>
          <Link to="/" className="admin-return-link">
            ← Return to Website
          </Link>
        </div>
      </aside>

      {/* Main Administrative Workspace */}
      <main className="admin-main-content">
        <header className="admin-topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="admin-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle admin navigation"
            >
              ☰
            </button>
            <div>
              <p className="admin-eyebrow">Platform Control Hub · ShubhSadi Operations</p>
              <h1 className="admin-page-title">{currentTitle}</h1>
            </div>
          </div>

          <div className="topbar-right">
            <span className="admin-status-pill">
              <span className="pulse-dot" aria-hidden="true" />
              Master Admin Mode
            </span>
          </div>
        </header>

        {/* Module Content Switcher */}
        <div className="admin-module-body">
          {location.pathname === '/admin/dashboard' && <AdminOverview refresh={refresh} />}
          {location.pathname === '/admin/users' && <AdminUsers refreshPage={refreshPage} />}
          {location.pathname === '/admin/profiles' && <AdminProfiles refreshPage={refreshPage} />}
          {(location.pathname === '/admin/approvals') && <AdminProfiles initialTab="approvals" refreshPage={refreshPage} />}
          {(location.pathname === '/admin/reports') && <AdminProfiles initialTab="reports" refreshPage={refreshPage} />}
          {(location.pathname === '/admin/matchmaking' ||
            location.pathname === '/admin/communities' ||
            location.pathname === '/admin/religions') && (
            <AdminMatchmaking refreshPage={refreshPage} />
          )}
          {location.pathname === '/admin/subscriptions' && <AdminSubscriptions refreshPage={refreshPage} />}
          {location.pathname === '/admin/messages' && <AdminCommunication refreshPage={refreshPage} />}
          {location.pathname === '/admin/notifications' && <AdminNotifications refreshPage={refreshPage} />}
          {location.pathname === '/admin/donations' && <AdminDonations refreshPage={refreshPage} />}
          {(location.pathname === '/admin/content' ||
            location.pathname === '/admin/homepage' ||
            location.pathname === '/admin/seo' ||
            location.pathname === '/admin/appearance' ||
            location.pathname === '/admin/foundation') && (
            <AdminWebsiteContent refreshPage={refreshPage} />
          )}
          {location.pathname === '/admin/languages' && <AdminLanguages />}
          {(location.pathname === '/admin/reports-analytics' ||
            location.pathname === '/admin/activity-logs') && (
            <AdminReportsAnalytics refresh={refresh} />
          )}
          {location.pathname === '/admin/settings' && <AdminSettings />}
        </div>
      </main>
    </div>
  )
}

/* ==========================================================================
   MODULE 1: ADMIN OVERVIEW (DASHBOARD HUB)
   ========================================================================== */

function AdminOverview() {
  const accounts = getDemoAccounts()
  const reports = getReports()
  const enquiries = getContactEnquiries()
  const logs = getAdminLogs()

  const brides = demoProfiles.filter((p) => p.gender === 'Bride').length
  const grooms = demoProfiles.filter((p) => p.gender === 'Groom').length
  const approved = demoProfiles.filter((p) => getApprovalStatus(p.profileId) === 'approved').length
  const pendingApprovals = demoProfiles.filter((p) => getApprovalStatus(p.profileId) === 'pending').length
  const activeReports = reports.filter((r) => r.status !== 'resolved').length
  const newEnquiries = enquiries.filter((e) => e.status === 'new').length

  return (
    <div className="admin-overview-grid">
      {/* Key Metric Tiles */}
      <div className="admin-stat-card">
        <div className="stat-header">
          <span>Total Profiles</span>
          <span className="stat-icon" aria-hidden="true">🪪</span>
        </div>
        <strong>{demoProfiles.length + accounts.length}</strong>
        <small>{brides} Brides · {grooms} Grooms</small>
      </div>

      <div className="admin-stat-card">
        <div className="stat-header">
          <span>Approval Queue</span>
          <span className="stat-icon" aria-hidden="true">⏳</span>
        </div>
        <strong>{pendingApprovals}</strong>
        <small>{approved} Profiles Approved</small>
      </div>

      <div className="admin-stat-card">
        <div className="stat-header">
          <span>Family Helpline Enquiries</span>
          <span className="stat-icon" aria-hidden="true">💬</span>
        </div>
        <strong>{enquiries.length}</strong>
        <small>{newEnquiries} Pending Review</small>
      </div>

      <div className="admin-stat-card">
        <div className="stat-header">
          <span>Active Safety Reports</span>
          <span className="stat-icon" aria-hidden="true">🛡️</span>
        </div>
        <strong>{activeReports}</strong>
        <small>{reports.length - activeReports} Resolved</small>
      </div>

      {/* Quick Access Action Panels */}
      <div className="admin-panel full-width">
        <div className="panel-header">
          <div>
            <h3>Administrative Quick Operations</h3>
            <p className="panel-desc">Fast shortcuts to common matrimonial governance workflows.</p>
          </div>
        </div>
        <div className="admin-quick-actions-bar">
          <Link to="/admin/profiles" className="button button-outline">
            🪪 Review Profiles
          </Link>
          <Link to="/admin/messages" className="button button-outline">
            💬 View Family Enquiries ({newEnquiries})
          </Link>
          <Link to="/admin/donations" className="button button-outline">
            💛 Foundation &amp; QR Settings
          </Link>
          <Link to="/admin/content" className="button button-outline">
            📝 Edit Homepage &amp; Content
          </Link>
          <Link to="/admin/languages" className="button button-outline">
            🌐 Indian Languages (10)
          </Link>
        </div>
      </div>

      {/* Recent Activity Audit Logs */}
      <div className="admin-panel full-width">
        <div className="panel-header">
          <div>
            <h3>Recent Administrative Activity</h3>
            <p className="panel-desc">Real-time audit log of admin operations performed in this browser origin.</p>
          </div>
          <Link to="/admin/reports-analytics" className="admin-inline-link">
            View Complete Log →
          </Link>
        </div>
        <div className="admin-log-list">
          {logs.slice(0, 6).map((log) => (
            <div key={log.id} className="admin-log-row">
              <span className="log-badge">{log.action}</span>
              <span className="log-desc">{log.description}</span>
              <time className="log-time">{new Date(log.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</time>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ==========================================================================
   MODULE A: USER MANAGEMENT (/admin/users)
   ========================================================================== */

function AdminUsers({ refreshPage }) {
  const accounts = getDemoAccounts()
  const [search, setSearch] = useState('')
  const [filterRole, setFilterRole] = useState('all')

  const filtered = accounts.filter((acc) => {
    const query = search.toLowerCase()
    const matchesQuery =
      (acc.displayName || '').toLowerCase().includes(query) ||
      (acc.email || '').toLowerCase().includes(query) ||
      (acc.mobile || '').includes(query)
    const matchesRole = filterRole === 'all' || acc.role === filterRole
    return matchesQuery && matchesRole
  })

  return (
    <section className="admin-panel full-width">
      <div className="panel-header">
        <div>
          <h3>Registered Member Accounts</h3>
          <p className="panel-desc">Manage registered user accounts, activation status, and demonstration memberships.</p>
        </div>
      </div>

      <div className="admin-filter-bar">
        <input
          type="search"
          placeholder="Search by name, email, or mobile…"
          value={search}
          onChange={(e) => setSearch(sanitizeInput(e.target.value))}
          className="admin-search-input"
        />
        <select value={filterRole} onChange={(e) => setFilterRole(e.target.value)}>
          <option value="all">All Roles</option>
          <option value="Bride">Brides (वधू)</option>
          <option value="Groom">Grooms (वर)</option>
          <option value="Parent">Parents / Guardians</option>
        </select>
      </div>

      {filtered.length ? (
        <div className="admin-table-container">
          <table className="admin-data-table">
            <thead>
              <tr>
                <th>Member</th>
                <th>Contact</th>
                <th>Role</th>
                <th>Membership</th>
                <th>Account Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((acc) => {
                const membership = getMembership(acc.id)
                const plan = getPlan(membership?.planId || 'free')
                const isDeactivated = Boolean(acc.isDeactivated)
                return (
                  <tr key={acc.id}>
                    <td>
                      <strong>{acc.displayName || 'Demo Member'}</strong>
                      <small className="cell-sub">ID: {acc.id}</small>
                    </td>
                    <td>
                      <span>{acc.email}</span>
                      <small className="cell-sub">{acc.mobile || 'No phone'}</small>
                    </td>
                    <td>
                      <span className="badge-pill">{acc.role || 'Member'}</span>
                    </td>
                    <td>
                      <strong>{plan.name}</strong>
                    </td>
                    <td>
                      <span className={`status-badge ${isDeactivated ? 'inactive' : 'active'}`}>
                        {isDeactivated ? 'Deactivated' : 'Active'}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className={`button button-small ${isDeactivated ? 'button-outline' : 'button-light'}`}
                        onClick={() => {
                          setDemoAccountStatus(acc.id, isDeactivated)
                          refreshPage()
                        }}
                      >
                        {isDeactivated ? 'Activate' : 'Deactivate'}
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="admin-empty-state">
          <p>No member accounts match the current filter criteria.</p>
          <small>Create an account through public registration to test account administration.</small>
        </div>
      )}
    </section>
  )
}

/* ==========================================================================
   MODULE B: PROFILE MANAGEMENT & APPROVALS (/admin/profiles)
   ========================================================================== */

function AdminProfiles({ initialTab = 'directory', refreshPage }) {
  const [tab, setTab] = useState(initialTab)
  const [query, setQuery] = useState('')
  const [filterGender, setFilterGender] = useState('all')
  const [filterApproval, setFilterApproval] = useState('all')

  const reports = getReports()
  const featuredIds = getFeaturedProfiles()

  const filtered = demoProfiles.filter((p) => {
    const q = query.toLowerCase()
    const matchesQ =
      `${p.firstName} ${p.lastName} ${p.profileId} ${p.city} ${p.community} ${p.religion}`
        .toLowerCase()
        .includes(q)
    const matchesGender = filterGender === 'all' || p.gender === filterGender
    const approval = getApprovalStatus(p.profileId)
    const matchesApproval = filterApproval === 'all' || approval === filterApproval
    return matchesQ && matchesGender && matchesApproval
  })

  return (
    <section className="admin-panel full-width">
      <div className="admin-subtabs">
        <button
          type="button"
          className={`subtab-btn ${tab === 'directory' ? 'active' : ''}`}
          onClick={() => setTab('directory')}
        >
          🪪 Profiles Directory ({demoProfiles.length})
        </button>
        <button
          type="button"
          className={`subtab-btn ${tab === 'approvals' ? 'active' : ''}`}
          onClick={() => setTab('approvals')}
        >
          ✓ Verification &amp; Approvals
        </button>
        <button
          type="button"
          className={`subtab-btn ${tab === 'reports' ? 'active' : ''}`}
          onClick={() => setTab('reports')}
        >
          🛡️ Safety Reports ({reports.length})
        </button>
      </div>

      {tab === 'directory' && (
        <>
          <div className="admin-filter-bar" style={{ marginTop: '16px' }}>
            <input
              type="search"
              placeholder="Filter by name, community, religion, or city…"
              value={query}
              onChange={(e) => setQuery(sanitizeInput(e.target.value))}
              className="admin-search-input"
            />
            <select value={filterGender} onChange={(e) => setFilterGender(e.target.value)}>
              <option value="all">All Genders</option>
              <option value="Bride">Brides (वधू)</option>
              <option value="Groom">Grooms (वर)</option>
            </select>
            <select value={filterApproval} onChange={(e) => setFilterApproval(e.target.value)}>
              <option value="all">All Verification States</option>
              <option value="approved">Approved</option>
              <option value="pending">Pending</option>
              <option value="needs-correction">Needs Correction</option>
            </select>
          </div>

          <div className="admin-table-container">
            <table className="admin-data-table">
              <thead>
                <tr>
                  <th>Profile Candidate</th>
                  <th>Gender / Age</th>
                  <th>Community</th>
                  <th>Location</th>
                  <th>Featured</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((profile) => {
                  const status = getApprovalStatus(profile.profileId)
                  const isFeatured = featuredIds.includes(profile.profileId)
                  return (
                    <tr key={profile.profileId}>
                      <td>
                        <strong>{profile.firstName} {profile.lastName}</strong>
                        <small className="cell-sub">{profile.profileId}</small>
                      </td>
                      <td>
                        <span>{profile.gender}</span>
                        <small className="cell-sub">{profile.age} yrs · {profile.height}</small>
                      </td>
                      <td>
                        <span>{profile.religion}</span>
                        <small className="cell-sub">{profile.community}</small>
                      </td>
                      <td>{profile.city}</td>
                      <td>
                        <button
                          type="button"
                          className={`button button-small ${isFeatured ? 'button-primary' : 'button-outline'}`}
                          onClick={() => {
                            toggleFeaturedProfile(profile.profileId)
                            refreshPage()
                          }}
                        >
                          {isFeatured ? '⭐ Featured' : '☆ Standard'}
                        </button>
                      </td>
                      <td>
                        <span className={`status-badge ${status === 'approved' ? 'active' : 'pending'}`}>
                          {status}
                        </span>
                      </td>
                      <td>
                        <select
                          value={status}
                          onChange={(e) => {
                            setApprovalStatus(profile.profileId, e.target.value)
                            refreshPage()
                          }}
                          className="admin-select-sm"
                        >
                          <option value="pending">Pending</option>
                          <option value="approved">Approved</option>
                          <option value="needs-correction">Correction</option>
                          <option value="flagged">Flagged</option>
                        </select>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === 'approvals' && (
        <div className="approvals-workflow-area" style={{ marginTop: '20px' }}>
          <h4>Candidate Compliance &amp; Verification Workflow</h4>
          <p className="panel-desc">Review matrimonial biodata, background transparency, and photo approval states.</p>
          <div className="admin-action-list">
            {demoProfiles.slice(0, 10).map((p) => {
              const currentStatus = getApprovalStatus(p.profileId)
              return (
                <div key={p.profileId} className="admin-card-row">
                  <div>
                    <strong>{p.firstName} {p.lastName}</strong> ({p.gender}, {p.age} yrs)
                    <small className="cell-sub">{p.profession} · {p.education} · {p.city}</small>
                  </div>
                  <div className="card-row-actions">
                    <button
                      type="button"
                      className="button button-small button-outline"
                      onClick={() => {
                        setApprovalStatus(p.profileId, 'approved')
                        refreshPage()
                      }}
                    >
                      ✓ Approve
                    </button>
                    <button
                      type="button"
                      className="button button-small button-light"
                      onClick={() => {
                        setApprovalStatus(p.profileId, 'needs-correction')
                        refreshPage()
                      }}
                    >
                      Needs Info
                    </button>
                    <span className={`status-badge ${currentStatus === 'approved' ? 'active' : 'pending'}`}>
                      {currentStatus}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {tab === 'reports' && (
        <div className="safety-reports-area" style={{ marginTop: '20px' }}>
          <h4>Safety &amp; Compliance Reports</h4>
          {reports.length ? (
            reports.map((r) => (
              <div key={r.id} className="admin-card-row">
                <div>
                  <strong style={{ color: 'var(--color-primary-dark)' }}>{r.reason}</strong>
                  <p style={{ margin: '4px 0', fontSize: '13.5px' }}>{r.description || 'No additional details.'}</p>
                  <small className="cell-sub">Candidate: {r.profileName || r.profileId} · Filed: {new Date(r.createdAt || Date.now()).toLocaleDateString()}</small>
                </div>
                <div>
                  <select
                    value={r.status || 'new'}
                    onChange={(e) => {
                      updateReport(r.id, { status: e.target.value })
                      addAdminLog('report-status-change', r.id, `Report status set to ${e.target.value}`)
                      refreshPage()
                    }}
                    className="admin-select-sm"
                  >
                    <option value="new">New</option>
                    <option value="investigating">Investigating</option>
                    <option value="resolved">Resolved</option>
                    <option value="dismissed">Dismissed</option>
                  </select>
                </div>
              </div>
            ))
          ) : (
            <p className="panel-desc">No safety reports have been filed in this session.</p>
          )}
        </div>
      )}
    </section>
  )
}

/* ==========================================================================
   MODULE C: MATCHMAKING MANAGEMENT (/admin/matchmaking)
   ========================================================================== */

function AdminMatchmaking({ refreshPage }) {
  const [subTab, setSubTab] = useState('communities')
  const communities = getCatalogRecords('communities')
  const religions = getCatalogRecords('religions')
  const [newEntry, setNewEntry] = useState('')

  function handleAdd(type) {
    const clean = sanitizeInput(newEntry)
    if (!clean) return
    const current = getCatalogRecords(type)
    if (current.some((c) => c.name.toLowerCase() === clean.toLowerCase())) return
    const updated = [...current, { name: clean, enabled: true }]
    saveCatalogRecords(type, updated)
    addAdminLog('catalog-added', type, `Added ${clean} to ${type}`)
    setNewEntry('')
    refreshPage()
  }

  function handleToggle(type, name) {
    const current = getCatalogRecords(type)
    const updated = current.map((item) =>
      item.name === name ? { ...item, enabled: !item.enabled } : item
    )
    saveCatalogRecords(type, updated)
    refreshPage()
  }

  return (
    <section className="admin-panel full-width">
      <div className="admin-subtabs">
        <button
          type="button"
          className={`subtab-btn ${subTab === 'communities' ? 'active' : ''}`}
          onClick={() => setSubTab('communities')}
        >
          Community Catalogs ({communities.length})
        </button>
        <button
          type="button"
          className={`subtab-btn ${subTab === 'religions' ? 'active' : ''}`}
          onClick={() => setSubTab('religions')}
        >
          Religions ({religions.length})
        </button>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h4>Manage {subTab === 'communities' ? 'Communities' : 'Religions'}</h4>
        <p className="panel-desc">
          Configure the cultural options presented in search filters, registration forms, and biodata creation.
        </p>

        <div className="admin-inline-form">
          <input
            type="text"
            placeholder={`Add new ${subTab === 'communities' ? 'Community' : 'Religion'}…`}
            value={newEntry}
            onChange={(e) => setNewEntry(e.target.value)}
          />
          <button
            type="button"
            className="button button-primary button-small"
            onClick={() => handleAdd(subTab)}
          >
            + Add Option
          </button>
        </div>

        <div className="admin-action-list">
          {(subTab === 'communities' ? communities : religions).map((item) => (
            <div key={item.name} className="admin-card-row">
              <div>
                <strong>{item.name}</strong>
                <small className="cell-sub">{item.enabled ? 'Active in filters & registration' : 'Disabled'}</small>
              </div>
              <button
                type="button"
                className={`button button-small ${item.enabled ? 'button-outline' : 'button-light'}`}
                onClick={() => handleToggle(subTab, item.name)}
              >
                {item.enabled ? 'Disable' : 'Enable'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ==========================================================================
   MODULE E: DONATION MANAGEMENT (/admin/donations)
   ========================================================================== */

function AdminDonations() {
  const [config, setConfig] = useState(getAdminDonationConfig())
  const [msg, setMsg] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    saveAdminDonationConfig(config)
    setMsg('Donation and beneficiary configuration updated successfully!')
    setTimeout(() => setMsg(''), 3000)
  }

  return (
    <section className="admin-panel full-width">
      <div className="panel-header">
        <div>
          <h3>Donation &amp; Social Initiative Governance</h3>
          <p className="panel-desc">
            Manage the official banking credentials, UPI identifier, and transparency notices for voluntary contributions.
          </p>
        </div>
      </div>

      {msg && (
        <div className="admin-notice-banner success" role="status">
          ✓ {msg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="admin-form">
        <div className="admin-form-group">
          <label>Official Beneficiary Organization</label>
          <input
            type="text"
            value={config.beneficiaryName}
            onChange={(e) => setConfig({ ...config, beneficiaryName: e.target.value })}
            required
          />
        </div>

        <div className="admin-grid-2">
          <div className="admin-form-group">
            <label>Bank Name</label>
            <input
              type="text"
              value={config.bankName}
              onChange={(e) => setConfig({ ...config, bankName: e.target.value })}
              required
            />
          </div>
          <div className="admin-form-group">
            <label>Account Number</label>
            <input
              type="text"
              value={config.accountNumber}
              onChange={(e) => setConfig({ ...config, accountNumber: e.target.value })}
              required
            />
          </div>
        </div>

        <div className="admin-grid-2">
          <div className="admin-form-group">
            <label>IFSC Code</label>
            <input
              type="text"
              value={config.ifscCode}
              onChange={(e) => setConfig({ ...config, ifscCode: e.target.value })}
              required
            />
          </div>
          <div className="admin-form-group">
            <label>Official UPI VPA</label>
            <input
              type="text"
              value={config.upiId}
              onChange={(e) => setConfig({ ...config, upiId: e.target.value })}
              required
            />
          </div>
        </div>

        <div className="admin-form-group">
          <label>Framed UPI QR Code Image Asset Path</label>
          <input
            type="text"
            value={config.qrImagePath}
            onChange={(e) => setConfig({ ...config, qrImagePath: e.target.value })}
            required
          />
        </div>

        <div className="admin-form-group">
          <label>Voluntary Contribution Compliance Notice</label>
          <textarea
            rows={2}
            value={config.voluntaryNotice}
            onChange={(e) => setConfig({ ...config, voluntaryNotice: e.target.value })}
          />
        </div>

        <div className="prototype-notice">
          <strong>Transparency Principle:</strong>
          <p>
            ShubhSadi does not claim to track received funds or process real transactions without live banking webhook integration. Contributions are directed voluntarily to Yuva Prerna Foundation.
          </p>
        </div>

        <button type="submit" className="button button-primary">
          Save Donation Configuration
        </button>
      </form>
    </section>
  )
}

/* ==========================================================================
   MODULE F: MEMBERSHIP MANAGEMENT (/admin/subscriptions)
   ========================================================================== */

function AdminSubscriptions({ refreshPage }) {
  const accounts = getDemoAccounts()
  return (
    <section className="admin-panel full-width">
      <div className="panel-header">
        <div>
          <h3>Membership Plans &amp; Demonstrations</h3>
          <p className="panel-desc">
            Review tier entitlements (Free, Silver, Gold, Platinum) and manage simulated user subscriptions.
          </p>
        </div>
      </div>

      <div className="admin-plans-overview">
        <div className="plan-cards-row">
          {membershipPlans.map((plan) => (
            <div key={plan.id} className="admin-plan-card">
              <span className="plan-tag">{plan.name}</span>
              <strong className="plan-price">₹{plan.price}</strong>
              <small className="cell-sub">{plan.durationMonths ? `${plan.durationMonths} Months` : 'Complimentary'}</small>
              <ul className="plan-feature-list">
                {plan.benefits.map((b) => (
                  <li key={b}>✓ {b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: '28px' }}>
        <h4>Simulated User Subscriptions</h4>
        {accounts.length ? (
          <div className="admin-table-container">
            <table className="admin-data-table">
              <thead>
                <tr>
                  <th>Member</th>
                  <th>Current Plan</th>
                  <th>Status</th>
                  <th>Simulate Actions</th>
                </tr>
              </thead>
              <tbody>
                {accounts.map((acc) => {
                  const membership = getMembership(acc.id)
                  const history = getMembershipHistory(acc.id)
                  return (
                    <tr key={acc.id}>
                      <td>
                        <strong>{acc.displayName}</strong>
                        <small className="cell-sub">{acc.email}</small>
                      </td>
                      <td>
                        <select
                          value={membership.planId}
                          onChange={(e) => {
                            subscribe(acc.id, e.target.value)
                            addAdminLog('plan-change', acc.id, `Changed ${acc.displayName} plan to ${e.target.value}`)
                            refreshPage()
                          }}
                          className="admin-select-sm"
                        >
                          {membershipPlans.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.name}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <span className={`status-badge ${membership.status === 'active' ? 'active' : 'inactive'}`}>
                          {membership.status}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="button button-small button-outline"
                          onClick={() => {
                            extendMembership(acc.id, 1)
                            refreshPage()
                          }}
                        >
                          +1 Month
                        </button>
                        <button
                          type="button"
                          className="button button-small button-light"
                          style={{ marginLeft: '6px' }}
                          onClick={() => {
                            simulateExpiry(acc.id)
                            refreshPage()
                          }}
                        >
                          Expire
                        </button>
                        <small className="cell-sub" style={{ marginLeft: '8px' }}>
                          {history.length} transactions
                        </small>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="panel-desc">No registered user accounts exist in this browser origin.</p>
        )}
      </div>
    </section>
  )
}

/* ==========================================================================
   MODULE G: COMMUNICATION & FAMILY ENQUIRIES (/admin/messages)
   ========================================================================== */

function AdminCommunication({ refreshPage }) {
  const enquiries = getContactEnquiries()
  const [filter, setFilter] = useState('all')

  const filtered = enquiries.filter((e) => filter === 'all' || e.status === filter)

  return (
    <section className="admin-panel full-width">
      <div className="panel-header">
        <div>
          <h3>Family Helpline &amp; Customer Inquiries</h3>
          <p className="panel-desc">
            Review inquiries submitted by brides, grooms, and parents through the Contact Us helpline form.
          </p>
        </div>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All Statuses ({enquiries.length})</option>
          <option value="new">New Inquiries</option>
          <option value="reviewed">Reviewed</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>

      {filtered.length ? (
        <div className="admin-action-list">
          {filtered.map((enq) => (
            <div key={enq.id} className="admin-card-row">
              <div style={{ maxWidth: '680px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <strong>{enq.name}</strong>
                  <span className="badge-pill">{enq.relationship || 'Inquirer'}</span>
                  <span className="cell-sub">☎ {enq.contact}</span>
                </div>
                <div style={{ fontWeight: '600', color: 'var(--color-primary-dark)', fontSize: '13.5px' }}>
                  Topic: {enq.topic}
                </div>
                <p style={{ margin: '6px 0', fontSize: '14px', lineHeight: 1.5 }}>
                  “{enq.message}”
                </p>
                <small className="cell-sub">Received: {new Date(enq.createdAt).toLocaleString()}</small>
              </div>

              <div>
                <select
                  value={enq.status}
                  onChange={(e) => {
                    updateContactEnquiryStatus(enq.id, e.target.value)
                    refreshPage()
                  }}
                  className="admin-select-sm"
                >
                  <option value="new">New</option>
                  <option value="reviewed">Reviewed</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="admin-empty-state">
          <p>No contact enquiries match this filter.</p>
        </div>
      )}
    </section>
  )
}

/* ==========================================================================
   MODULE G2: NOTIFICATIONS & ANNOUNCEMENTS (/admin/notifications)
   ========================================================================== */

function AdminNotifications() {
  const [appearance, setAppearance] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('shubhsadi_appearance_v1') ||
          JSON.stringify({
            showAnnouncement: false,
            announcement: 'Welcome to ShubhSadi – Auspicious matrimonial matchmaking with verified profiles.',
          })
      )
    } catch {
      return { showAnnouncement: false, announcement: '' }
    }
  })
  const [msg, setMsg] = useState('')

  function save(e) {
    e.preventDefault()
    localStorage.setItem('shubhsadi_appearance_v1', JSON.stringify(appearance))
    addAdminLog('announcement-updated', 'notifications', 'Updated global announcement bar settings.')
    setMsg('Notification banner settings saved!')
    setTimeout(() => setMsg(''), 2500)
  }

  return (
    <section className="admin-panel full-width">
      <div className="panel-header">
        <div>
          <h3>Global Announcements &amp; Notifications</h3>
          <p className="panel-desc">Manage the top alert banner displayed at the head of every page.</p>
        </div>
      </div>

      {msg && <div className="admin-notice-banner success">✓ {msg}</div>}

      <form onSubmit={save} className="admin-form">
        <div className="admin-form-group">
          <label>Announcement Message</label>
          <input
            type="text"
            value={appearance.announcement || ''}
            onChange={(e) => setAppearance({ ...appearance, announcement: e.target.value })}
            placeholder="e.g. Auspicious Vivah season: Free biodata consultations available this weekend."
          />
        </div>

        <div className="admin-form-group">
          <label className="admin-checkbox-label">
            <input
              type="checkbox"
              checked={appearance.showAnnouncement || false}
              onChange={(e) => setAppearance({ ...appearance, showAnnouncement: e.target.checked })}
            />
            <span>Enable Announcement Bar across public website</span>
          </label>
        </div>

        <button type="submit" className="button button-primary">
          Save Announcement Settings
        </button>
      </form>
    </section>
  )
}

/* ==========================================================================
   MODULE D: WEBSITE CONTENT MANAGEMENT (/admin/content)
   ========================================================================== */

function AdminWebsiteContent() {
  const [activeTab, setActiveTab] = useState('homepage')

  return (
    <section className="admin-panel full-width">
      <div className="admin-subtabs">
        <button
          type="button"
          className={`subtab-btn ${activeTab === 'homepage' ? 'active' : ''}`}
          onClick={() => setActiveTab('homepage')}
        >
          Homepage Content
        </button>
        <button
          type="button"
          className={`subtab-btn ${activeTab === 'seo' ? 'active' : ''}`}
          onClick={() => setActiveTab('seo')}
        >
          SEO &amp; Meta Tags
        </button>
        <button
          type="button"
          className={`subtab-btn ${activeTab === 'foundation' ? 'active' : ''}`}
          onClick={() => setActiveTab('foundation')}
        >
          Social Mission Text
        </button>
      </div>

      <div style={{ marginTop: '20px' }}>
        {activeTab === 'homepage' && <AdminHomepageSection />}
        {activeTab === 'seo' && <AdminSEOSection />}
        {activeTab === 'foundation' && <AdminFoundationSection />}
      </div>
    </section>
  )
}

function AdminHomepageSection() {
  const [content, setContent] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('shubhsadi_homepage_content_v1') || '{}')
    } catch {
      return {}
    }
  })
  const [msg, setMsg] = useState('')

  function save(e) {
    e.preventDefault()
    localStorage.setItem('shubhsadi_homepage_content_v1', JSON.stringify(content))
    addAdminLog('homepage-updated', 'content', 'Updated homepage hero content.')
    setMsg('Homepage content saved!')
    setTimeout(() => setMsg(''), 2500)
  }

  return (
    <form onSubmit={save} className="admin-form">
      <h4>Homepage Hero Section Customization</h4>
      {msg && <div className="admin-notice-banner success">✓ {msg}</div>}

      <div className="admin-form-group">
        <label>Hero Headline</label>
        <input
          value={content.heading || ''}
          onChange={(e) => setContent({ ...content, heading: e.target.value })}
          placeholder="Find Someone Who Makes Life More Beautiful."
        />
      </div>

      <div className="admin-form-group">
        <label>Hero Subtitle</label>
        <textarea
          rows={3}
          value={content.subtitle || ''}
          onChange={(e) => setContent({ ...content, subtitle: e.target.value })}
          placeholder="Discover meaningful matches, connect with families, and take the first step towards a happy future."
        />
      </div>

      <button type="submit" className="button button-primary">
        Save Homepage Text
      </button>
    </form>
  )
}

function AdminSEOSection() {
  const [seo, setSeo] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('shubhsadi_seo_meta_v1') ||
          JSON.stringify({
            siteTitle: 'ShubhSadi | Rishtey Jo Dil Se Judey – Premium Indian Matrimony',
            metaDescription:
              'Discover thoughtful, family-oriented Indian matrimonial connections with a warm haldi aesthetic.',
            canonicalUrl: 'https://shubhsadi.com/',
          })
      )
    } catch {
      return { siteTitle: '', metaDescription: '', canonicalUrl: '' }
    }
  })
  const [msg, setMsg] = useState('')

  function save(e) {
    e.preventDefault()
    localStorage.setItem('shubhsadi_seo_meta_v1', JSON.stringify(seo))
    addAdminLog('seo-updated', 'seo', 'Updated website SEO meta tags.')
    setMsg('SEO metadata saved!')
    setTimeout(() => setMsg(''), 2500)
  }

  return (
    <form onSubmit={save} className="admin-form">
      <h4>Search Engine Optimization (SEO) &amp; Open Graph</h4>
      {msg && <div className="admin-notice-banner success">✓ {msg}</div>}

      <div className="admin-form-group">
        <label>Default Title Tag</label>
        <input
          value={seo.siteTitle}
          onChange={(e) => setSeo({ ...seo, siteTitle: e.target.value })}
        />
      </div>

      <div className="admin-form-group">
        <label>Default Meta Description</label>
        <textarea
          rows={3}
          value={seo.metaDescription}
          onChange={(e) => setSeo({ ...seo, metaDescription: e.target.value })}
        />
      </div>

      <div className="admin-form-group">
        <label>Canonical Site Base URL</label>
        <input
          value={seo.canonicalUrl}
          onChange={(e) => setSeo({ ...seo, canonicalUrl: e.target.value })}
        />
      </div>

      <button type="submit" className="button button-primary">
        Save SEO Settings
      </button>
    </form>
  )
}

function AdminFoundationSection() {
  const [data, setData] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('shubhsadi_foundation_content_v1') ||
          JSON.stringify({
            heading: 'The ShubhSadi Social Mission & Foundation',
            subtitle: 'Supporting daughters from financially weak families with dignified marriage assistance.',
          })
      )
    } catch {
      return { heading: '', subtitle: '' }
    }
  })
  const [msg, setMsg] = useState('')

  function save(e) {
    e.preventDefault()
    localStorage.setItem('shubhsadi_foundation_content_v1', JSON.stringify(data))
    addAdminLog('foundation-updated', 'content', 'Updated foundation narrative.')
    setMsg('Social mission content updated!')
    setTimeout(() => setMsg(''), 2500)
  }

  return (
    <form onSubmit={save} className="admin-form">
      <h4>Social Mission Narrative Customizer</h4>
      {msg && <div className="admin-notice-banner success">✓ {msg}</div>}

      <div className="admin-form-group">
        <label>Mission Title</label>
        <input
          value={data.heading}
          onChange={(e) => setData({ ...data, heading: e.target.value })}
        />
      </div>

      <div className="admin-form-group">
        <label>Mission Narrative Subtitle</label>
        <textarea
          rows={3}
          value={data.subtitle}
          onChange={(e) => setData({ ...data, subtitle: e.target.value })}
        />
      </div>

      <button type="submit" className="button button-primary">
        Save Mission Text
      </button>
    </form>
  )
}

/* ==========================================================================
   MODULE H: LANGUAGES & TRANSLATIONS (/admin/languages)
   ========================================================================== */

function AdminLanguages() {
  return (
    <section className="admin-panel full-width">
      <div className="panel-header">
        <div>
          <h3>Supported Indian Regional Languages</h3>
          <p className="panel-desc">
            ShubhSadi supports 10 major Indian languages in their native scripts with complete i18n translation parity.
          </p>
        </div>
      </div>

      <div className="admin-table-container">
        <table className="admin-data-table">
          <thead>
            <tr>
              <th>Language</th>
              <th>Native Script</th>
              <th>ISO Code</th>
              <th>Script Family</th>
              <th>Translation Parity</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {supportedLanguages.map((lang) => (
              <tr key={lang.code}>
                <td>
                  <strong>{lang.name}</strong>
                </td>
                <td style={{ fontSize: '15px', fontWeight: '600', color: 'var(--color-primary-dark)' }}>
                  {lang.native}
                </td>
                <td>
                  <code>{lang.code}</code>
                </td>
                <td>{lang.script}</td>
                <td>
                  <span className="badge-pill" style={{ background: '#E8F5E9', color: '#2E7D32', border: '1px solid #C8E6C9' }}>
                    100% Complete
                  </span>
                </td>
                <td>
                  <span className="status-badge active">Active in Navbar</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

/* ==========================================================================
   MODULE I: REPORTS & ANALYTICS (/admin/reports-analytics)
   ========================================================================== */

function AdminReportsAnalytics() {
  const accounts = getDemoAccounts()
  const reports = getReports()
  const enquiries = getContactEnquiries()
  const logs = getAdminLogs()

  const brides = demoProfiles.filter((p) => p.gender === 'Bride').length
  const grooms = demoProfiles.filter((p) => p.gender === 'Groom').length
  const approved = demoProfiles.filter((p) => getApprovalStatus(p.profileId) === 'approved').length

  return (
    <section className="admin-panel full-width">
      <div className="panel-header">
        <div>
          <h3>Reports, Analytics &amp; Audit Logs</h3>
          <p className="panel-desc">
            Real client-side operational statistics. No fabricated counters or mock revenue figures.
          </p>
        </div>
      </div>

      <div className="admin-stat-cards-grid">
        <div className="admin-stat-card">
          <span>Active Profiles</span>
          <strong>{demoProfiles.length}</strong>
          <small>{brides} Brides · {grooms} Grooms</small>
        </div>
        <div className="admin-stat-card">
          <span>Local Member Accounts</span>
          <strong>{accounts.length}</strong>
          <small>Created via registration</small>
        </div>
        <div className="admin-stat-card">
          <span>Approval Percentage</span>
          <strong>{Math.round((approved / demoProfiles.length) * 100)}%</strong>
          <small>{approved} of {demoProfiles.length} verified</small>
        </div>
        <div className="admin-stat-card">
          <span>Customer Helpline Inquiries</span>
          <strong>{enquiries.length}</strong>
          <small>Contact form submissions</small>
        </div>
      </div>

      <div style={{ marginTop: '28px' }}>
        <h4>Administrative Audit Trail (Last 100 Events)</h4>
        <div className="admin-log-list" style={{ maxHeight: '420px', overflowY: 'auto' }}>
          {logs.map((log) => (
            <div key={log.id} className="admin-log-row">
              <span className="log-badge">{log.action}</span>
              <span className="log-desc">{log.description}</span>
              <time className="log-time">{new Date(log.createdAt).toLocaleString()}</time>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ==========================================================================
   MODULE H2: SETTINGS & PLATFORM GOVERNANCE (/admin/settings)
   ========================================================================== */

function AdminSettings() {
  const session = getMasterAdminSession()
  return (
    <section className="admin-panel full-width">
      <div className="panel-header">
        <div>
          <h3>Platform Governance &amp; Security Architecture</h3>
          <p className="panel-desc">
            Technical disclosures, prototype boundaries, and production roadmap.
          </p>
        </div>
      </div>

      <div className="admin-warning" style={{ marginBlock: '16px 24px' }}>
        <strong>🛡️ Administrative Prototype Boundaries:</strong>
        <p>{ADMIN_SECURITY_DISCLAIMER}</p>
      </div>

      <div className="admin-settings-card">
        <h4>Current Master Admin Session</h4>
        <p><strong>Administrator:</strong> {session?.fullName || 'Master Administrator'}</p>
        <p><strong>Email:</strong> {session?.email || 'master.admin@shubhsadi.local'}</p>
        <p><strong>Role:</strong> Master Admin (Full Platform Control)</p>
        <p><strong>Session Active Since:</strong> {session?.loggedInAt ? new Date(session.loggedInAt).toLocaleString() : 'Active'}</p>
      </div>

      <div className="admin-settings-card" style={{ marginTop: '20px' }}>
        <h4>Production Deployment Requirements</h4>
        <ul style={{ paddingLeft: '20px', lineHeight: 1.8, fontSize: '14px', color: 'var(--color-text-secondary)' }}>
          <li>Server-side session management with secure, HTTP-only, SameSite cookies.</li>
          <li>Database-backed Role-Based Access Control (RBAC) preventing unauthorized API requests.</li>
          <li>Argon2id or Bcrypt password hashing enforced on the authentication server.</li>
          <li>Multi-Factor Authentication (MFA / TOTP) for all Master Admin sign-ins.</li>
          <li>Immutable server-side audit logs with client IP, timestamp, and action logging.</li>
        </ul>
      </div>
    </section>
  )
}
