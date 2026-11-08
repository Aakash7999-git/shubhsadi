import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../context/AuthContext'
import {
  addReport,
  calculateCompleteness,
  getPreferences,
  getProfile,
  getPublicProfile,
  removeProfile,
  savePreferences,
  saveProfile,
} from '../utils/profileStore'
import { calculateAge } from '../utils/validation'
import { getCatalogOptions } from '../services/catalogService'
import { getApprovalStatus } from '../services/adminDemoService'
import { sanitizeInput, validateImageFile } from '../utils/security'
import SEOHead from '../components/common/SEOHead'

const fields = [
  [
    'Personal information',
    [
      ['firstName', 'First name'],
      ['middleName', 'Middle name'],
      ['lastName', 'Last name'],
      ['dob', 'Date of birth', 'date'],
      ['gender', 'Gender'],
      ['maritalStatus', 'Marital status'],
      ['height', 'Height'],
      ['weight', 'Weight'],
      ['motherTongue', 'Mother tongue'],
      ['profileManagedBy', 'Profile managed by'],
      ['city', 'Current city'],
      ['state', 'State'],
      ['country', 'Country'],
    ],
  ],
  [
    'Religion and community',
    [
      ['religion', 'Religion'],
      ['community', 'Community'],
      ['caste', 'Caste'],
      ['subCaste', 'Sub-caste'],
      ['gotra', 'Gotra'],
      ['manglik', 'Manglik status'],
      ['religiousBackground', 'Religious background'],
    ],
  ],
  [
    'Education and career',
    [
      ['highestEducation', 'Highest education'],
      ['degree', 'Degree'],
      ['specialization', 'Specialization'],
      ['college', 'College or university'],
      ['additionalQualifications', 'Additional qualifications'],
      ['certifications', 'Certifications'],
      ['employmentStatus', 'Employment status'],
      ['occupation', 'Occupation'],
      ['jobTitle', 'Job title'],
      ['company', 'Company or organization'],
      ['industry', 'Industry'],
      ['workLocation', 'Work location'],
      ['workExperience', 'Work experience'],
      ['careerDescription', 'Career description'],
    ],
  ],
  [
    'Income information',
    [
      ['income', 'Annual income range'],
      ['incomeVisible', 'Income visibility'],
    ],
  ],
  [
    'Family background',
    [
      ['familyType', 'Family type'],
      ['familyValues', 'Family values'],
      ['familyStatus', 'Family status'],
      ['fatherOccupation', "Father's occupation"],
      ['motherOccupation', "Mother's occupation"],
      ['brothers', 'Number of brothers'],
      ['sisters', 'Number of sisters'],
      ['familyLocation', 'Family location'],
      ['familyIntroduction', 'About my family'],
    ],
  ],
  [
    'Lifestyle and interests',
    [
      ['diet', 'Diet'],
      ['smoking', 'Smoking habits'],
      ['drinking', 'Drinking habits'],
      ['activity', 'Physical activity'],
      ['lifestyleDescription', 'Lifestyle description'],
      ['interestDescription', 'Interests description'],
      ['preferredAge', 'Preferred age range'],
      ['preferredHeight', 'Preferred height range'],
      ['preferredMaritalStatus', 'Preferred marital status'],
      ['preferredReligion', 'Preferred religion'],
      ['preferredCommunity', 'Preferred community'],
      ['preferredMotherTongue', 'Preferred mother tongue'],
      ['preferredEducation', 'Preferred education'],
      ['preferredProfession', 'Preferred profession'],
      ['preferredIncome', 'Preferred income range'],
      ['preferredLocation', 'Preferred location'],
      ['lifestylePreferences', 'Lifestyle preferences'],
      ['familyPreferences', 'Family preferences'],
      ['expectations', 'What I am looking for in my life partner'],
    ],
  ],
]

const choices = {
  gender: ['Bride', 'Groom'],
  maritalStatus: ['Never married', 'Divorced', 'Widowed', 'Awaiting divorce'],
  religion: ['Hindu', 'Muslim', 'Christian', 'Sikh', 'Buddhist', 'Jain', 'Other', 'Prefer not to say'],
  highestEducation: [
    'High School',
    'Intermediate',
    'Diploma',
    "Bachelor's Degree",
    "Master's Degree",
    'Doctorate',
    'Professional Qualification',
    'Other',
  ],
  employmentStatus: [
    'Government Employee',
    'Private Sector Employee',
    'Business Owner',
    'Self-Employed',
    'Freelancer',
    'Student',
    'Not Working',
    'Other',
  ],
  familyType: ['Nuclear', 'Joint', 'Other'],
  familyValues: ['Traditional', 'Moderate', 'Liberal', 'Other'],
  diet: ['Vegetarian', 'Non-Vegetarian', 'Eggetarian', 'Vegan', 'Prefer not to say'],
  smoking: ['Never', 'Occasionally', 'Prefer not to say'],
  drinking: ['Never', 'Occasionally', 'Prefer not to say'],
  manglik: ['Yes', 'No', 'Prefer not to say'],
  income: [
    'Below ₹2 LPA',
    '₹2–5 LPA',
    '₹5–10 LPA',
    '₹10–20 LPA',
    '₹20–30 LPA',
    '₹30–50 LPA',
    'Above ₹50 LPA',
    'Prefer not to disclose',
  ],
}

export default function ProfilePage() {
  const { t } = useTranslation()
  const { account } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [profile, setProfile] = useState(() => getProfile(account))
  const [preferences, setPreferences] = useState(() => getPreferences(account.id))
  const [section, setSection] = useState(0)
  const [saved, setSaved] = useState(false)
  const [gallery, setGallery] = useState([])
  const [reportOpen, setReportOpen] = useState(false)
  const [report, setReport] = useState({ reason: '', description: '' })
  const [notice, setNotice] = useState('')

  const completeness = useMemo(() => calculateCompleteness(profile), [profile])
  const dynamicChoices = useMemo(
    () => ({
      ...choices,
      religion: getCatalogOptions('religions'),
      community: getCatalogOptions('communities'),
    }),
    []
  )
  const isPreview = location.pathname.endsWith('/preview')

  useEffect(() => {
    setProfile(getProfile(account))
    setPreferences(getPreferences(account.id))
  }, [account, location.pathname])

  function update(name, value) {
    const cleanVal = typeof value === 'string' ? sanitizeInput(value) : value
    setProfile({ ...profile, [name]: cleanVal })
    setSaved(false)
  }

  function save() {
    const next = saveProfile(profile)
    setProfile(next)
    setSaved(true)
    setNotice('Your matrimonial biodata was saved in this browser.')
    setTimeout(() => setSaved(false), 3000)
  }

  function addPhoto(event) {
    const file = event.target.files?.[0]
    if (!file) return
    const validation = validateImageFile(file, 3 * 1024 * 1024)
    if (!validation.valid) {
      setNotice(validation.error)
      return
    }
    const photo = { id: `${Date.now()}`, url: URL.createObjectURL(file), name: file.name, primary: gallery.length === 0 }
    setGallery([...gallery, photo])
    setProfile({ ...profile, photoReference: true, photoUrl: photo.url })
    setNotice('Temporary photo added for preview. No server upload exists in this demo.')
  }

  function addSamplePhoto(src) {
    const isPrimary = gallery.length === 0
    const photo = { id: `${Date.now()}`, url: src, name: 'Sample Matrimonial Portrait', primary: isPrimary }
    setGallery([...gallery, photo])
    setProfile({ ...profile, photoReference: true, photoUrl: src })
    setNotice('Curated sample matrimonial portrait selected for your biodata.')
  }

  function removePhoto(id) {
    const target = gallery.find((item) => item.id === id)
    if (target?.url) {
      URL.revokeObjectURL(target.url)
    }
    const next = gallery.filter((item) => item.id !== id)
    setGallery(next)
    if (!next.length) {
      setProfile({ ...profile, photoReference: false })
    }
  }

  function deactivate() {
    const nextStatus = profile.status === 'inactive' ? 'draft' : 'inactive'
    const next = saveProfile({ ...profile, status: nextStatus })
    setProfile(next)
    setNotice(
      nextStatus === 'inactive'
        ? 'Your profile is now deactivated and hidden from discovery.'
        : 'Your profile has been reactivated and is visible to eligible candidates.'
    )
  }

  function deleteProfile() {
    if (
      !window.confirm(
        'Are you sure you want to delete this matrimonial profile from your local browser? All biodata will be reset.'
      )
    )
      return
    removeProfile(account.id)
    navigate('/account')
  }

  function submitReport(event) {
    event.preventDefault()
    if (!report.reason) return setNotice('Please choose a reason before submitting the report.')
    const accepted = addReport({
      accountId: account.id,
      profileId: profile.profileId,
      reason: report.reason,
      description: sanitizeInput(report.description),
    })
    setNotice(
      accepted
        ? 'Report recorded locally in the demonstration log.'
        : 'This report was already recorded in your session.'
    )
    setReportOpen(false)
  }

  function savePrivacy(next) {
    setPreferences(savePreferences(account.id, next))
  }

  if (isPreview) {
    return (
      <ProfilePreview
        profile={getPublicProfile(profile, preferences)}
        preferences={preferences}
        gallery={gallery}
        onReport={() => setReportOpen(true)}
        reportOpen={reportOpen}
        report={report}
        setReport={setReport}
        submitReport={submitReport}
      />
    )
  }

  return (
    <section className="profile-workspace">
      <SEOHead
        title="Matrimonial Biodata &amp; Profile Management | ShubhSadi"
        description="Manage your matrimonial biodata, cultural preferences, photo visibility and privacy settings."
        noindex={true}
      />

      <div className="container profile-layout">
        <aside className="profile-sidebar">
          <p className="eyebrow">My Biodata Portal</p>
          <h1>
            {profile.firstName || 'Your'} <em>{profile.lastName || 'Biodata'}</em>
          </h1>
          <p className="profile-id">{profile.profileId} · Local Demo ID</p>

          <div className="completeness">
            <div>
              <strong>{completeness.score}%</strong>
              <span>complete</span>
            </div>
            <i>
              <em style={{ width: `${completeness.score}%` }} />
            </i>
            <small>
              {completeness.missing.length
                ? `Next: ${completeness.missing[0]}`
                : 'All foundational sections completed ✓'}
            </small>
          </div>

          <nav className="profile-nav">
            <Link className={location.pathname === '/profile' ? 'active' : ''} to="/profile">
              {t('profile.biodata', 'Biodata Overview')}
            </Link>
            <Link className={location.pathname === '/profile/edit' ? 'active' : ''} to="/profile/edit">
              {t('dashboard.editBiodata', 'Edit Biodata')}
            </Link>
            <Link className={location.pathname === '/profile/preview' ? 'active' : ''} to="/profile/preview">
              {t('dashboard.viewBiodata', 'Public Preview')}
            </Link>
            <Link className={location.pathname === '/profile/privacy' ? 'active' : ''} to="/profile/privacy">
              {t('common.accountSettings', 'Privacy & Visibility')}
            </Link>
            <Link className={location.pathname === '/profile/gallery' ? 'active' : ''} to="/profile/gallery">
              Photo Gallery
            </Link>
            <Link className={location.pathname === '/profile/biodata' ? 'active' : ''} to="/profile/biodata">
              {t('profile.printBiodata', 'Printable PDF')}
            </Link>
          </nav>
        </aside>

        <main className="profile-main">
          {notice && (
            <p className="profile-notice" role="status">
              {notice}
            </p>
          )}

          {location.pathname === '/profile' && (
            <ProfileOverview
              profile={profile}
              approvalStatus={getApprovalStatus(profile.profileId)}
              completeness={completeness}
              gallery={gallery}
              onDeactivate={deactivate}
              onDelete={deleteProfile}
            />
          )}

          {location.pathname === '/profile/edit' && (
            <ProfileEditor
              profile={profile}
              section={section}
              setSection={setSection}
              update={update}
              save={save}
              saved={saved}
              dynamicChoices={dynamicChoices}
            />
          )}

          {location.pathname === '/profile/privacy' && (
            <PrivacyEditor
              profile={profile}
              preferences={preferences}
              savePrivacy={savePrivacy}
              update={update}
              save={save}
            />
          )}

          {location.pathname === '/profile/gallery' && (
            <Gallery
              profile={profile}
              gallery={gallery}
              addPhoto={addPhoto}
              addSamplePhoto={addSamplePhoto}
              removePhoto={removePhoto}
              setPrimary={(id) => {
                const next = gallery.map((item) => ({ ...item, primary: item.id === id }))
                setGallery(next)
                const prim = next.find((p) => p.primary)
                if (prim) setProfile({ ...profile, photoUrl: prim.url, photoReference: true })
              }}
            />
          )}

          {location.pathname === '/profile/biodata' && <BiodataLink />}
        </main>
      </div>
    </section>
  )
}

function ProfileOverview({
  profile,
  approvalStatus,
  completeness,
  gallery,
  onDeactivate,
  onDelete,
}) {
  return (
    <div>
      <div className="profile-main-heading">
        <div>
          <p className="eyebrow">Matrimonial Biodata</p>
          <h2>
            Make your story <em>clear and genuine.</em>
          </h2>
        </div>
        <Link className="button button-primary" to="/profile/edit">
          Edit Biodata →
        </Link>
      </div>

      <div className="profile-overview-card">
        <div className="profile-avatar">{profile.firstName?.slice(0, 1) || 'S'}</div>
        <div>
          <p className="eyebrow">Local Demonstration Profile</p>
          <h3>
            {profile.firstName || 'Candidate Name'} {profile.lastName}
          </h3>
          <p>
            {calculateAge(profile.dob) ? `${calculateAge(profile.dob)} years` : 'Age pending'} ·{' '}
            {profile.city || 'City pending'} · {profile.occupation || 'Profession pending'}
          </p>
          <small>
            Profile ID: {profile.profileId} ·{' '}
            {profile.status === 'inactive'
              ? 'Deactivated (Hidden)'
              : approvalStatus === 'approved'
              ? 'Demo Approved ✓'
              : 'Pending demo approval'}
          </small>
        </div>
      </div>

      <div className="profile-stat-grid">
        <div>
          <strong>{completeness.score}%</strong>
          <span>Profile completeness</span>
        </div>
        <div>
          <strong>{gallery.length}</strong>
          <span>Temporary gallery photos</span>
        </div>
        <div>
          <strong style={{ textTransform: 'capitalize' }}>{profile.visibility}</strong>
          <span>Discovery visibility mode</span>
        </div>
      </div>

      <div className="missing-card">
        <h3>Biodata Completeness Suggestions</h3>
        {completeness.missing.length ? (
          <ul>
            {completeness.missing.slice(0, 4).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : (
          <p>Your matrimonial profile covers all key personal, cultural, and family sections.</p>
        )}
        <Link className="text-link" to="/profile/edit">
          Continue editing biodata <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="danger-zone">
        <h3>Profile Status &amp; Privacy Lifecycle</h3>
        <p>
          Deactivating temporarily hides your profile from candidate discovery while preserving your saved data. Deleting permanently resets the biodata from this browser.
        </p>
        <div className="button-row">
          <button className="button button-outline" type="button" onClick={onDeactivate}>
            {profile.status === 'inactive' ? 'Reactivate Profile' : 'Deactivate Profile (Hide)'}
          </button>
          <button className="text-button danger" type="button" onClick={onDelete}>
            Delete Profile Permanently
          </button>
        </div>
      </div>
    </div>
  )
}

function ProfileEditor({ profile, section, setSection, update, save, saved, dynamicChoices }) {
  return (
    <div>
      <div className="profile-main-heading">
        <div>
          <p className="eyebrow">Biodata Editor</p>
          <h2>
            Your details, <em>at your own pace.</em>
          </h2>
        </div>
        {saved && <span className="saved-badge">Saved locally ✓</span>}
      </div>

      <div className="editor-tabs">
        {fields.map(([title], index) => (
          <button
            type="button"
            className={section === index ? 'active' : ''}
            key={title}
            onClick={() => setSection(index)}
          >
            {index + 1}. {title}
          </button>
        ))}
      </div>

      <div className="profile-form-section">
        <h3>{fields[section][0]}</h3>
        <p>
          Fill in what feels relevant and comfortable. Optional cultural fields can be left blank.
        </p>
        <div className="profile-field-grid">
          {fields[section][1].map(([name, label, type]) => (
            <label key={name}>
              {label}
              {[
                'middleName',
                'weight',
                'gotra',
                'caste',
                'subCaste',
                'company',
                'income',
                'familyIntroduction',
                'careerDescription',
                'expectations',
              ].includes(name) && <small>Optional</small>}

              {[
                'religion',
                'gender',
                'maritalStatus',
                'highestEducation',
                'employmentStatus',
                'familyType',
                'familyValues',
                'diet',
                'smoking',
                'drinking',
                'manglik',
                'income',
              ].includes(name) ? (
                <select
                  value={profile[name] || ''}
                  onChange={(event) => update(name, event.target.value)}
                >
                  <option value="">Select an option</option>
                  {(dynamicChoices[name] || choices[name] || []).map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : [
                  'familyIntroduction',
                  'careerDescription',
                  'lifestyleDescription',
                  'interestDescription',
                  'lifestylePreferences',
                  'familyPreferences',
                  'expectations',
                ].includes(name) ? (
                <textarea
                  rows="4"
                  value={profile[name] || ''}
                  onChange={(event) => update(name, event.target.value)}
                />
              ) : name === 'incomeVisible' ? (
                <input
                  type="checkbox"
                  checked={Boolean(profile[name])}
                  onChange={(event) => update(name, event.target.checked)}
                />
              ) : (
                <input
                  type={type || 'text'}
                  value={profile[name] || ''}
                  onChange={(event) => update(name, event.target.value)}
                />
              )}
            </label>
          ))}
        </div>
      </div>

      <div className="editor-actions">
        <button
          className="button button-outline"
          type="button"
          disabled={!section}
          onClick={() => setSection(section - 1)}
        >
          ← Previous Section
        </button>
        {section < fields.length - 1 ? (
          <button
            className="button button-primary"
            type="button"
            onClick={() => setSection(section + 1)}
          >
            Next Section →
          </button>
        ) : (
          <button className="button button-primary" type="button" onClick={save}>
            Save Biodata ✓
          </button>
        )}
      </div>
    </div>
  )
}

function PrivacyEditor({ profile, preferences, savePrivacy, update, save }) {
  const [visibility, setVisibility] = useState(profile.visibility)

  return (
    <div>
      <div className="profile-main-heading">
        <div>
          <p className="eyebrow">Privacy &amp; Visibility Controls</p>
          <h2>
            Share your story with <em>intentional boundaries.</em>
          </h2>
        </div>
        <button className="button button-primary" type="button" onClick={save}>
          Save Settings
        </button>
      </div>

      <div className="privacy-card">
        <h3>Discovery Visibility</h3>
        <p>Control who can discover your biodata in the matrimonial search experience.</p>
        {[
          ['visible', 'Visible to All Members', 'Appears in general discovery and match recommendations.'],
          ['limited', 'Limited Visibility', 'Only visible to registered and signed-in members.'],
          ['hidden', 'Hidden / Deactivated', 'Completely hidden from discovery and search queries.'],
        ].map(([value, title, text]) => (
          <label className="visibility-choice" key={value}>
            <input
              type="radio"
              name="visibility"
              checked={visibility === value}
              onChange={() => {
                setVisibility(value)
                update('visibility', value)
              }}
            />
            <span>
              <strong>{title}</strong>
              <small>{text}</small>
            </span>
          </label>
        ))}
      </div>

      <div className="privacy-card">
        <h3>Section-Level Information Visibility</h3>
        <p>Toggle individual sections to protect sensitive personal and financial details.</p>
        {[
          ['photo', 'Profile Photograph Visibility', 'Require mutual interest before displaying full photo.'],
          ['contact', 'Contact Details (Phone / Email)', 'Keep mobile and email hidden until mutual acceptance.'],
          ['income', 'Annual Income Range', 'Show or hide financial figures on your public biodata.'],
          ['family', 'Family Details & Introduction', 'Display family occupation and background context.'],
          ['dob', 'Date of Birth (Full Date)', 'Display calculated age only while keeping birthdate private.'],
          ['religion', 'Cultural Details (Gotra & Caste)', 'Show cultural and community heritage fields.'],
          ['optional', 'Lifestyle & Personal Habits', 'Show diet and physical activity preferences.'],
        ].map(([key, title, hint]) => (
          <label className="privacy-toggle" key={key}>
            <span>
              <strong>{title}</strong>
              <small style={{ display: 'block', color: 'var(--color-text-secondary)', fontSize: '11px' }}>
                {hint}
              </small>
            </span>
            <input
              type="checkbox"
              checked={Boolean(preferences[key])}
              onChange={() => savePrivacy({ ...preferences, [key]: !preferences[key] })}
            />
          </label>
        ))}
      </div>
    </div>
  )
}

function Gallery({ gallery, addPhoto, removePhoto, setPrimary }) {
  return (
    <div>
      <div className="profile-main-heading">
        <div>
          <p className="eyebrow">Matrimonial Photo Gallery</p>
          <h2>
            Present yourself with <em>dignity and warmth.</em>
          </h2>
        </div>
        <label className="button button-primary" htmlFor="gallery-photo">
          Add Photo
          <input
            id="gallery-photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={addPhoto}
            hidden
          />
        </label>
      </div>

      <div className="prototype-notice">
        <strong>Browser-Local Photo Previews</strong>
        <p>
          Photographs are temporary object URLs stored in browser memory only. They are never transmitted or stored on any server.
        </p>
      </div>

      {gallery.length ? (
        <div className="gallery-grid">
          {gallery.map((photo) => (
            <div className="gallery-item" key={photo.id}>
              <img src={photo.url} alt="Profile photo preview" />
              <span>{photo.primary ? 'Primary Biodata Photo' : 'Gallery Photo'}</span>
              <div>
                {!photo.primary && (
                  <button type="button" onClick={() => setPrimary(photo.id)}>
                    Set Primary
                  </button>
                )}
                <button type="button" onClick={() => removePhoto(photo.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="gallery-empty">
          <span aria-hidden="true">+</span>
          <h3>No photos added yet</h3>
          <p>Select a JPG, PNG or WebP image under 3 MB to preview your photo gallery.</p>
        </div>
      )}
    </div>
  )
}

function BiodataLink() {
  return (
    <div className="profile-main-heading">
      <div>
        <p className="eyebrow">Printable Matrimonial Biodata</p>
        <h2>
          A formatted document made for <em>family conversations.</em>
        </h2>
        <p className="profile-description">
          Open the dedicated print view to save your biodata as a clean A4 PDF. It reflects all your saved details and privacy preferences.
        </p>
      </div>
      <Link className="button button-primary" to="/profile/print">
        Open Printable View →
      </Link>
    </div>
  )
}

function ProfilePreview({
  profile,
  preferences,
  gallery,
  onReport,
  reportOpen,
  report,
  setReport,
  submitReport,
}) {
  if (!profile) return null

  return (
    <section className="biodata-page">
      <SEOHead title="Biodata Preview | ShubhSadi" noindex={true} />
      <div className="container biodata-layout">
        <div className="biodata-header">
          <div>
            <p className="eyebrow">ShubhSadi Matrimonial Biodata Preview</p>
            <h1>
              {profile.firstName || 'Candidate Name'} {profile.lastName}
            </h1>
            <p>
              {calculateAge(profile.dob) ? `${calculateAge(profile.dob)} years` : 'Age pending'} ·{' '}
              {profile.city || 'India'} · Profile ID: {profile.profileId}
            </p>
          </div>
          <div className="button-row no-print">
            <Link className="button button-outline" to="/profile/edit">
              Edit Biodata
            </Link>
            <button className="button button-primary" type="button" onClick={() => window.print()}>
              Print / Save PDF
            </button>
            <button className="text-button" type="button" onClick={onReport}>
              Report Demo Profile
            </button>
          </div>
        </div>

        <div className="biodata-paper">
          <div className="biodata-identity">
            <div className="biodata-photo">
              {preferences.photo ? (
                gallery[0] ? (
                  <img src={gallery[0].url} alt="Profile photo" />
                ) : (
                  <span>{profile.firstName?.slice(0, 1) || 'S'}</span>
                )
              ) : (
                <span style={{ fontSize: '13px', textAlign: 'center', padding: '10px' }}>
                  Photo Protected by Privacy
                </span>
              )}
            </div>
            <div>
              <p className="eyebrow">Profile ID: {profile.profileId}</p>
              <h2>
                {profile.firstName} {profile.lastName}
              </h2>
              <p>
                {profile.occupation || 'Profession pending'} · {profile.highestEducation || 'Education pending'}
              </p>
              <p>
                {profile.city || 'City pending'}, {profile.state || 'India'}
              </p>
            </div>
          </div>

          {[
            [
              'Personal Details',
              [
                ['Age', calculateAge(profile.dob) ? `${calculateAge(profile.dob)} years` : 'Not provided'],
                ['Gender', profile.gender],
                ['Marital Status', profile.maritalStatus],
                ['Mother Tongue', profile.motherTongue],
                ['Height', profile.height],
                ['Managed By', profile.profileManagedBy],
              ],
            ],
            [
              'Religion & Cultural Background',
              [
                ['Religion', profile.religion],
                ['Community', profile.community],
                ['Caste', profile.caste],
                ['Gotra', preferences.optional ? profile.gotra : 'Private'],
                ['Manglik Status', profile.manglik],
              ],
            ],
            [
              'Education & Professional Career',
              [
                ['Highest Education', profile.highestEducation],
                ['Degree / Field', profile.degree],
                ['College / University', profile.college],
                ['Employment Status', profile.employmentStatus],
                ['Occupation', profile.occupation],
                ['Organization / Company', profile.company],
                ['Annual Income', preferences.income ? profile.income : 'Protected / Private'],
              ],
            ],
            [
              'Family Background',
              [
                ['Family Type', profile.familyType],
                ['Family Values', profile.familyValues],
                ['Father’s Occupation', profile.fatherOccupation],
                ['Mother’s Occupation', profile.motherOccupation],
                ['Family Introduction', preferences.family ? profile.familyIntroduction : 'Protected / Private'],
              ],
            ],
            [
              'Lifestyle & Dietary Habits',
              [
                ['Diet', profile.diet],
                ['Physical Activity', profile.activity],
                ['Smoking / Drinking', `${profile.smoking || 'None'} / ${profile.drinking || 'None'}`],
              ],
            ],
            [
              'Partner Preferences & Expectations',
              [
                ['Preferred Age Range', profile.preferredAge],
                ['Preferred Education', profile.preferredEducation],
                ['Preferred Location', profile.preferredLocation],
                ['Expectations', profile.expectations],
              ],
            ],
          ].map(([title, items]) => (
            <BiodataSection key={title} title={title} items={items} />
          ))}
        </div>

        {reportOpen && (
          <div className="modal-backdrop" role="presentation" onClick={() => onReport()}>
            <form
              className="report-modal"
              onSubmit={submitReport}
              onClick={(e) => e.stopPropagation()}
            >
              <h3>Report Profile Concern</h3>
              <p>This demo report is recorded in the local administration log.</p>
              <label>
                Reason
                <select
                  value={report.reason}
                  onChange={(e) => setReport({ ...report, reason: e.target.value })}
                >
                  <option value="">Select a reason</option>
                  {[
                    'Inappropriate Content',
                    'Fake or Misleading Information',
                    'Misrepresented Photograph',
                    'Suspicious Request',
                    'Other Concern',
                  ].map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Details (optional)
                <textarea
                  rows="3"
                  value={report.description}
                  onChange={(e) => setReport({ ...report, description: e.target.value })}
                />
              </label>
              <div className="button-row">
                <button className="button button-outline" type="button" onClick={() => onReport()}>
                  Cancel
                </button>
                <button className="button button-primary" type="submit">
                  Save Demo Report
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  )
}

function BiodataSection({ title, items }) {
  const visible = items.filter(([, value]) => value && value !== 'Private' && value !== 'Protected / Private')
  if (!visible.length) return null

  return (
    <section className="biodata-section">
      <h3>{title}</h3>
      <div>
        {visible.map(([label, value]) => (
          <p key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </p>
        ))}
      </div>
    </section>
  )
}
