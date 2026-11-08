export const defaultWeights = { age: 25, education: 20, location: 20, career: 15, community: 10, lifestyle: 10 }

export function isEligible(profile, currentId) {
  return profile.status !== 'inactive' && profile.visibility !== 'hidden' && profile.profileId !== currentId
}

export function filterProfiles(profiles, filters, currentProfile) {
  return profiles.filter((profile) => {
    if (!isEligible(profile, currentProfile?.profileId)) return false
    if (filters.mode !== 'all' && filters.mode && profile.gender !== filters.mode) return false
    if (filters.query && !`${profile.firstName} ${profile.lastName} ${profile.profileId}`.toLowerCase().includes(filters.query.toLowerCase())) return false
    if (filters.ageMin && profile.age < Number(filters.ageMin)) return false
    if (filters.ageMax && profile.age > Number(filters.ageMax)) return false
    if (filters.religion && profile.religion !== filters.religion) return false
    if (filters.community && profile.community !== filters.community) return false
    if (filters.motherTongue && profile.motherTongue !== filters.motherTongue) return false
    if (filters.education && profile.highestEducation !== filters.education) return false
    if (filters.profession && profile.occupation !== filters.profession) return false
    if (filters.city && profile.city !== filters.city) return false
    if (filters.maritalStatus && profile.maritalStatus !== filters.maritalStatus) return false
    if (filters.diet && profile.diet !== filters.diet) return false
    if (filters.minCompleteness && profile.completeness < Number(filters.minCompleteness)) return false
    if (filters.demoVerified && profile.demoVerification !== 'Demo Verified') return false
    return true
  })
}

export function calculateCompatibility(candidate, currentProfile, weights = defaultWeights) {
  const preferences = currentProfile || {}
  const factors = [
    ['age', 'Age preference', scoreRange(candidate.age, preferences.preferredAge)],
    ['education', 'Education preference', compare(candidate.highestEducation, preferences.preferredEducation)],
    ['location', 'Location preference', compare(candidate.city, preferences.preferredLocation)],
    ['career', 'Career preference', compare(candidate.occupation, preferences.preferredProfession)],
    ['community', 'Community preference', compare(candidate.community, preferences.preferredCommunity)],
    ['lifestyle', 'Lifestyle preference', compare(candidate.diet, preferences.lifestylePreferences)],
  ]
  const active = factors.filter(([key, , score]) => score !== null && (key === 'community' ? preferences.preferredCommunity : true))
  const totalWeight = active.reduce((sum, [key]) => sum + (weights[key] || 0), 0)
  const score = totalWeight ? Math.round((active.reduce((sum, [key, , factor]) => sum + factor * weights[key], 0) / totalWeight) * 100) : 0
  return { score, factors: active.map(([key, label, factor]) => ({ key, label, score: Math.round(factor * 100), contribution: totalWeight ? Math.round((factor * weights[key] / totalWeight) * 100) : 0 })) }
}

function compare(candidate, preference) {
  if (!preference || !candidate) return null
  return candidate.toLowerCase() === preference.toLowerCase() ? 1 : 0
}
function scoreRange(age, range) {
  if (!range) return null
  const [min, max] = range.split('-').map(Number)
  if (!Number.isFinite(min) || !Number.isFinite(max)) return null
  return age >= min && age <= max ? 1 : Math.max(0, 1 - Math.min(Math.abs(age - min), Math.abs(age - max)) / 10)
}

export function sortProfiles(profiles, sort, currentProfile) {
  return [...profiles].sort((a, b) => {
    if (sort === 'ageAsc') return a.age - b.age
    if (sort === 'ageDesc') return b.age - a.age
    if (sort === 'education') return b.highestEducation.localeCompare(a.highestEducation)
    if (sort === 'completeness') return b.completeness - a.completeness
    if (sort === 'compatibility') return calculateCompatibility(b, currentProfile).score - calculateCompatibility(a, currentProfile).score
    if (sort === 'active') return a.lastActive - b.lastActive
    return b.profileId.localeCompare(a.profileId)
  })
}

export function formatActivity(timestamp) {
  const days = Math.floor((Date.now() - timestamp) / 86400000)
  return days === 0 ? 'Active today · demo' : days === 1 ? 'Active yesterday · demo' : `Active ${days} days ago · demo`
}
