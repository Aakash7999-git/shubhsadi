export const membershipPlans = [
  { id: 'free', name: 'Free', price: 0, durationMonths: 0, description: 'A thoughtful starting point for your journey.', benefits: ['Create a profile', 'Browse illustrative profiles', 'Receive interests'], entitlements: ['profile', 'browse', 'received-interests'] },
  { id: 'silver', name: 'Silver', price: 999, durationMonths: 3, description: 'More ways to discover meaningful matches.', benefits: ['Everything in Free', 'Advanced search filters', 'Send more interests', 'Recommended matches'], entitlements: ['profile', 'browse', 'received-interests', 'advanced-search', 'send-interest', 'recommendations'] },
  { id: 'gold', name: 'Gold', price: 1999, durationMonths: 6, description: 'A richer, more intentional discovery experience.', benefits: ['Everything in Silver', 'Premium messaging preview', 'Profile insights', 'Priority placement'], entitlements: ['profile', 'browse', 'received-interests', 'advanced-search', 'send-interest', 'recommendations', 'messaging', 'insights', 'priority'] },
  { id: 'platinum', name: 'Platinum', price: 3499, durationMonths: 12, description: 'Our most complete premium demonstration.', benefits: ['Everything in Gold', 'Profile highlighting', 'Premium support preview', 'Highest priority placement'], entitlements: ['profile', 'browse', 'received-interests', 'advanced-search', 'send-interest', 'recommendations', 'messaging', 'insights', 'priority', 'highlight', 'support'] },
]

export const comparisonFeatures = [
  ['Profile creation', 'profile'], ['Profile visibility', 'browse'], ['Advanced search filters', 'advanced-search'], ['Recommended matches', 'recommendations'], ['Send interests', 'send-interest'], ['Messaging preview', 'messaging'], ['Profile insights', 'insights'], ['Priority placement', 'priority'], ['Profile highlighting', 'highlight'], ['Premium support preview', 'support'],
]

export function getPlan(id = 'free') {
  return membershipPlans.find((plan) => plan.id === id) || membershipPlans[0]
}
