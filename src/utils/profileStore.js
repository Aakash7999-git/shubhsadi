const PROFILE_KEY = 'shubhsadi_profiles_v1'
const PREFERENCE_KEY = 'shubhsadi_profile_preferences_v1'
const REPORT_KEY = 'shubhsadi_profile_reports_v1'

function read(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function write(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

function profileId() {
  const used = read(PROFILE_KEY, []).map((profile) => profile.profileId)
  let id
  do {
    id = `SS-${new Date().getFullYear()}-${String(Math.floor(1 + Math.random() * 99999)).padStart(5, '0')}`
  } while (used.includes(id))
  return id
}

export function getProfile(account) {
  if (!account) return null
  const saved = read(PROFILE_KEY, []).find((profile) => profile.accountId === account.id)
  if (saved) return saved
  const registration = account.profile || {}
  return {
    accountId: account.id,
    profileId: profileId(),
    status: 'draft',
    visibility: 'visible',
    firstName: registration.firstName || account.displayName?.split(' ')[0] || '',
    middleName: '',
    lastName: registration.lastName || account.displayName?.split(' ').slice(1).join(' ') || '',
    dob: registration.dob || '',
    gender: registration.gender || '',
    maritalStatus: registration.maritalStatus || '',
    height: registration.height || '',
    weight: '',
    motherTongue: registration.motherTongue || '',
    profileManagedBy: account.creatorType || 'Self',
    city: registration.city || '',
    state: registration.state || '',
    country: registration.country || 'India',
    religion: registration.religion || '',
    community: registration.community || '',
    caste: registration.castePreference || '',
    subCaste: registration.subCommunity || '',
    gotra: registration.gotra || '',
    manglik: registration.manglik || '',
    religiousBackground: '',
    highestEducation: registration.qualification || '',
    degree: registration.field || '',
    specialization: '',
    college: registration.institution || '',
    additionalQualifications: '',
    certifications: '',
    employmentStatus: registration.employment || '',
    occupation: registration.profession || '',
    jobTitle: '',
    company: registration.company || '',
    industry: '',
    workLocation: '',
    workExperience: '',
    careerDescription: '',
    income: registration.income || '',
    incomeVisible: false,
    familyType: registration.familyType || '',
    familyValues: registration.familyValues || '',
    familyStatus: '',
    fatherOccupation: registration.fatherOccupation || '',
    motherOccupation: registration.motherOccupation || '',
    brothers: '',
    sisters: '',
    familyLocation: registration.familyLocation || '',
    familyIntroduction: registration.familyIntroduction || '',
    diet: '',
    smoking: '',
    drinking: '',
    activity: '',
    lifestyleDescription: '',
    interests: [],
    interestDescription: '',
    preferredAge: '',
    preferredHeight: '',
    preferredMaritalStatus: '',
    preferredReligion: '',
    preferredCommunity: '',
    preferredMotherTongue: '',
    preferredEducation: '',
    preferredProfession: '',
    preferredIncome: '',
    preferredLocation: '',
    lifestylePreferences: '',
    familyPreferences: '',
    expectations: '',
    updatedAt: null,
  }
}

export function saveProfile(profile) {
  const profiles = read(PROFILE_KEY, [])
  const next = { ...profile, updatedAt: new Date().toISOString() }
  write(PROFILE_KEY, [...profiles.filter((item) => item.accountId !== profile.accountId), next])
  return next
}

export function getPreferences(accountId) {
  return read(PREFERENCE_KEY, {})[accountId] || { photo: true, contact: false, income: false, family: true, dob: true, religion: true, optional: true }
}

export function savePreferences(accountId, preferences) {
  const all = read(PREFERENCE_KEY, {})
  write(PREFERENCE_KEY, { ...all, [accountId]: preferences })
  return preferences
}

export function addReport(report) {
  const reports = read(REPORT_KEY, [])
  if (reports.some((item) => item.accountId === report.accountId && item.reason === report.reason)) return false
  write(REPORT_KEY, [...reports, { ...report, id: `report-${Date.now().toString(36)}`, status: 'new', createdAt: new Date().toISOString() }])
  return true
}
export function getReports() { return read(REPORT_KEY, []) }
export function updateReport(reportId, updates) {
  const next = getReports().map((item) => item.id === reportId ? { ...item, ...updates } : item)
  write(REPORT_KEY, next)
  return next.find((item) => item.id === reportId)
}

export function removeProfile(accountId) {
  write(PROFILE_KEY, read(PROFILE_KEY, []).filter((profile) => profile.accountId !== accountId))
  const all = read(PREFERENCE_KEY, {})
  delete all[accountId]
  write(PREFERENCE_KEY, all)
}

export function calculateCompleteness(profile) {
  const sections = [
    ['Personal information', 15, ['firstName', 'lastName', 'dob', 'gender', 'maritalStatus', 'city']],
    ['Religion and community', 10, ['religion']],
    ['Education', 10, ['highestEducation', 'degree', 'college']],
    ['Career', 10, ['employmentStatus', 'occupation']],
    ['Family background', 10, ['familyType', 'familyValues', 'familyIntroduction']],
    ['Lifestyle', 5, ['diet', 'smoking', 'drinking']],
    ['Interests', 5, ['interests']],
    ['Partner expectations', 10, ['preferredAge', 'expectations']],
    ['Photograph', 15, ['photoReference']],
    ['Additional details', 10, ['height', 'motherTongue', 'income']],
  ]
  let score = 0
  const missing = []
  sections.forEach(([name, weight, fields]) => {
    const complete = fields.some((field) => Array.isArray(profile[field]) ? profile[field].length : profile[field])
    if (complete) score += weight
    else missing.push(name)
  })
  return { score, missing }
}

export function getPublicProfile(profile, preferences) {
  if (!profile) return null
  const safe = { ...profile }
  if (!preferences.dob) safe.dob = ''
  if (!preferences.religion) {
    safe.religion = ''
    safe.community = ''
    safe.caste = ''
    safe.subCaste = ''
  }
  if (!preferences.income) safe.income = ''
  if (!preferences.family) {
    safe.fatherOccupation = ''
    safe.motherOccupation = ''
    safe.familyIntroduction = ''
  }
  if (!preferences.optional) {
    safe.gotra = ''
    safe.manglik = ''
    safe.lifestyleDescription = ''
  }
  return safe
}
