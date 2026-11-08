import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import SEOHead from '../components/common/SEOHead'
import { demoProfiles } from '../data/demoProfiles'

const defaultFaqs = [
  [
    'What is ShubhSadi?',
    'ShubhSadi is a premium, inclusive Indian matrimonial platform designed to help people and families discover thoughtful connections. The website celebrates traditional Indian values with a warm haldi ceremony aesthetic and modern usability.',
  ],
  [
    'How can I create a profile?',
    'Click on "Create Your Profile" or "Register" in the header. Our guided registration asks for basic personal, family, educational, and astrological details with complete auto-draft saving so you never lose progress.',
  ],
  [
    'Can parents create profiles for their children?',
    'Yes, absolutely. ShubhSadi is designed for Indian families. Parents, guardians, and siblings can easily create and manage matrimonial profiles on behalf of their son, daughter, brother, or sister.',
  ],
  [
    'How can I find suitable matches?',
    'Use our Partner Search panel or Browse Categories to filter candidate biodatas by age, religion, community, mother tongue, education, profession, and city according to your preferences.',
  ],
  [
    'How can I send interest?',
    'When viewing any candidate biodata, click "Send Interest" to express your family\'s interest respectfully. Once the candidate accepts, contact details become mutually visible.',
  ],
  [
    'Is registration free?',
    'Yes, registration and profile creation on ShubhSadi are 100% free. You can browse profiles, set preferences, and receive interest requests without any fee.',
  ],
  [
    'How can I manage my profile?',
    'Log in and navigate to "My Biodata" or "Account Settings". You can update personal details, change photo visibility, manage your shortlist, or temporarily hide your profile at any time.',
  ],
  [
    'How can I contact ShubhSadi?',
    'You can visit our dedicated Contact page or reach our family helpline directly at +91 98765 43210 (Mon–Sat, 9:00 AM – 7:00 PM IST) or via email at support@shubhsadi.com.',
  ],
]

const traditions = [
  {
    tag: 'Haldi Ceremony',
    title: 'The Sacred Haldi Blessing',
    description: 'Golden turmeric blessings signifying inner radiance, purification, and the joyful auspicious beginning of matrimonial life.',
    image: '/images/wedding/wedding-haldi.jpg',
  },
  {
    tag: 'Sacred Mandap',
    title: 'The Wedding Mandap & Phere',
    description: 'The sanctified canopy where two families unite in solemn prayer, guided by ancestral blessings and eternal marital vows.',
    image: '/images/wedding/wedding-mandap.jpg',
  },
  {
    tag: 'Sikh Anand Karaj',
    title: 'Sikh Wedding Traditions',
    description: 'The auspicious Anand Karaj ceremony with sacred hymns, joyful family bonding, and heartfelt prayers for a blissful union.',
    image: '/images/wedding/wedding-sikh.jpg',
  },
  {
    tag: 'Muslim Nikah',
    title: 'Muslim Matrimonial Traditions',
    description: 'The solemn and beautiful Nikah ceremony celebrating mutual consent, Quranic blessings, and lifelong companionship.',
    image: '/images/wedding/wedding-muslim.jpg',
  },
  {
    tag: 'Christian Weddings',
    title: 'Christian Marriage Ceremonies',
    description: 'Sacred church vows of unconditional love, mutual respect, and family celebration witnessed by loved ones.',
    image: '/images/wedding/wedding-christian.jpg',
  },
  {
    tag: 'Family Blessings',
    title: 'Parents & Elders Blessing',
    description: 'The cornerstone of Indian marriage — respectful guidance, heartfelt prayers, and warm embrace from both families.',
    image: '/images/families/parents-blessing.jpg',
  },
]

const stories = [
  {
    names: 'Ananya & Siddharth',
    location: 'Mumbai & Pune',
    quote: '“A journey that felt comfortable, deeply respectful, and wholeheartedly embraced by both our families from day one.”',
    image: '/images/couples/couple-story-1.jpg',
    detail: 'Family-first biodata match · Married February 2025',
  },
  {
    names: 'Kavya & Arjun',
    location: 'Bengaluru & Hyderabad',
    quote: '“ShubhSadi helped us connect over shared values, cultural traditions, and mutual aspirations with absolute privacy.”',
    image: '/images/couples/couple-story-2.jpg',
    detail: 'Mutual interest connection · Married December 2024',
  },
  {
    names: 'Meera & Rohan',
    location: 'Jaipur & Delhi',
    quote: '“The warm haldi ceremony aesthetic and considered pace made finding our life partner truly dignified and memorable.”',
    image: '/images/couples/couple-story-3.jpg',
    detail: 'Community verified match · Married January 2025',
  },
]

const allCities = [
  'Mumbai', 'Delhi', 'Bengaluru', 'Pune', 'Lucknow', 'Kolkata',
  'Ahmedabad', 'Jaipur', 'Hyderabad', 'Chennai', 'Chandigarh'
]

function SectionHeading({ eyebrow, title, copy }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  )
}

function HomeProfileCard({ profile, t }) {
  return (
    <article className="profile-card">
      <div className="profile-portrait">
        <img
          src={profile.photoUrl}
          alt={`${profile.firstName} ${profile.lastName}`}
          loading="lazy"
          decoding="async"
        />
        <small>{t('common.demoCandidate', 'DEMO CANDIDATE')}</small>
      </div>
      <div className="profile-info">
        <p className="profile-id">{profile.profileId}</p>
        <h3>{profile.firstName}, {profile.age}</h3>
        <p>{profile.occupation} · {profile.city}</p>
        <small>{profile.highestEducation} · {profile.religion} ({profile.community})</small>
      </div>
      <Link className="text-link" to={`/matches?filter=${encodeURIComponent(profile.firstName)}`}>
        {t('common.viewBiodata', 'View Biodata')} <span aria-hidden="true">→</span>
      </Link>
    </article>
  )
}

export default function HomePage() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const [filters, setFilters] = useState({
    gender: 'Bride',
    ageFrom: '21',
    ageTo: '35',
    religion: '',
    community: '',
    motherTongue: '',
    location: '',
  })
  const [validationError, setValidationError] = useState('')
  const [faqOpen, setFaqOpen] = useState(0)

  // Pick top 4 representative demo profiles with real photographs
  const featuredProfiles = useMemo(() => {
    return [
      demoProfiles[0], // Aarohi (Bride)
      demoProfiles[1], // Arjun (Groom)
      demoProfiles[2], // Meera (Bride)
      demoProfiles[3], // Kabir (Groom)
    ].filter(Boolean)
  }, [])

  const categoryCards = useMemo(
    () => [
      {
        title: t('home.categories.bridesTitle', 'Brides'),
        hindi: t('home.categories.bridesHindi', 'सुयोग्य वधू'),
        description: t('home.categories.bridesDesc', 'Explore verified profiles of educated, cultured Indian brides across all professions.'),
        image: '/images/home/category/cat-brides.jpg',
        to: '/matches?gender=Bride',
        tag: t('home.categories.bridesTitle', 'Brides'),
      },
      {
        title: t('home.categories.groomsTitle', 'Grooms'),
        hindi: t('home.categories.groomsHindi', 'सुयोग्य वर'),
        description: t('home.categories.groomsDesc', 'Discover accomplished, well-settled professionals and grooms across India.'),
        image: '/images/home/category/cat-grooms.jpg',
        to: '/matches?gender=Groom',
        tag: t('home.categories.groomsTitle', 'Grooms'),
      },
      {
        title: t('home.categories.religionTitle', 'By Religion'),
        hindi: t('home.categories.religionHindi', 'धर्म अनुसार'),
        description: t('home.categories.religionDesc', 'Find matches honoring Hindu, Muslim, Sikh, Christian, Jain & Buddhist traditions.'),
        image: '/images/home/category/cat-religion.jpg',
        to: '/matches?religion=Hindu',
        tag: t('home.categories.religionTitle', 'Religion'),
      },
      {
        title: t('home.categories.communityTitle', 'By Community'),
        hindi: t('home.categories.communityHindi', 'समुदाय अनुसार'),
        description: t('home.categories.communityDesc', 'Connect within your familiar cultural roots and shared ancestral heritage.'),
        image: '/images/home/category/cat-community.jpg',
        to: '/matches?community=Brahmin',
        tag: t('home.categories.communityTitle', 'Community'),
      },
      {
        title: t('home.categories.languageTitle', 'By Mother Tongue'),
        hindi: t('home.categories.languageHindi', 'मातृभाषा अनुसार'),
        description: t('home.categories.languageDesc', 'Browse profiles by Hindi, Marathi, Punjabi, Bengali, Gujarati, Tamil, Telugu & more.'),
        image: '/images/home/category/cat-language.jpg',
        to: '/matches?motherTongue=Hindi',
        tag: t('home.categories.languageTitle', 'Language'),
      },
      {
        title: t('home.categories.locationTitle', 'By Location'),
        hindi: t('home.categories.locationHindi', 'शहर अनुसार'),
        description: t('home.categories.locationDesc', 'Explore matches across metro cities, regional hubs, and home states.'),
        image: '/images/home/category/cat-location.jpg',
        to: '/matches?city=Mumbai',
        tag: t('home.categories.locationTitle', 'Location'),
      },
    ],
    [t]
  )

  function updateFilter(event) {
    const { name, value } = event.target
    setFilters((prev) => ({ ...prev, [name]: value }))
    if (validationError) setValidationError('')
  }

  function handleReset() {
    setFilters({
      gender: 'Bride',
      ageFrom: '21',
      ageTo: '35',
      religion: '',
      community: '',
      motherTongue: '',
      location: '',
    })
    setValidationError('')
  }

  function handleSearch(event) {
    event.preventDefault()
    const ageFromNum = parseInt(filters.ageFrom, 10)
    const ageToNum = parseInt(filters.ageTo, 10)

    if (ageFromNum && ageFromNum < 18) {
      setValidationError(t('home.search.validationMinAge', 'Minimum age for matrimonial registration is 18 years.'))
      return
    }

    if (ageFromNum && ageToNum && ageFromNum > ageToNum) {
      setValidationError(t('home.search.validationAgeRange', 'Minimum age cannot be greater than maximum age.'))
      return
    }

    const query = new URLSearchParams()
    if (filters.gender) query.set('gender', filters.gender)
    if (filters.ageFrom) query.set('ageMin', filters.ageFrom)
    if (filters.ageTo) query.set('ageMax', filters.ageTo)
    if (filters.religion) query.set('religion', filters.religion)
    if (filters.community) query.set('community', filters.community)
    if (filters.motherTongue) query.set('motherTongue', filters.motherTongue)
    if (filters.location) query.set('city', filters.location)

    navigate(`/matches?${query.toString()}`)
  }

  // Structured Data Schema for Search Engines
  const structuredData = useMemo(() => ({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://shubhsadi.com/#organization',
        name: 'ShubhSadi',
        url: 'https://shubhsadi.com',
        slogan: 'Rishtey Jo Dil Se Judey',
        description: 'A premium, inclusive Indian matrimonial platform celebrating cultural heritage, family dignity, and lifelong connections.',
      },
      {
        '@type': 'WebSite',
        '@id': 'https://shubhsadi.com/#website',
        url: 'https://shubhsadi.com',
        name: 'ShubhSadi Matrimony',
        publisher: { '@id': 'https://shubhsadi.com/#organization' },
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://shubhsadi.com/#faq',
        mainEntity: defaultFaqs.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: a,
          },
        })),
      },
    ],
  }), [])

  return (
    <div className="homepage">
      <SEOHead
        title="ShubhSadi | Rishtey Jo Dil Se Judey – Premium Indian Matrimony"
        description="Discover thoughtful, family-oriented Indian matrimonial connections with a warm haldi aesthetic. ShubhSadi welcomes brides, grooms and families across all communities."
        canonical="https://shubhsadi.com/"
        structuredData={structuredData}
      />

      {/* ====================================================================
          1. FULL-SCREEN WEDDING HERO SECTION
          ==================================================================== */}
      <section className="hero-fullscreen" aria-label="ShubhSadi Indian Matrimonial Hero">
        <div className="hero-content-center">
          <div className="hero-intro-badge">
            <i>✦</i> {t('home.hero.eyebrow', 'Your Journey to a Beautiful Relationship Begins Here')} <i>✦</i>
          </div>

          <h1>
            {t('home.hero.title', 'Find Someone Who Makes Life More Beautiful.')}
          </h1>

          <p className="hero-description">
            {t('home.hero.description', 'Discover meaningful matches, connect with families, and take the first step towards a happy future.')}
          </p>

          <div className="hero-cta-actions">
            <Link className="button button-primary hero-btn-primary" to="/register">
              {t('home.hero.createProfile', 'Create Your Profile')} <span aria-hidden="true">→</span>
            </Link>
            <a className="button hero-btn-secondary" href="#search-panel">
              {t('home.hero.findMatches', 'Find Matches')} <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="hero-trust-bar">
            <span><b>✦</b> {t('home.hero.trustTraditions', 'Welcoming All Indian Traditions')}</span>
            <span><b>✦</b> {t('home.hero.trustParents', 'Trusted by Parents & Families')}</span>
            <span><b>✦</b> {t('home.hero.trustPrivacy', 'Strict Photo & Phone Privacy')}</span>
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. FLOATING PARTNER SEARCH PANEL
          ==================================================================== */}
      <section className="floating-search-wrapper" id="search-panel" aria-label="Partner Search Panel">
        <div className="floating-search-card">
          <div className="floating-search-header">
            <div className="floating-search-header-text">
              <h2>{t('home.search.title', 'Find Your Perfect Match')}</h2>
              <p>{t('home.search.subtitle', 'Start your search with a few simple details.')}</p>
            </div>
            <div className="floating-search-badge">
              <span>✦</span> {t('home.search.badge', 'Verified Matchmaking Preview')}
            </div>
          </div>

          <form className="floating-search-form" onSubmit={handleSearch}>
            <div className="floating-search-fields">
              <div className="floating-search-field">
                <label htmlFor="search-gender">{t('home.search.lookingFor', 'Looking for')}</label>
                <select
                  id="search-gender"
                  name="gender"
                  value={filters.gender}
                  onChange={updateFilter}
                >
                  <option value="Bride">{t('home.search.bride', 'Bride (वधू)')}</option>
                  <option value="Groom">{t('home.search.groom', 'Groom (वर)')}</option>
                </select>
              </div>

              <div className="floating-search-field">
                <label>{t('home.search.ageRange', 'Age Range (Years)')}</label>
                <div className="age-range-inputs">
                  <input
                    type="number"
                    name="ageFrom"
                    min="18"
                    max="75"
                    placeholder="21"
                    value={filters.ageFrom}
                    onChange={updateFilter}
                    aria-label="Minimum Age"
                  />
                  <span className="age-range-separator">{t('home.search.to', 'to')}</span>
                  <input
                    type="number"
                    name="ageTo"
                    min="18"
                    max="75"
                    placeholder="35"
                    value={filters.ageTo}
                    onChange={updateFilter}
                    aria-label="Maximum Age"
                  />
                </div>
              </div>

              <div className="floating-search-field">
                <label htmlFor="search-religion">{t('home.search.religion', 'Religion')}</label>
                <select
                  id="search-religion"
                  name="religion"
                  value={filters.religion}
                  onChange={updateFilter}
                >
                  <option value="">{t('home.search.allReligions', 'All Religions')}</option>
                  <option value="Hindu">Hindu</option>
                  <option value="Muslim">Muslim</option>
                  <option value="Sikh">Sikh</option>
                  <option value="Christian">Christian</option>
                  <option value="Jain">Jain</option>
                  <option value="Buddhist">Buddhist</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="floating-search-field">
                <label htmlFor="search-community">{t('home.search.community', 'Community')}</label>
                <select
                  id="search-community"
                  name="community"
                  value={filters.community}
                  onChange={updateFilter}
                >
                  <option value="">{t('home.search.allCommunities', 'All Communities')}</option>
                  <option value="Brahmin">Brahmin</option>
                  <option value="Rajput">Rajput</option>
                  <option value="Agarwal">Agarwal</option>
                  <option value="Gupta">Gupta</option>
                  <option value="Khatri">Khatri</option>
                  <option value="Gill">Gill</option>
                  <option value="Jain">Jain</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="floating-search-field">
                <label htmlFor="search-tongue">{t('home.search.motherTongue', 'Mother Tongue')}</label>
                <select
                  id="search-tongue"
                  name="motherTongue"
                  value={filters.motherTongue}
                  onChange={updateFilter}
                >
                  <option value="">{t('home.search.allLanguages', 'All Languages')}</option>
                  <option value="Hindi">Hindi</option>
                  <option value="Punjabi">Punjabi</option>
                  <option value="Bengali">Bengali</option>
                  <option value="Marathi">Marathi</option>
                  <option value="Gujarati">Gujarati</option>
                  <option value="Tamil">Tamil</option>
                  <option value="Telugu">Telugu</option>
                  <option value="English">English</option>
                </select>
              </div>

              <div className="floating-search-field">
                <label htmlFor="search-location">{t('home.search.location', 'Location / City')}</label>
                <select
                  id="search-location"
                  name="location"
                  value={filters.location}
                  onChange={updateFilter}
                >
                  <option value="">{t('home.search.allCities', 'All Indian Cities')}</option>
                  {allCities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="floating-search-footer">
              <div className="floating-search-actions">
                <button className="search-submit-btn" type="submit">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  {t('home.search.submitBtn', 'Find Matches')}
                </button>
                <button className="search-reset-btn" type="button" onClick={handleReset}>
                  {t('home.search.clearBtn', 'Clear All')}
                </button>
              </div>

              {validationError && (
                <div className="search-validation-alert" role="alert">
                  <span>⚠️</span> {validationError}
                </div>
              )}
            </div>
          </form>
        </div>
      </section>

      {/* ====================================================================
          3. SECOND SECTION – BROWSE BY CATEGORY ("Start Exploring")
          ==================================================================== */}
      <section className="category-showcase-section">
        <div className="container">
          <SectionHeading
            eyebrow={t('home.categories.eyebrow', 'Diverse Communities & Traditions')}
            title={<>{t('home.categories.title', 'Start Exploring.')}</>}
            copy={t('home.categories.copy', 'Explore profiles and find people who share your values, cultural heritage, and aspirations.')}
          />

          <div className="category-grid">
            {categoryCards.map((card) => (
              <Link to={card.to} key={card.title} className="category-card">
                <div className="category-card-img-wrap">
                  <img
                    src={card.image}
                    alt={`${card.title} matrimonial candidates`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="category-tag-pill">{card.tag}</span>
                </div>
                <div className="category-card-body">
                  <h3>
                    <span>{card.title}</span>
                    <small>{card.hindi}</small>
                  </h3>
                  <p>{card.description}</p>
                  <div className="category-card-action">
                    {t('home.categories.exploreBtn', 'Explore Candidates')} <span aria-hidden="true">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. THIRD SECTION – FEATURED MATCHES ("Meet Some of Our Featured Profiles")
          ==================================================================== */}
      <section className="content-section profiles-section">
        <div className="container">
          <SectionHeading
            eyebrow={t('home.featured.eyebrow', 'Curated Candidate Biodatas')}
            title={<>{t('home.featured.title', 'Meet Some of Our Featured Profiles.')}</>}
            copy={t('home.featured.copy', 'Sample candidate profiles showing education, career, family roots and lifestyle preferences. All photos are deployable local assets.')}
          />
          <div className="profile-grid">
            {featuredProfiles.map((profile) => (
              <HomeProfileCard key={profile.profileId} profile={profile} t={t} />
            ))}
          </div>
          <div className="center-action">
            <Link className="button button-outline" to="/matches">
              {t('home.featured.viewMore', 'View More Profiles')} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ====================================================================
          5. SACRED WEDDING TRADITIONS ACROSS INDIA
          ==================================================================== */}
      <section className="traditions-section">
        <div className="container">
          <SectionHeading
            eyebrow={t('home.traditions.eyebrow', 'Sacred Traditions & Blessings')}
            title={<>{t('home.traditions.title', 'Honoring the rich diversity of Indian marriages.')}</>}
            copy={t('home.traditions.copy', 'Every marriage is a tapestry of auspicious rituals, family blessings, and timeless cultural heritage. ShubhSadi welcomes all traditions with warmth and dignity.')}
          />
          <div className="traditions-grid">
            {traditions.map((item) => (
              <article className="tradition-card" key={item.title}>
                <div className="tradition-img-wrap">
                  <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
                  <span className="tradition-tag">{item.tag}</span>
                </div>
                <div className="tradition-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          6. FOURTH SECTION – HOW SHUBHSADI WORKS (3 Simple Steps)
          ==================================================================== */}
      <section className="steps-section">
        <div className="container">
          <SectionHeading
            eyebrow={t('home.howItWorks.eyebrow', 'Simple 3-Step Journey')}
            title={<>{t('home.howItWorks.title', 'How ShubhSadi works for every family.')}</>}
            copy={t('home.howItWorks.copy', 'Designed so parents, guardians, and brides and grooms can connect easily without confusing technical steps.')}
          />
          <div className="steps-grid steps-grid-three">
            {[
              ['01', t('home.howItWorks.step1Title', 'Create Your Profile (बायोडाटा बनाएं)'), t('home.howItWorks.step1Desc', 'Share a few details about yourself or your family member.')],
              ['02', t('home.howItWorks.step2Title', 'Find Suitable Matches (पसंद के रिश्ते देखें)'), t('home.howItWorks.step2Desc', 'Explore profiles based on your preferences.')],
              ['03', t('home.howItWorks.step3Title', 'Connect With Families (बातचीत शुरू करें)'), t('home.howItWorks.step3Desc', 'Send interest and take the next step together.')],
            ].map(([number, title, text]) => (
              <article className="step-card" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          7. FIFTH SECTION – WHY CHOOSE SHUBHSADI
          ==================================================================== */}
      <section className="values-section">
        <div className="container values-grid">
          <div>
            <SectionHeading
              eyebrow={t('home.whyChoose.eyebrow', 'Why Choose ShubhSadi')}
              title={<>{t('home.whyChoose.title', 'A matrimonial platform built around family trust.')}</>}
              copy={t('home.whyChoose.copy', 'Trust should be designed into every interaction. Our foundation starts with cultural clarity, utmost respect and room for parents and elders to participate.')}
            />
            <Link className="text-link" to="/about">
              {t('home.whyChoose.readMission', 'Read our mission & values')} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="value-list">
            {[
              ['✦', t('home.whyChoose.point1Title', 'Simple profile creation'), t('home.whyChoose.point1Desc', 'Quick, guided biodata steps with auto-saving drafts so you never lose information.')],
              ['⚲', t('home.whyChoose.point2Title', 'Easy partner search'), t('home.whyChoose.point2Desc', 'Filter by community, mother tongue, education, and location with ease.')],
              ['⌂', t('home.whyChoose.point3Title', 'Family-friendly experience'), t('home.whyChoose.point3Desc', 'Designed with clear labels and large fonts so parents and elders feel comfortable.')],
              ['ℹ', t('home.whyChoose.point4Title', 'Useful profile information'), t('home.whyChoose.point4Desc', 'Complete family background, education, profession, and horoscope preferences.')],
              ['🔒', t('home.whyChoose.point5Title', 'Privacy controls'), t('home.whyChoose.point5Desc', 'Contact details and photographs are protected by default until mutual acceptance.')],
              ['♡', t('home.whyChoose.point6Title', 'Easy shortlist & interest management'), t('home.whyChoose.point6Desc', 'Keep track of candidates you like with one-click shortlist and mutual interest requests.')],
            ].map(([icon, title, text]) => (
              <div key={title}>
                <b>{icon}</b>
                <span>
                  <strong>{title}</strong>
                  <small>{text}</small>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          8. SIXTH SECTION – MEMBERSHIP PREVIEW
          ==================================================================== */}
      <section className="membership-section">
        <div className="container">
          <SectionHeading
            eyebrow={t('home.membership.eyebrow', 'Tailored For Every Family')}
            title={<>{t('home.membership.title', "Membership, when you're ready.")}</>}
            copy={t('home.membership.copy', 'Transparent plans with clear entitlements. Compare Free, Silver, Gold and Platinum plans designed for every family.')}
          />
          <div className="membership-grid">
            {[
              ['Free Plan', 'Essential Discovery', 'A simple, respectful way to create your biodata and explore matching profiles.'],
              ['Gold Plan', 'Most Popular Choice', 'Enhanced privacy controls, highlighted biodata, and prioritized match recommendations.'],
              ['Platinum Plan', 'Comprehensive Assistance', 'Tailored matrimonial guidance and dedicated assistance for families.'],
            ].map(([name, intro, text], index) => (
              <article className={`membership-card${index === 1 ? ' featured' : ''}`} key={name}>
                {index === 1 && <span className="membership-label">{t('common.recommended', 'Recommended')}</span>}
                <p className="eyebrow">{name}</p>
                <h3>{intro}</h3>
                <p>{text}</p>
                <span className="membership-status">{t('home.membership.demoNote', 'Illustrative demonstration pricing · No real payment collected')}</span>
                <Link className="text-link" to="/pricing">
                  {t('home.membership.compareBtn', 'Compare all plans & benefits')} <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
          <div className="center-action" style={{ marginTop: '36px' }}>
            <Link className="button button-primary" to="/pricing">
              {t('home.membership.exploreBtn', 'Explore Membership Plans')} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ====================================================================
          9. SEVENTH SECTION – FOUNDATION / SOCIAL INITIATIVE
          ==================================================================== */}
      <section className="foundation-banner foundation-feature">
        <div className="container foundation-inner">
          <div>
            <p className="eyebrow">{t('home.foundation.eyebrow', 'The ShubhSadi Foundation')}</p>
            <h2>
              {t('home.foundation.title', 'Together, we can make a meaningful difference.')}
            </h2>
          </div>
          <div>
            <p>
              {t('home.foundation.copy', 'We envision a social welfare initiative dedicated to assisting financially disadvantaged families with marriage-related expenses — upholding dignity, transparency, and communal care.')}
            </p>
            <div className="button-row" style={{ flexWrap: 'wrap', gap: '12px' }}>
              <Link
                className="button button-primary home-donate-cta"
                to="/donate"
                style={{ backgroundColor: 'var(--color-haldi)', color: 'var(--color-primary-dark)', fontWeight: '700', border: 'none' }}
              >
                💛 {t('donation.supportOurMission', 'Support Our Mission')}
              </Link>
              <Link className="button button-light" to="/foundation">
                {t('home.foundation.learnBtn', 'Learn About the Planned Initiative')}
              </Link>
              <Link className="text-link text-link-light" to="/donate#transparency">
                {t('home.foundation.pledgeBtn', 'Read our transparency pledge')} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          10. AUTHENTIC RELATIONSHIP STORIES
          ==================================================================== */}
      <section className="stories-section">
        <div className="container">
          <SectionHeading
            eyebrow={t('home.stories.eyebrow', 'Blessed Unions')}
            title={<>{t('home.stories.title', 'Stories of love, trust & family joy.')}</>}
            copy={t('home.stories.copy', 'Every marriage begins with a spark of trust. Read how couples and families found their lifelong companions through thoughtful matchmaking.')}
          />
          <div className="story-grid">
            {stories.map((story) => (
              <article className="story-card" key={story.names}>
                <div className="story-photo-wrap">
                  <img
                    src={story.image}
                    alt={`Wedding celebration of ${story.names}`}
                    className="story-photo"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div>
                  <p className="eyebrow">{story.location}</p>
                  <h3>{story.quote}</h3>
                  <p><strong>{story.names}</strong> · {story.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          11. EIGHTH SECTION – FREQUENTLY ASKED QUESTIONS (Accordion)
          ==================================================================== */}
      <section className="faq-section" id="faq">
        <div className="container faq-grid">
          <div>
            <SectionHeading
              eyebrow={t('home.faq.eyebrow', 'Questions, Answered Honestly')}
              title={<>{t('home.faq.title', 'Answers with complete clarity.')}</>}
              copy={t('home.faq.copy', 'As our matrimonial platform grows, we keep our commitments transparent, respectful, and easy to understand.')}
            />
          </div>
          <div className="faq-list">
            {defaultFaqs.map(([question, answer], index) => (
              <div className={`faq-item${faqOpen === index ? ' is-open' : ''}`} key={question}>
                <button
                  type="button"
                  aria-expanded={faqOpen === index}
                  onClick={() => setFaqOpen(faqOpen === index ? null : index)}
                >
                  <span>{question}</span>
                  <b aria-hidden="true">{faqOpen === index ? '−' : '+'}</b>
                </button>
                <div className="faq-answer">
                  <p>{answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          12. FINAL CALL TO ACTION
          ==================================================================== */}
      <section className="cta-banner">
        <div className="container cta-banner-inner">
          <p className="eyebrow">{t('home.cta.eyebrow', 'Auspicious Matrimonial Beginnings')}</p>
          <h2>{t('home.cta.title', 'Your New Beginning Could Start Today')}</h2>
          <p>
            {t('home.cta.copy', 'Create your profile and take the first step towards finding a meaningful relationship.')}
          </p>
          <div className="button-row" style={{ marginTop: '28px', justifyContent: 'center' }}>
            <Link className="button button-primary" to="/register">
              {t('home.cta.createBtn', 'Create Your Profile')} <span aria-hidden="true">→</span>
            </Link>
            <Link className="button button-outline" to="/login">
              {t('home.cta.loginBtn', 'Login')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
