import { getPlan } from '../data/membershipPlans'

const KEY = 'shubhsadi_memberships_v1'
const HISTORY_KEY = 'shubhsadi_subscription_history_v1'

function read(key, fallback) {
  try { return JSON.parse(window.localStorage.getItem(key) || JSON.stringify(fallback)) } catch { return fallback }
}
function write(key, value) { try { window.localStorage.setItem(key, JSON.stringify(value)); return true } catch { return false } }
function scoped(key, id) { return read(key, {})[id] || null }

export function getMembership(accountId) {
  const saved = scoped(KEY, accountId)
  if (!saved) return { accountId, planId: 'free', status: 'free', startedAt: null, expiresAt: null }
  if (saved.expiresAt && new Date(saved.expiresAt) <= new Date() && saved.planId !== 'free') {
    const expired = { ...saved, planId: 'free', status: 'expired', expiresAt: null }
    saveMembership(expired)
    return expired
  }
  return saved
}
export function saveMembership(membership) {
  const all = read(KEY, {})
  all[membership.accountId] = membership
  write(KEY, all)
  return membership
}
export function getMembershipHistory(accountId) { return read(HISTORY_KEY, {})[accountId] || [] }
export function canAccess(accountId, entitlement) { return getPlan(getMembership(accountId).planId).entitlements.includes(entitlement) }
export function getRemainingDays(membership) {
  if (!membership.expiresAt) return null
  return Math.max(0, Math.ceil((new Date(membership.expiresAt) - new Date()) / 86400000))
}
export function subscribe(accountId, planId) {
  const plan = getPlan(planId)
  if (plan.id === 'free') {
    const membership = { accountId, planId: 'free', status: 'free', startedAt: null, expiresAt: null }
    saveMembership(membership)
    return { membership, record: null }
  }
  const startedAt = new Date()
  const expiresAt = new Date(startedAt)
  expiresAt.setMonth(expiresAt.getMonth() + plan.durationMonths)
  const membership = { accountId, planId, status: 'active', startedAt: startedAt.toISOString(), expiresAt: expiresAt.toISOString() }
  saveMembership(membership)
  const history = getMembershipHistory(accountId)
  const record = { id: `demo-txn-${Date.now().toString(36)}`, accountId, planId, amount: plan.price, durationMonths: plan.durationMonths, status: 'simulated', method: 'Demo Transaction', createdAt: startedAt.toISOString(), reference: `SS-DEMO-${Date.now().toString().slice(-8)}` }
  const all = read(HISTORY_KEY, {})
  all[accountId] = [record, ...history].slice(0, 50)
  write(HISTORY_KEY, all)
  return { membership, record }
}
export function simulateExpiry(accountId) {
  const current = getMembership(accountId)
  if (current.planId === 'free') return current
  return saveMembership({ ...current, expiresAt: new Date(Date.now() - 86400000).toISOString() })
}
export function extendMembership(accountId, months = 1) {
  const current = getMembership(accountId)
  const base = current.expiresAt && new Date(current.expiresAt) > new Date() ? new Date(current.expiresAt) : new Date()
  base.setMonth(base.getMonth() + months)
  return saveMembership({ ...current, status: 'active', expiresAt: base.toISOString() })
}
export function cancelMembership(accountId) {
  const current = getMembership(accountId)
  return saveMembership({ ...current, planId: 'free', status: 'cancelled', expiresAt: null })
}
