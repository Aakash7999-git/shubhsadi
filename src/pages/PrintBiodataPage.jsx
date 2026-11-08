import { useAuth } from '../context/AuthContext'
import { getPreferences, getProfile, getPublicProfile } from '../utils/profileStore'
import { calculateAge } from '../utils/validation'
import SEOHead from '../components/common/SEOHead'

export default function PrintBiodataPage() {
  const { account } = useAuth()
  const profile = getPublicProfile(getProfile(account), getPreferences(account?.id))

  if (!profile) {
    return (
      <section className="print-view">
        <div className="container" style={{ textAlign: 'center', padding: '40px' }}>
          <h2>Biodata Not Available</h2>
          <p>Please log in to your demonstration account to view and print your biodata.</p>
        </div>
      </section>
    )
  }

  return (
    <section className="print-view">
      <SEOHead title="Printable Matrimonial Biodata | ShubhSadi" noindex={true} />
      <div className="print-toolbar no-print">
        <button className="button button-primary" type="button" onClick={() => window.print()}>
          Print / Save as PDF
        </button>
        <button className="button button-outline" type="button" onClick={() => window.history.back()}>
          Back to Profile
        </button>
      </div>

      <article className="print-paper">
        <header>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img
              src="/images/branding/shubhsadi-logo.png"
              alt="ShubhSadi Logo"
              style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover', border: '1.5px solid var(--color-champagne)' }}
            />
            <div>
              <p style={{ margin: 0, fontWeight: 700 }}>शुभसादी · SHUBHSADI</p>
              <small style={{ color: 'var(--color-primary)', fontSize: '11px' }}>
                Rishtey Jo Dil Se Judey
              </small>
            </div>
          </div>
          <span>Confidential Matrimonial Biodata</span>
        </header>

        <div className="biodata-identity" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBlock: '16px 20px' }}>
          <div>
            <h1>
              {profile.firstName} {profile.lastName}
            </h1>
            <p className="print-subtitle">
              Profile ID: {profile.profileId} ·{' '}
              {calculateAge(profile.dob) ? `${calculateAge(profile.dob)} years` : 'Age pending'} ·{' '}
              {profile.city || 'India'}
            </p>
          </div>
          {profile.photoUrl ? (
            <div className="biodata-photo-frame" style={{ width: '100px', height: '120px', border: '1px solid var(--color-champagne)', borderRadius: '4px', overflow: 'hidden', flexShrink: 0 }}>
              <img
                src={profile.photoUrl}
                alt={`${profile.firstName} ${profile.lastName}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          ) : null}
        </div>

        {[
          [
            'Personal Details',
            [
              ['Gender', profile.gender],
              ['Marital status', profile.maritalStatus],
              ['Mother tongue', profile.motherTongue],
              ['Height', profile.height],
              ['Managed by', profile.profileManagedBy],
            ],
          ],
          [
            'Cultural & Religious Background',
            [
              ['Religion', profile.religion],
              ['Community', profile.community],
              ['Caste', profile.caste],
              ['Gotra', profile.gotra],
              ['Manglik status', profile.manglik],
            ],
          ],
          [
            'Education & Career',
            [
              ['Highest education', profile.highestEducation],
              ['Degree / Field', profile.degree],
              ['Institution', profile.college],
              ['Occupation', profile.occupation],
              ['Company', profile.company],
              ['Annual income', profile.income || 'Disclosed upon mutual consent'],
            ],
          ],
          [
            'Family Background',
            [
              ['Family type', profile.familyType],
              ['Family values', profile.familyValues],
              ['Father’s occupation', profile.fatherOccupation],
              ['Mother’s occupation', profile.motherOccupation],
              ['Family location', profile.familyLocation],
              ['About our family', profile.familyIntroduction],
            ],
          ],
          [
            'Partner Preferences',
            [
              ['Preferred age range', profile.preferredAge],
              ['Preferred education', profile.preferredEducation],
              ['Preferred location', profile.preferredLocation],
              ['Expectations', profile.expectations],
            ],
          ],
        ].map(([title, items]) => {
          const visible = items.filter(([, value]) => value && value !== 'Private')
          if (!visible.length) return null
          return (
            <section key={title}>
              <h2>{title}</h2>
              {visible.map(([label, value]) => (
                <p key={label}>
                  <b>{label}</b>
                  <span>{value}</span>
                </p>
              ))}
            </section>
          )
        })}
      </article>
    </section>
  )
}
