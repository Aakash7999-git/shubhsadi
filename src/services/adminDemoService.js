/**
 * SHUBHSADI MASTER ADMIN DATA & AUTHENTICATION SERVICE
 * 
 * Provides client-side Master Admin account setup, salted SHA-256 password verification,
 * session lifecycle management, audit logging, and administrative data storage for all
 * website administration modules.
 * 
 * PROTOTYPE ARCHITECTURE NOTE:
 * In this frontend-only Single Page Application, passwords are verified using Web Crypto
 * SHA-256 with unique per-account salts. In a production environment, authorization,
 * password hashing (e.g. Argon2/Bcrypt), session tokens (HTTP-only cookies), and access
 * control MUST be enforced on a secure server backend.
 */

const MASTER_ADMIN_ACCOUNTS_KEY = 'shubhsadi_master_admin_accounts_v1'
const MASTER_ADMIN_SESSION_KEY = 'shubhsadi_master_admin_session_v1'
const LOG_KEY = 'shubhsadi_admin_activity_v1'
const ACCOUNT_KEY = 'shubhsadi_demo_accounts_v1'
const APPROVAL_KEY = 'shubhsadi_demo_approvals_v1'
const CONTACT_ENQUIRIES_KEY = 'shubhsadi_contact_enquiries_v1'
const FEATURED_PROFILES_KEY = 'shubhsadi_featured_profiles_v1'
const DONATION_CONFIG_KEY = 'shubhsadi_donation_override_v1'
const HOMEPAGE_CONTENT_KEY = 'shubhsadi_homepage_content_v1'
const APPEARANCE_KEY = 'shubhsadi_appearance_v1'

export const ADMIN_SECURITY_DISCLAIMER =
  'Frontend Prototype Notice: Master Admin authentication runs in client-side demonstration mode. Real production deployments require a secure server backend, HTTP-only JWT/session cookies, server-side RBAC, and database-level password hashing.'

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

/* ==========================================================================
   PASSWORD HASHING & SALT GENERATION (Web Crypto SHA-256)
   ========================================================================== */

export function generateSalt() {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const bytes = new Uint8Array(16)
    crypto.getRandomValues(bytes)
    return Array.from(bytes)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')
  }
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

export async function hashPassword(password, salt) {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const enc = new TextEncoder()
    const data = enc.encode(`${salt}:${password}`)
    const buf = await crypto.subtle.digest('SHA-256', data)
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')
  }
  // Deterministic fallback for environments lacking crypto.subtle
  let hash = 0
  const str = `${salt}:${password}`
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i)
    hash |= 0
  }
  return `hash-${Math.abs(hash).toString(16)}`
}

/* ==========================================================================
   MASTER ADMIN ACCOUNT SETUP & AUTHENTICATION
   ========================================================================== */

export function getMasterAdminAccounts() {
  return read(MASTER_ADMIN_ACCOUNTS_KEY, [])
}

export function hasMasterAdmin() {
  const accounts = getMasterAdminAccounts()
  return Array.isArray(accounts) && accounts.length > 0
}

/**
 * Register / Setup a Master Admin account
 */
export async function setupMasterAdmin({ fullName, email, mobile = '', password }) {
  const cleanName = fullName?.trim() || ''
  const cleanEmail = email?.trim().toLowerCase() || ''
  const cleanMobile = mobile?.trim() || ''

  if (!cleanName) throw new Error('Full Name is required.')
  if (!cleanEmail || !cleanEmail.includes('@')) throw new Error('A valid email address is required.')
  if (!password || password.length < 8) throw new Error('Password must be at least 8 characters long.')

  const accounts = getMasterAdminAccounts()
  if (accounts.some((acc) => acc.email === cleanEmail)) {
    throw new Error('An administrator account with this email address already exists.')
  }

  const salt = generateSalt()
  const passwordHash = await hashPassword(password, salt)

  const newAdmin = {
    id: `admin-${Date.now().toString(36)}`,
    fullName: cleanName,
    email: cleanEmail,
    mobile: cleanMobile,
    salt,
    passwordHash,
    role: 'master-admin',
    createdAt: new Date().toISOString(),
  }

  write(MASTER_ADMIN_ACCOUNTS_KEY, [...accounts, newAdmin])
  addAdminLog('admin-setup', 'master-admin', `Master Admin account setup for ${cleanEmail} completed.`)

  return {
    id: newAdmin.id,
    fullName: newAdmin.fullName,
    email: newAdmin.email,
    mobile: newAdmin.mobile,
    role: newAdmin.role,
  }
}

/**
 * Authenticate Master Admin
 */
export async function loginMasterAdmin(email, password, remember = true) {
  const cleanEmail = email?.trim().toLowerCase() || ''
  const accounts = getMasterAdminAccounts()

  const match = accounts.find((acc) => acc.email === cleanEmail)
  if (!match) {
    throw new Error('INVALID_ADMIN_CREDENTIALS')
  }

  const expectedHash = await hashPassword(password, match.salt)
  if (expectedHash !== match.passwordHash) {
    throw new Error('INVALID_ADMIN_CREDENTIALS')
  }

  const session = {
    adminId: match.id,
    email: match.email,
    fullName: match.fullName,
    role: 'master-admin',
    loggedInAt: new Date().toISOString(),
  }

  if (remember) {
    write(MASTER_ADMIN_SESSION_KEY, session)
  } else {
    try {
      window.sessionStorage.setItem(MASTER_ADMIN_SESSION_KEY, JSON.stringify(session))
    } catch {
      write(MASTER_ADMIN_SESSION_KEY, session)
    }
  }

  addAdminLog('admin-login', 'master-admin', `Master Admin ${cleanEmail} logged in successfully.`)
  return session
}

/**
 * Check if Master Admin is currently logged in
 */
export function isMasterAdminLoggedIn() {
  try {
    const local = window.localStorage.getItem(MASTER_ADMIN_SESSION_KEY)
    if (local) return true
    const session = window.sessionStorage.getItem(MASTER_ADMIN_SESSION_KEY)
    if (session) return true
  } catch {
    return false
  }
  return false
}

/**
 * Get active Master Admin session details
 */
export function getMasterAdminSession() {
  try {
    const local = window.localStorage.getItem(MASTER_ADMIN_SESSION_KEY)
    if (local) return JSON.parse(local)
    const session = window.sessionStorage.getItem(MASTER_ADMIN_SESSION_KEY)
    if (session) return JSON.parse(session)
  } catch {
    return null
  }
  return null
}

/**
 * Sign out Master Admin
 */
export function logoutMasterAdmin() {
  try {
    window.localStorage.removeItem(MASTER_ADMIN_SESSION_KEY)
    window.sessionStorage.removeItem(MASTER_ADMIN_SESSION_KEY)
  } catch {
    // Ignore error
  }
  addAdminLog('admin-logout', 'master-admin', 'Master Admin signed out.')
}

// Backward-compatibility aliases for legacy references
export const isAdminLoggedIn = isMasterAdminLoggedIn
export const logoutAdmin = logoutMasterAdmin
export const loginAdmin = (email, password) => loginMasterAdmin(email, password, true)

/* ==========================================================================
   ADMIN ACTIVITY AUDIT LOGGING
   ========================================================================== */

export function addAdminLog(action, target, description) {
  const next = {
    id: `admin-log-${Date.now().toString(36)}`,
    action,
    target,
    description,
    createdAt: new Date().toISOString(),
    demo: true,
  }
  write(LOG_KEY, [next, ...read(LOG_KEY, [])].slice(0, 150))
  return next
}

export function getAdminLogs() {
  return read(LOG_KEY, [])
}

/* ==========================================================================
   PROFILE APPROVAL WORKFLOW
   ========================================================================== */

export function getApprovalStatus(profileId) {
  return read(APPROVAL_KEY, {})[profileId] || 'pending'
}

export function setApprovalStatus(profileId, status) {
  const all = read(APPROVAL_KEY, {})
  all[profileId] = status
  write(APPROVAL_KEY, all)
  addAdminLog('profile-approval-update', profileId, `Updated approval status to ${status}.`)
  return status
}

/* ==========================================================================
   USER ACCOUNT MANAGEMENT
   ========================================================================== */

export function getDemoAccounts() {
  return read(ACCOUNT_KEY, [])
}

export function setDemoAccountStatus(accountId, isActive) {
  const accounts = getDemoAccounts()
  const updated = accounts.map((acc) =>
    acc.id === accountId ? { ...acc, isDeactivated: !isActive } : acc
  )
  write(ACCOUNT_KEY, updated)
  addAdminLog('account-status-toggle', accountId, `Account ${isActive ? 'activated' : 'deactivated'}.`)
  return updated
}

/* ==========================================================================
   COMMUNICATION & CONTACT ENQUIRIES
   ========================================================================== */

const defaultEnquiries = [
  {
    id: 'enquiry-1',
    name: 'Mrs. Sunita Deshmukh',
    relationship: 'Mother',
    contact: '+91 98234 56789',
    topic: 'Privacy & Biodata Verification',
    message: 'We want to upload our daughter’s biodata but wish to keep photographs visible only upon mutual family consent. Please guide us.',
    status: 'new',
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
  },
  {
    id: 'enquiry-2',
    name: 'Rajesh K. Sharma',
    relationship: 'Self',
    contact: 'rajesh.sharma@example.com',
    topic: 'Membership Plans Inquiry',
    message: 'Could you clarify the difference between Gold and Platinum plan assistance for community matchmaking?',
    status: 'reviewed',
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
  },
  {
    id: 'enquiry-3',
    name: 'Amit Patel',
    relationship: 'Father',
    contact: '+91 94250 11223',
    topic: 'Foundation Support Query',
    message: 'Our local community group would like to contribute towards marriage assistance for underprivileged families. Please share details.',
    status: 'new',
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
  },
]

export function getContactEnquiries() {
  const existing = read(CONTACT_ENQUIRIES_KEY, null)
  if (!existing) {
    write(CONTACT_ENQUIRIES_KEY, defaultEnquiries)
    return defaultEnquiries
  }
  return existing
}

export function addContactEnquiry(enquiry) {
  const current = getContactEnquiries()
  const newEnquiry = {
    id: `enquiry-${Date.now().toString(36)}`,
    ...enquiry,
    status: 'new',
    createdAt: new Date().toISOString(),
  }
  const updated = [newEnquiry, ...current]
  write(CONTACT_ENQUIRIES_KEY, updated)
  addAdminLog('contact-enquiry-received', newEnquiry.id, `New inquiry from ${enquiry.name} (${enquiry.topic}).`)
  return newEnquiry
}

export function updateContactEnquiryStatus(enquiryId, status) {
  const current = getContactEnquiries()
  const updated = current.map((item) =>
    item.id === enquiryId ? { ...item, status } : item
  )
  write(CONTACT_ENQUIRIES_KEY, updated)
  addAdminLog('contact-enquiry-status', enquiryId, `Enquiry marked as ${status}.`)
  return updated
}

/* ==========================================================================
   FEATURED PROFILES MANAGEMENT
   ========================================================================== */

export function getFeaturedProfiles() {
  return read(FEATURED_PROFILES_KEY, ['demo-profile-1', 'demo-profile-2', 'demo-profile-3', 'demo-profile-4'])
}

export function toggleFeaturedProfile(profileId) {
  const current = getFeaturedProfiles()
  const exists = current.includes(profileId)
  const next = exists ? current.filter((id) => id !== profileId) : [...current, profileId]
  write(FEATURED_PROFILES_KEY, next)
  addAdminLog('featured-profile-toggle', profileId, `${exists ? 'Removed from' : 'Added to'} featured profiles.`)
  return next
}

/* ==========================================================================
   DONATION & FOUNDATION CONFIGURATION OVERRIDES
   ========================================================================== */

export function getAdminDonationConfig() {
  return read(DONATION_CONFIG_KEY, {
    beneficiaryName: 'Yuva Prerna Foundation',
    accountNumber: '701801010050235',
    ifscCode: 'UBIN0570184',
    bankName: 'Union Bank of India',
    upiId: 'QR919453309686-0235@unionbankofindia',
    qrImagePath: '/images/donation/shubhsadi-donation-upi-qr.png',
    voluntaryNotice: 'All voluntary contributions directly support daughters’ marriage expenses with transparent social welfare oversight.',
  })
}

export function saveAdminDonationConfig(config) {
  write(DONATION_CONFIG_KEY, config)
  addAdminLog('donation-config-updated', 'donation', 'Updated official donation and bank details.')
  return config
}
