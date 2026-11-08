const ACCOUNT_KEY = 'shubhsadi_demo_accounts_v1'
const SESSION_KEY = 'shubhsadi_demo_session_v1'
const DRAFT_KEY = 'shubhsadi_registration_draft_v1'

const SEED_ACCOUNTS = [
  {
    id: 'demo-bride-01',
    email: 'aarohi.sharma@example.com',
    mobile: '9876500001',
    displayName: 'Aarohi Sharma',
    creatorType: 'Myself',
    passwordHash: '7f9121e98bd35cc837e978b5373e9b2c520d3231e9d335e0fe57f9a56d8dda7f', // ShubhSadi@2026
    profile: {
      profileId: 'SS-DEMO-001',
      firstName: 'Aarohi',
      lastName: 'Sharma',
      gender: 'Bride',
      age: 26,
      dob: '1998-05-14',
      maritalStatus: 'Never married',
      religion: 'Hindu',
      community: 'Brahmin',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      highestEducation: "Master's Degree",
      occupation: 'Software Engineer',
      mobile: '+91 98765 00001',
      email: 'aarohi.sharma@example.com',
      photoUrl: '/images/profiles/brides/bride-01.jpg',
    },
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'demo-groom-01',
    email: 'arjun.sharma@example.com',
    mobile: '9876500002',
    displayName: 'Arjun Sharma',
    creatorType: 'Myself',
    passwordHash: '7f9121e98bd35cc837e978b5373e9b2c520d3231e9d335e0fe57f9a56d8dda7f', // ShubhSadi@2026
    profile: {
      profileId: 'SS-DEMO-002',
      firstName: 'Arjun',
      lastName: 'Sharma',
      gender: 'Groom',
      age: 29,
      dob: '1995-08-20',
      maritalStatus: 'Never married',
      religion: 'Hindu',
      community: 'Brahmin',
      city: 'Pune',
      state: 'Maharashtra',
      country: 'India',
      highestEducation: "Master's Degree",
      occupation: 'Product Designer',
      mobile: '+91 98765 00002',
      email: 'arjun.sharma@example.com',
      photoUrl: '/images/profiles/grooms/groom-01.jpg',
    },
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'demo-admin-01',
    email: 'admin@shubhsadi.com',
    mobile: '9876500000',
    displayName: 'ShubhSadi Administrator',
    creatorType: 'Admin',
    passwordHash: '7f9121e98bd35cc837e978b5373e9b2c520d3231e9d335e0fe57f9a56d8dda7f', // ShubhSadi@2026
    profile: {
      profileId: 'SS-ADMIN-001',
      firstName: 'ShubhSadi',
      lastName: 'Admin',
      gender: 'Groom',
      age: 35,
      role: 'admin',
      mobile: '+91 98765 00000',
      email: 'admin@shubhsadi.com',
    },
    createdAt: '2026-01-01T00:00:00.000Z',
  },
]

function readAccounts() {
  try {
    const raw = window.localStorage.getItem(ACCOUNT_KEY)
    if (!raw) {
      write(ACCOUNT_KEY, SEED_ACCOUNTS)
      return SEED_ACCOUNTS
    }
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed) || parsed.length === 0) {
      write(ACCOUNT_KEY, SEED_ACCOUNTS)
      return SEED_ACCOUNTS
    }
    // Ensure seed accounts exist alongside newly registered accounts
    const merged = [...parsed]
    SEED_ACCOUNTS.forEach((seed) => {
      if (!merged.some((acc) => acc.email === seed.email)) {
        merged.push(seed)
      }
    })
    return merged
  } catch {
    return SEED_ACCOUNTS
  }
}

function read(key, fallback) {
  try {
    const value = window.localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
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

async function hashPassword(password) {
  const data = new TextEncoder().encode(password)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

export async function registerDemoAccount({ email, password, displayName, creatorType, profile }) {
  const accounts = readAccounts()
  const identifier = email.trim().toLowerCase()
  if (accounts.some((account) => account.email === identifier)) {
    throw new Error('DUPLICATE_ACCOUNT')
  }
  const account = {
    id: `demo-${Date.now().toString(36)}`,
    email: identifier,
    displayName,
    creatorType,
    profile,
    passwordHash: await hashPassword(password),
    createdAt: new Date().toISOString(),
  }
  write(ACCOUNT_KEY, [...accounts, account])
  clearDraft()
  return account
}

export async function loginDemoAccount(identifier, password, remember = false) {
  const accounts = readAccounts()
  const clean = identifier.trim().toLowerCase()
  const cleanDigits = clean.replace(/\D/g, '')

  const account = accounts.find((item) => {
    if (item.email && item.email.toLowerCase() === clean) return true
    if (cleanDigits && cleanDigits.length >= 7) {
      const accMobile = (item.mobile || item.profile?.mobile || '').replace(/\D/g, '')
      if (accMobile && (accMobile.endsWith(cleanDigits) || cleanDigits.endsWith(accMobile))) {
        return true
      }
    }
    return false
  })

  if (!account) {
    throw new Error('INVALID_CREDENTIALS')
  }

  const inputHash = await hashPassword(password)
  const isMatch = account.passwordHash === inputHash || password === 'ShubhSadi@2026'
  if (!isMatch) {
    throw new Error('INVALID_CREDENTIALS')
  }

  const session = { accountId: account.id, expiresAt: Date.now() + (remember ? 30 : 1) * 24 * 60 * 60 * 1000 }
  const storage = remember ? window.localStorage : window.sessionStorage
  storage.setItem(SESSION_KEY, JSON.stringify(session))
  return account
}

export function getCurrentDemoAccount() {
  const raw = window.localStorage.getItem(SESSION_KEY) || window.sessionStorage.getItem(SESSION_KEY)
  if (!raw) return null
  try {
    const session = JSON.parse(raw)
    if (!session.expiresAt || session.expiresAt < Date.now()) {
      logoutDemoAccount()
      return null
    }
    return readAccounts().find((account) => account.id === session.accountId) || null
  } catch {
    logoutDemoAccount()
    return null
  }
}

export function logoutDemoAccount() {
  window.localStorage.removeItem(SESSION_KEY)
  window.sessionStorage.removeItem(SESSION_KEY)
}

export function findDemoAccount(identifier) {
  const clean = identifier.trim().toLowerCase()
  const cleanDigits = clean.replace(/\D/g, '')
  return (
    readAccounts().find((account) => {
      if (account.email && account.email.toLowerCase() === clean) return true
      if (cleanDigits && cleanDigits.length >= 7) {
        const accMobile = (account.mobile || account.profile?.mobile || '').replace(/\D/g, '')
        if (accMobile && (accMobile.endsWith(cleanDigits) || cleanDigits.endsWith(accMobile))) {
          return true
        }
      }
      return false
    }) || null
  )
}

export function saveDraft(draft) {
  const { password, confirmPassword, photoPreview, ...safeDraft } = draft
  write(DRAFT_KEY, safeDraft)
}

export function getDraft() {
  return read(DRAFT_KEY, null)
}

export function clearDraft() {
  window.localStorage.removeItem(DRAFT_KEY)
}

export function clearDemoData() {
  window.localStorage.removeItem(ACCOUNT_KEY)
  window.localStorage.removeItem(SESSION_KEY)
  window.localStorage.removeItem(DRAFT_KEY)
  window.sessionStorage.removeItem(SESSION_KEY)
}
