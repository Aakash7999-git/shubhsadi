const SEARCH_KEY = 'shubhsadi_saved_searches_v1'
const SHORTLIST_KEY = 'shubhsadi_shortlisted_profiles_v1'

function read(key, fallback) {
  try { return JSON.parse(window.localStorage.getItem(key) || JSON.stringify(fallback)) } catch { return fallback }
}
function write(key, value) { window.localStorage.setItem(key, JSON.stringify(value)) }
export function getSavedSearches(accountId) { return read(SEARCH_KEY, {})[accountId] || [] }
export function saveSearch(accountId, search) {
  const all = read(SEARCH_KEY, {})
  const next = { id: Date.now().toString(36), ...search }
  all[accountId] = [...(all[accountId] || []), next]
  write(SEARCH_KEY, all)
  return next
}
export function deleteSearch(accountId, id) {
  const all = read(SEARCH_KEY, {})
  all[accountId] = (all[accountId] || []).filter((item) => item.id !== id)
  write(SEARCH_KEY, all)
}
export function getShortlist(accountId) { return read(SHORTLIST_KEY, {})[accountId] || [] }
export function toggleShortlist(accountId, profileId) {
  const all = read(SHORTLIST_KEY, {})
  const current = all[accountId] || []
  all[accountId] = current.includes(profileId) ? current.filter((id) => id !== profileId) : [...current, profileId]
  write(SHORTLIST_KEY, all)
  return all[accountId]
}
