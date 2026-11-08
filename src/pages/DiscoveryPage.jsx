import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../context/AuthContext'
import { demoProfiles } from '../data/demoProfiles'
import { calculateCompatibility, defaultWeights, filterProfiles, formatActivity, sortProfiles } from '../services/matchmaking'
import { getProfile } from '../utils/profileStore'
import { deleteSearch, getSavedSearches, getShortlist, saveSearch, toggleShortlist } from '../utils/searchStore'
import { addActivity, addNotification, getBlocked, recordViewed, sendInterest } from '../utils/dashboardStore'
import { getCatalogOptions } from '../services/catalogService'
import { canAccess } from '../services/membershipService'
import SEOHead from '../components/common/SEOHead'
import ReportModal from '../components/common/ReportModal'
import { PageBreadcrumbs } from '../components/layout/PageHeader'
import { maskPhone, maskEmail, sanitizeInput } from '../utils/security'

const initialFilters = {
  mode: 'all',
  query: '',
  ageMin: '',
  ageMax: '',
  religion: '',
  community: '',
  motherTongue: '',
  education: '',
  profession: '',
  city: '',
  maritalStatus: '',
  diet: '',
  minCompleteness: '',
  demoVerified: false,
}

const choices = {
  religion: ['Hindu', 'Muslim', 'Sikh', 'Christian', 'Jain', 'Buddhist'],
  community: ['General', 'Brahmin', 'Khatri', 'Rajput', 'Jain', 'Other'],
  motherTongue: ['Hindi', 'English', 'Marathi', 'Bengali', 'Gujarati', 'Punjabi', 'Tamil', 'Telugu'],
  education: ["Bachelor's Degree", "Master's Degree", 'Doctorate', 'Professional Qualification'],
  profession: ['Architect', 'Product Designer', 'Software Engineer', 'Doctor', 'Teacher', 'Entrepreneur', 'Civil Engineer', 'Consultant'],
  city: ['Mumbai', 'Pune', 'Delhi', 'Bengaluru', 'Lucknow', 'Kolkata', 'Ahmedabad', 'Jaipur', 'Hyderabad', 'Chennai'],
  maritalStatus: ['Never married', 'Divorced'],
  diet: ['Vegetarian', 'Non-Vegetarian', 'Eggetarian', 'Vegan'],
}

export default function DiscoveryPage() {
  const { t } = useTranslation()
  const { account } = useAuth()
  const location = useLocation()
  const currentProfile = account ? getProfile(account) : { profileId: 'guest-preview', accountId: 'guest' }
  const blockedIds = useMemo(() => (account ? getBlocked(account.id) : []), [account])

  const [filters, setFilters] = useState(() => {
    const params = new URLSearchParams(location.search)
    const paramGender = params.get('gender') || (location.pathname.includes('brides') ? 'Bride' : location.pathname.includes('grooms') ? 'Groom' : 'all')
    const paramQuery = params.get('filter') || params.get('query') || ''
    const paramReligion = params.get('religion') || ''
    const paramCommunity = params.get('community') || ''
    const paramMotherTongue = params.get('motherTongue') || ''
    const paramCity = params.get('city') || ''
    const paramAgeMin = params.get('ageMin') || ''
    const paramAgeMax = params.get('ageMax') || ''
    return {
      ...initialFilters,
      mode: paramGender,
      query: paramQuery,
      religion: paramReligion,
      community: paramCommunity,
      motherTongue: paramMotherTongue,
      city: paramCity,
      ageMin: paramAgeMin,
      ageMax: paramAgeMax,
    }
  })

  // Synchronize filters when location changes (from homepage search or category clicks)
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const paramGender = params.get('gender') || (location.pathname.includes('brides') ? 'Bride' : location.pathname.includes('grooms') ? 'Groom' : 'all')
    const paramQuery = params.get('filter') || params.get('query') || ''
    const paramReligion = params.get('religion') || ''
    const paramCommunity = params.get('community') || ''
    const paramMotherTongue = params.get('motherTongue') || ''
    const paramCity = params.get('city') || ''
    const paramAgeMin = params.get('ageMin') || ''
    const paramAgeMax = params.get('ageMax') || ''
    
    setFilters((prev) => ({
      ...prev,
      mode: paramGender,
      query: paramQuery,
      religion: paramReligion,
      community: paramCommunity,
      motherTongue: paramMotherTongue,
      city: paramCity,
      ageMin: paramAgeMin,
      ageMax: paramAgeMax,
    }))
    if (paramQuery) {
      setSearchInput(paramQuery)
    }
  }, [location.search, location.pathname])
  const [searchInput, setSearchInput] = useState(() => {
    const params = new URLSearchParams(location.search)
    return params.get('filter') || params.get('query') || ''
  })
  const [sort, setSort] = useState(
    location.pathname.includes('recent')
      ? 'active'
      : location.pathname.includes('recommended')
      ? 'compatibility'
      : 'latest'
  )
  const [page, setPage] = useState(1)
  const [filterOpen, setFilterOpen] = useState(false)
  const [shortlist, setShortlist] = useState(() => (account ? getShortlist(account.id) : []))
  const [savedSearches, setSavedSearches] = useState(() => (account ? getSavedSearches(account.id) : []))
  const [selected, setSelected] = useState(null)
  const [reportingProfile, setReportingProfile] = useState(null)
  const [notice, setNotice] = useState('')
  const [breakdown, setBreakdown] = useState(null)

  const dynamicChoices = {
    ...choices,
    religion: getCatalogOptions('religions'),
    community: getCatalogOptions('communities'),
  }
  const perPage = 8

  // Debounce search query input by 250ms for performance
  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters((prev) => ({ ...prev, query: sanitizeInput(searchInput) }))
      setPage(1)
    }, 250)
    return () => clearTimeout(timer)
  }, [searchInput])

  // Filter out blocked profiles strictly
  const unblockedCandidates = useMemo(() => {
    return demoProfiles.filter((candidate) => !blockedIds.includes(candidate.profileId))
  }, [blockedIds])

  const results = useMemo(
    () => sortProfiles(filterProfiles(unblockedCandidates, filters, currentProfile), sort, currentProfile),
    [unblockedCandidates, filters, sort, currentProfile]
  )

  const visible = results.slice(0, page * perPage)
  const activeCount = Object.entries(filters).filter(([key, value]) => key !== 'mode' && value !== '' && value !== false).length

  function update(key, value) {
    if (key === 'demoVerified' && value && account && !canAccess(account.id, 'advanced-search')) {
      setNotice('Demo Verified filtering is a premium preview. Choose Silver or above to unlock it.')
      return
    }
    setFilters({ ...filters, [key]: value })
    setPage(1)
  }

  function clearAll() {
    setSearchInput('')
    setFilters({ ...initialFilters, mode: filters.mode })
    setPage(1)
  }

  function saveCurrentSearch() {
    if (!account) {
      setNotice('Please sign in to save your searches.')
      return
    }
    const name = window.prompt('Name this saved search:')
    if (!name?.trim()) return
    const next = saveSearch(account.id, { name: name.trim(), filters })
    setSavedSearches([...savedSearches, next])
    setNotice('Search criteria saved in your local demonstration profile.')
  }

  function removeSaved(id) {
    if (!account) return
    deleteSearch(account.id, id)
    setSavedSearches(savedSearches.filter((item) => item.id !== id))
  }

  function handleShare(profile) {
    const url = `${window.location.origin}/matches?filter=${encodeURIComponent(profile.profileId)}`
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => {
        setNotice(`Link to ${profile.firstName}'s biodata copied to clipboard!`)
      }).catch(() => {
        setNotice(`Biodata Link: ${url}`)
      })
    } else {
      setNotice(`Biodata Link: ${url}`)
    }
  }

  function toggle(profileId) {
    if (!account) {
      setNotice('Please sign in to shortlist profiles.')
      return
    }
    const next = toggleShortlist(account.id, profileId)
    setShortlist(next)
    setNotice(next.includes(profileId) ? 'Profile added to your shortlist.' : 'Profile removed from your shortlist.')
  }

  function send(profile) {
    if (!account) {
      setNotice('Please sign in to send expressions of interest.')
      return
    }
    if (!window.confirm(`Send an expression of interest to ${profile.firstName} ${profile.lastName}?`)) return
    const response = sendInterest(currentProfile.profileId, profile.profileId)
    if (response.interest) {
      addNotification(
        profile.profileId,
        'New demo interest',
        `${currentProfile.firstName || 'A candidate'} sent you an expression of interest.`,
        '/dashboard/interests'
      )
      addActivity(
        currentProfile.profileId,
        'interest-sent',
        `Sent an illustrative interest to ${profile.profileId}.`,
        profile.profileId
      )
    }
    setNotice(response.error === 'ALREADY_SENT' ? 'This demo interest is already pending.' : 'Expression of interest sent locally.')
  }

  const pageTitle =
    filters.mode === 'Bride'
      ? 'Search Brides – Premium Indian Matrimony'
      : filters.mode === 'Groom'
      ? 'Search Grooms – Premium Indian Matrimony'
      : location.pathname.includes('recommended')
      ? 'Recommended Matches – ShubhSadi'
      : location.pathname.includes('recent')
      ? 'Recently Active Matches – ShubhSadi'
      : 'Matrimonial Matches & Partner Discovery – ShubhSadi'

  return (
    <section className="discovery-page">
      <SEOHead
        title={pageTitle}
        description="Browse thoughtful, family-first Indian matrimonial profiles with transparent compatibility and verified preferences."
        canonical="https://shubhsadi.com/matches"
      />

      <div className="container">
        <PageBreadcrumbs
          items={[
            { label: t('common.home', 'Home'), to: '/' },
            {
              label:
                filters.mode === 'Bride'
                  ? t('search.brides', 'Search Brides (वधू)')
                  : filters.mode === 'Groom'
                  ? t('search.grooms', 'Search Grooms (वर)')
                  : t('common.findMatches', 'Find Matches'),
            },
          ]}
        />

        <div className="discovery-header">
          <div>
            <p className="eyebrow">{t('common.brandName', 'ShubhSadi')} Matchmaking · {t('common.tagline', 'Rishtey Jo Dil Se Judey')}</p>
            <h1>
              {filters.mode === 'Bride'
                ? t('search.brides', 'Find suitable brides')
                : filters.mode === 'Groom'
                ? t('search.grooms', 'Find suitable grooms')
                : location.pathname.includes('recommended')
                ? t('common.recommended', 'Suggested matches for you')
                : location.pathname.includes('recent')
                ? 'Recently active candidates'
                : t('search.title', 'Find your life partner')}{' '}
              <em>with family trust.</em>
            </h1>
            <p>
              {t('search.subtitle', 'Browse authentic candidate profiles across all Indian communities with complete photo and contact privacy.')}
            </p>
          </div>
          <div className="discovery-actions">
            <Link to="/" className="button button-light">
              {t('common.returnHome', '← Home')}
            </Link>
            <button className="button button-outline" type="button" onClick={saveCurrentSearch}>
              {t('common.save', 'Save search')}
            </button>
            <button
              className="button button-primary mobile-filter-button"
              type="button"
              onClick={() => setFilterOpen(true)}
            >
              {t('search.filters', 'Filters')} {activeCount ? `(${activeCount})` : ''}
            </button>
          </div>
        </div>

        {notice && (
          <p className="profile-notice" role="status">
            {notice}
          </p>
        )}

        <div className="discovery-tabs">
          {[
            ['/matches', t('search.allCandidates', 'All Matches')],
            ['/search-brides', t('search.brides', 'Brides (वधू)')],
            ['/search-grooms', t('search.grooms', 'Grooms (वर)')],
            ['/recommended-matches', t('common.recommended', 'Suggested Matches')],
            ['/recently-active', 'Recently Active'],
          ].map(([path, label]) => (
            <Link className={location.pathname === path ? 'active' : ''} key={path} to={path}>
              {label}
            </Link>
          ))}
        </div>

        <div className="discovery-layout">
          <aside className={`filter-panel${filterOpen ? ' open' : ''}`}>
            <div className="filter-heading">
              <h2>{t('search.filters', 'Refine your search')}</h2>
              <button className="text-button" type="button" onClick={() => setFilterOpen(false)}>
                {t('common.cancel', 'Close')}
              </button>
            </div>

            <label>
              {t('search.keyword', 'Search by name or profile ID')}
              <input
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder={t('search.keywordPlaceholder', 'Try Aarohi or SS-DEMO…')}
              />
            </label>

            <label>
              {t('search.filterMode', 'Profile type')}
              <select value={filters.mode} onChange={(event) => update('mode', event.target.value)}>
                <option value="all">{t('search.allCandidates', 'All eligible matches')}</option>
                <option value="Bride">{t('search.brides', 'Brides only')}</option>
                <option value="Groom">{t('search.grooms', 'Grooms only')}</option>
              </select>
            </label>

            <div className="filter-range">
              <label>
                Age from
                <input
                  type="number"
                  min="18"
                  max="80"
                  value={filters.ageMin}
                  onChange={(event) => update('ageMin', event.target.value)}
                  placeholder="Min"
                />
              </label>
              <label>
                Age to
                <input
                  type="number"
                  min="18"
                  max="80"
                  value={filters.ageMax}
                  onChange={(event) => update('ageMax', event.target.value)}
                  placeholder="Max"
                />
              </label>
            </div>

            {Object.entries(dynamicChoices).map(([key, values]) => (
              <label key={key}>
                {key.replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase())}
                <select value={filters[key]} onChange={(event) => update(key, event.target.value)}>
                  <option value="">Any {key}</option>
                  {values.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </label>
            ))}

            <label>
              Profile completeness
              <select value={filters.minCompleteness} onChange={(event) => update('minCompleteness', event.target.value)}>
                <option value="">Any completeness</option>
                <option value="70">70% or more</option>
                <option value="85">85% or more</option>
              </select>
            </label>

            <label className="check-label">
              <input
                type="checkbox"
                checked={filters.demoVerified}
                onChange={(event) => update('demoVerified', event.target.checked)}
              />{' '}
              Demo Verified only
            </label>
            <small className="filter-help">
              Verification is simulated metadata in this demonstration, not legal identity verification.
            </small>

            <button className="button button-outline clear-filters" type="button" onClick={clearAll}>
              {t('search.clearFilters', 'Clear all filters')}
            </button>

            <div className="saved-searches">
              <h3>Saved searches</h3>
              {savedSearches.length ? (
                savedSearches.map((item) => (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setFilters(item.filters)
                        setPage(1)
                      }}
                    >
                      {item.name}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeSaved(item.id)}
                      aria-label={`Delete ${item.name}`}
                    >
                      ×
                    </button>
                  </div>
                ))
              ) : (
                <small>No saved searches yet.</small>
              )}
            </div>
          </aside>

          <main className="results-area">
            <div className="results-toolbar">
              <div>
                <strong>{results.length}</strong> profiles found{' '}
                <span>· {activeCount} filters active</span>
              </div>
              <label>
                {t('search.sort', 'Sort by')}
                <select value={sort} onChange={(event) => setSort(event.target.value)}>
                  <option value="latest">{t('search.sortLatest', 'Latest profiles')}</option>
                  <option value="active">{t('search.sortActive', 'Recently active')}</option>
                  <option value="ageAsc">Age: low to high</option>
                  <option value="ageDesc">Age: high to low</option>
                  <option value="education">Education level</option>
                  <option value="completeness">Profile completeness</option>
                  <option value="compatibility">{t('search.sortCompatibility', 'Compatibility score')}</option>
                </select>
              </label>
            </div>

            <div className="filter-chips">
              {Object.entries(filters)
                .filter(([key, value]) => key !== 'mode' && value !== '' && value !== false)
                .map(([key, value]) => (
                  <button key={key} type="button" onClick={() => update(key, '')}>
                    {key}: {String(value)} ×
                  </button>
                ))}
            </div>

            {visible.length ? (
              <>
                <div className="discovery-results">
                  {visible.map((profile) => (
                    <ResultCard
                      key={profile.profileId}
                      profile={profile}
                      currentProfile={currentProfile}
                      shortlisted={shortlist.includes(profile.profileId)}
                      onShortlist={() => toggle(profile.profileId)}
                      onSend={() => send(profile)}
                      onView={() => {
                        if (account) recordViewed(currentProfile.profileId, profile.profileId)
                        setSelected(profile)
                      }}
                      onBreakdown={() => setBreakdown(profile)}
                      onReport={() => setReportingProfile(profile)}
                      onShare={() => handleShare(profile)}
                    />
                  ))}
                </div>
                {visible.length < results.length ? (
                  <button
                    className="button button-outline load-more"
                    type="button"
                    onClick={() => setPage(page + 1)}
                  >
                    Load more profiles ({results.length - visible.length} remaining)
                  </button>
                ) : (
                  <p className="end-results">You have viewed all matching illustrative profiles.</p>
                )}
              </>
            ) : (
              <EmptyState onClear={clearAll} />
            )}
          </main>
        </div>
      </div>

      {selected && (
        <DetailModal
          profile={selected}
          currentProfile={currentProfile}
          onClose={() => setSelected(null)}
          onBreakdown={() => {
            setBreakdown(selected)
            setSelected(null)
          }}
          onReport={() => {
            setReportingProfile(selected)
            setSelected(null)
          }}
          onSend={() => send(selected)}
          onShare={() => handleShare(selected)}
        />
      )}

      {breakdown && (
        <Breakdown
          profile={breakdown}
          currentProfile={currentProfile}
          onClose={() => setBreakdown(null)}
        />
      )}

      {reportingProfile && (
        <ReportModal
          profile={reportingProfile}
          currentProfile={currentProfile}
          onClose={() => setReportingProfile(null)}
          onSuccess={(msg) => setNotice(msg)}
        />
      )}
    </section>
  )
}

function ResultCard({
  profile,
  currentProfile,
  shortlisted,
  onShortlist,
  onSend,
  onView,
  onBreakdown,
  onReport,
  onShare,
}) {
  const match = calculateCompatibility(profile, currentProfile)
  return (
    <article className="result-card">
      <div className="result-card-media">
        {profile.photoUrl ? (
          <img
            src={profile.photoUrl}
            alt={`${profile.firstName} ${profile.lastName}`}
            className="result-card-photo"
            loading="lazy"
            decoding="async"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
              const fallback = e.currentTarget.parentElement.querySelector('.avatar-fallback')
              if (fallback) fallback.style.display = 'grid'
            }}
          />
        ) : null}
        <div
          className={`result-avatar avatar-${profile.gender.toLowerCase()} avatar-fallback`}
          style={{ display: profile.photoUrl ? 'none' : 'grid' }}
        >
          <span>{profile.firstName.slice(0, 1)}</span>
          <small>VERIFIED</small>
        </div>
      </div>
      <div className="result-card-body">
        <div className="result-card-title">
          <div>
            <p className="profile-id">{profile.profileId}</p>
            <h2>
              {profile.firstName} {profile.lastName}, {profile.age}
            </h2>
          </div>
          <span className="match-score">
            {match.score}%<small>preference match</small>
          </span>
        </div>
        <p>
          {profile.city}, {profile.state} · {profile.highestEducation}
        </p>
        <p>
          {profile.occupation} · {profile.religion} · {profile.motherTongue}
        </p>
        <div className="result-meta">
          <span>{profile.completeness}% complete</span>
          <span>{profile.demoVerification}</span>
          <span>{formatActivity(profile.lastActive)}</span>
        </div>
        <div className="result-actions">
          <button className="button button-primary" type="button" onClick={onView}>
            View profile
          </button>
          <button className="button button-outline" type="button" onClick={onShortlist}>
            {shortlisted ? 'Shortlisted ✓' : 'Shortlist'}
          </button>
          <button className="text-button" type="button" onClick={onSend}>
            Send interest
          </button>
          <button className="text-button" type="button" onClick={onBreakdown}>
            Why this match?
          </button>
          <button className="text-button" type="button" onClick={onShare} title="Share biodata link">
            Share
          </button>
          <button className="text-button danger" type="button" onClick={onReport} title="Report concern">
            Report
          </button>
        </div>
      </div>
    </article>
  )
}

function EmptyState({ onClear }) {
  const { t } = useTranslation()
  return (
    <div className="empty-search">
      <span aria-hidden="true">⌕</span>
      <h2>{t('search.noResults', 'No matching profiles found.')}</h2>
      <p>
        {t('search.noResultsTip', 'Try expanding the age range, selecting another location or removing an optional filter to discover more candidates.')}
      </p>
      <button className="button button-outline" type="button" onClick={onClear}>
        {t('search.clearFilters', 'Clear all filters')}
      </button>
    </div>
  )
}

function DetailModal({ profile, currentProfile, onClose, onBreakdown, onReport, onSend, onShare }) {
  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <article
        className="match-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-profile-name"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close profile">
          ×
        </button>
        <div className="modal-avatar-header">
          {profile.photoUrl ? (
            <img
              src={profile.photoUrl}
              alt={`${profile.firstName} ${profile.lastName}`}
              className="modal-photo"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
                const fallback = e.currentTarget.parentElement.querySelector('.modal-avatar')
                if (fallback) fallback.style.display = 'grid'
              }}
            />
          ) : null}
          <div
            className={`modal-avatar avatar-${profile.gender.toLowerCase()}`}
            style={{ display: profile.photoUrl ? 'none' : 'grid' }}
          >
            {profile.firstName.slice(0, 1)}
          </div>
        </div>
        <p className="eyebrow">Demonstration Biodata · {profile.profileId}</p>
        <h2 id="modal-profile-name">
          {profile.firstName} {profile.lastName}, {profile.age}
        </h2>
        <p>
          {profile.city}, {profile.state} · {profile.highestEducation} · {profile.occupation}
        </p>
        <div className="modal-details">
          <span>{profile.religion} · {profile.community}</span>
          <span>{profile.motherTongue} · {profile.maritalStatus}</span>
          <span>{profile.diet} · {profile.familyType} family</span>
          <span>{profile.incomeVisible ? profile.income : 'Annual income private'}</span>
          <span>Mobile: {maskPhone(profile.mobile, false)}</span>
          <span>Email: {maskEmail(profile.email, false)}</span>
        </div>
        <div className="prototype-notice">
          <strong>Privacy &amp; Safety Note</strong>
          <p>
            Contact details remain protected until mutual interest is accepted. This is synthetic demonstration data.
          </p>
        </div>
        <div className="button-row">
          <button className="button button-primary" type="button" onClick={onSend}>
            Send interest
          </button>
          <button className="button button-outline" type="button" onClick={onBreakdown}>
            View match breakdown
          </button>
          <button className="button button-outline" type="button" onClick={onShare}>
            Share Profile
          </button>
          <button className="text-button danger" type="button" onClick={onReport}>
            Report concern
          </button>
        </div>
      </article>
    </div>
  )
}

function Breakdown({ profile, currentProfile, onClose }) {
  const result = calculateCompatibility(profile, currentProfile, defaultWeights)
  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <article
        className="match-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="breakdown-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close breakdown">
          ×
        </button>
        <p className="eyebrow">Transparent Matchmaking · {profile.profileId}</p>
        <h2 id="breakdown-title">
          {result.score}% <em>preference compatibility</em>
        </h2>
        <div className="breakdown-list">
          {result.factors.map((factor) => (
            <div key={factor.key}>
              <span>{factor.label}</span>
              <strong>
                {factor.score}%<small>{factor.contribution}% factor contribution</small>
              </strong>
            </div>
          ))}
        </div>
        <div className="prototype-notice">
          <strong>Compatibility Transparency</strong>
          <p>
            Compatibility score is a transparent, rule-based comparison of preferred age, education, city, profession, and lifestyle. It is not a guarantee of marriage success.
          </p>
        </div>
        <button className="button button-primary" type="button" onClick={onClose}>
          Close breakdown
        </button>
      </article>
    </div>
  )
}
