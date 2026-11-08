/**
 * ShubhSadi Frontend Security, Privacy and Sanitization Utilities
 * Implements client-side protections, input sanitization, and prototype safety controls.
 */

export const SECURITY_DISCLOSURE = 
  'ShubhSadi is currently a browser-based frontend demonstration. All accounts, messages, subscriptions and profiles are stored locally in this browser. No personal data, real passwords or financial credentials are transmitted to a backend server.'

/**
 * Sanitizes plain text input by stripping script tags, javascript: triggers and HTML tags.
 */
export function sanitizeInput(input) {
  if (typeof input !== 'string') return input
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<[^>]+>/g, '')
    .replace(/javascript:/gi, '')
    .trim()
}

/**
 * Sanitizes URLs to prevent javascript: or malformed protocol injections.
 */
export function sanitizeUrl(url) {
  if (typeof url !== 'string') return ''
  const trimmed = url.trim()
  if (!trimmed) return ''
  
  // Safe relative paths
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed
  }
  
  // Safe absolute protocols
  try {
    const parsed = new URL(trimmed)
    if (['http:', 'https:', 'blob:'].includes(parsed.protocol)) {
      return trimmed
    }
  } catch {
    // If not a valid URL, reject
    return ''
  }
  return ''
}

/**
 * Validates redirection path to prevent Open Redirect attacks.
 * Only allows internal routes starting with a single '/'
 */
export function safeRedirect(path, fallback = '/') {
  if (typeof path !== 'string') return fallback
  const trimmed = path.trim()
  // Must start with '/' but not '//' or '/\'
  if (trimmed.startsWith('/') && !trimmed.startsWith('//') && !trimmed.startsWith('/\\')) {
    return trimmed
  }
  return fallback
}

/**
 * Safely parses JSON with fallback and error handling.
 */
export function safeJsonParse(raw, fallback = null) {
  if (!raw) return fallback
  try {
    return JSON.parse(raw)
  } catch (err) {
    return fallback
  }
}

/**
 * Safely writes to localStorage with QuotaExceededError protection.
 */
export function safeLocalStorageSet(key, value) {
  try {
    window.localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value))
    return true
  } catch (err) {
    // If localStorage quota is exceeded or unavailable, warn gracefully
    console.warn('Storage operation unavailable or quota exceeded:', err?.message)
    return false
  }
}

/**
 * Validates uploaded image files for allowed MIME types and reasonable file sizes.
 */
export function validateImageFile(file, maxBytes = 3 * 1024 * 1024) {
  if (!file) {
    return { valid: false, error: 'No file selected.' }
  }
  const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp']
  if (!allowedMimeTypes.includes(file.type)) {
    return {
      valid: false,
      error: 'Please select a valid image format (JPEG, PNG, or WebP).',
    }
  }
  if (file.size > maxBytes) {
    const maxMb = Math.round(maxBytes / (1024 * 1024))
    return {
      valid: false,
      error: `The image file size exceeds the ${maxMb}MB limit. Please choose a smaller image.`,
    }
  }
  return { valid: true }
}

/**
 * Masks sensitive contact information (phone number / email) when viewing profiles.
 * Only displays full contact if authorized (e.g. mutual accepted interest).
 */
export function maskPhone(phone, isAuthorized = false) {
  if (!phone) return 'Not provided'
  if (isAuthorized) return phone
  const clean = phone.replace(/\s+/g, '')
  if (clean.length >= 10) {
    return `${clean.slice(0, 3)}••••••${clean.slice(-2)} (Protected)`
  }
  return '•••••••••• (Protected)'
}

export function maskEmail(email, isAuthorized = false) {
  if (!email) return 'Not provided'
  if (isAuthorized) return email
  const [user, domain] = email.split('@')
  if (!domain) return '•••••• (Protected)'
  const visibleUser = user.length > 2 ? `${user.slice(0, 2)}••••` : '••••'
  return `${visibleUser}@${domain} (Protected)`
}

