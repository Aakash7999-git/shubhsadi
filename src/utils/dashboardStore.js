const KEYS = {
  interests: 'shubhsadi_interests_v1',
  notifications: 'shubhsadi_notifications_v1',
  activity: 'shubhsadi_activity_v1',
  blocked: 'shubhsadi_blocked_profiles_v1',
  viewed: 'shubhsadi_recently_viewed_v1',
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
  } catch {
    // Browser storage can be unavailable; the current UI still remains usable.
  }
}

function scoped(key, accountId) {
  return read(key, {})[accountId] || []
}

function saveScoped(key, accountId, value) {
  const all = read(key, {})
  all[accountId] = value
  write(key, all)
  return value
}

export function getInterests(accountId) { return scoped(KEYS.interests, accountId) }
export function getNotifications(accountId) { return scoped(KEYS.notifications, accountId) }
export function getActivity(accountId) { return scoped(KEYS.activity, accountId) }
export function getBlocked(accountId) { return scoped(KEYS.blocked, accountId) }
export function getViewed(accountId) { return scoped(KEYS.viewed, accountId) }

export function addActivity(accountId, type, message, relatedProfileId = '') {
  const next = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, type, message, relatedProfileId, createdAt: new Date().toISOString(), demo: true }
  saveScoped(KEYS.activity, accountId, [next, ...getActivity(accountId)].slice(0, 100))
  return next
}

export function addNotification(accountId, title, message, link = '') {
  const next = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, title, message, link, read: false, createdAt: new Date().toISOString(), demo: true }
  saveScoped(KEYS.notifications, accountId, [next, ...getNotifications(accountId)].slice(0, 100))
  return next
}

export function recordViewed(accountId, profileId) {
  const next = [{ profileId, viewedAt: new Date().toISOString() }, ...getViewed(accountId).filter((item) => item.profileId !== profileId)].slice(0, 50)
  saveScoped(KEYS.viewed, accountId, next)
  addActivity(accountId, 'profile-viewed', `Viewed illustrative profile ${profileId}.`, profileId)
}

export function toggleBlocked(accountId, profileId) {
  const current = getBlocked(accountId)
  const next = current.includes(profileId) ? current.filter((id) => id !== profileId) : [...current, profileId]
  saveScoped(KEYS.blocked, accountId, next)
  addActivity(accountId, next.includes(profileId) ? 'profile-blocked' : 'profile-unblocked', `${next.includes(profileId) ? 'Blocked' : 'Unblocked'} illustrative profile ${profileId}.`, profileId)
  return next
}

export function sendInterest(senderId, receiverId, message = '') {
  const all = read(KEYS.interests, {})
  const records = Object.values(all).flat()
  const existing = records.find((item) => item.senderId === senderId && item.receiverId === receiverId && item.status === 'pending')
  if (existing) return { error: 'ALREADY_SENT' }
  const interest = { id: `interest-${Date.now().toString(36)}`, senderId, receiverId, status: 'pending', message, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), demo: true }
  all[senderId] = [...(all[senderId] || []), interest]
  all[receiverId] = [...(all[receiverId] || []), interest]
  write(KEYS.interests, all)
  return { interest }
}

export function updateInterest(accountId, interestId, status) {
  const all = read(KEYS.interests, {})
  const records = Object.values(all).flat().filter((item, index, list) => list.findIndex((candidate) => candidate.id === item.id) === index)
  const target = records.find((item) => item.id === interestId)
  if (!target || target.receiverId !== accountId || target.status !== 'pending') return false
  target.status = status
  target.updatedAt = new Date().toISOString()
  const participantIds = [target.senderId, target.receiverId]
  participantIds.forEach((id) => { all[id] = [...(all[id] || []).filter((item) => item.id !== interestId), target] })
  write(KEYS.interests, all)
  return target
}

export function withdrawInterest(accountId, interestId) {
  const all = read(KEYS.interests, {})
  const target = (all[accountId] || []).find((item) => item.id === interestId)
  if (!target || target.senderId !== accountId || target.status !== 'pending') return false
  target.status = 'withdrawn'
  target.updatedAt = new Date().toISOString()
  ;[target.senderId, target.receiverId].forEach((id) => { all[id] = [...(all[id] || []).filter((item) => item.id !== interestId), target] })
  write(KEYS.interests, all)
  return target
}

export function updateNotification(accountId, id, updates) {
  const next = getNotifications(accountId).map((item) => item.id === id ? { ...item, ...updates } : item)
  saveScoped(KEYS.notifications, accountId, next)
  return next
}

export function seedDemoVisitors(accountId, profiles) {
  if (getViewed(accountId).length || getActivity(accountId).length) return
  profiles.slice(2, 5).forEach((profile, index) => {
    addActivity(accountId, 'profile-visitor', `${profile.profileId} viewed your illustrative profile.`, profile.profileId)
    if (index === 0) addNotification(accountId, 'A profile visited you', `${profile.firstName} is an illustrative visitor in this prototype.`, '/dashboard/visitors')
  })
}
