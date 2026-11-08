const CATALOG_KEY = 'shubhsadi_catalog_options_v1'

const defaults = {
  communities: ['General', 'Brahmin', 'Khatri', 'Rajput', 'Jain', 'Other'],
  religions: ['Hindu', 'Muslim', 'Sikh', 'Christian', 'Jain', 'Buddhist', 'Other'],
  testimonials: ['A sample family found the journey thoughtful.'],
}

function read() {
  try { return JSON.parse(window.localStorage.getItem(CATALOG_KEY) || '{}') } catch { return {} }
}

function write(value) {
  try { window.localStorage.setItem(CATALOG_KEY, JSON.stringify(value)); return true } catch { return false }
}

export function getCatalogOptions(type) {
  const saved = read()[type]
  return Array.isArray(saved) && saved.length ? saved.filter((item) => item.enabled !== false).map((item) => item.name || item) : defaults[type]
}

export function getCatalogRecords(type) {
  const saved = read()[type]
  return Array.isArray(saved) ? saved : defaults[type].map((name) => ({ name, enabled: true }))
}

export function saveCatalogRecords(type, records) {
  const all = read()
  all[type] = records
  write(all)
  return records
}
