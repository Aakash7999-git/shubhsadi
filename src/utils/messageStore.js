const KEY = 'shubhsadi_messages_v1'

function read() {
  try {
    return JSON.parse(window.localStorage.getItem(KEY) || '{}')
  } catch {
    return {}
  }
}

function write(value) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(value))
  } catch {
    return false
  }
  return true
}

export function getConversations(accountId) {
  return read()[accountId] || []
}

export function sendDemoMessage(senderId, receiverId, body) {
  const all = read()
  const message = {
    id: `message-${Date.now().toString(36)}`,
    senderId,
    receiverId,
    body: body.trim(),
    createdAt: new Date().toISOString(),
    readBy: { [senderId]: true, [receiverId]: false },
    demo: true,
  }
  const participants = [senderId, receiverId]
  participants.forEach((id) => {
    all[id] = [...(all[id] || []), message].slice(-100)
  })
  write(all)
  return message
}

export function markConversationRead(accountId, otherProfileId) {
  const all = read()
  const messages = all[accountId] || []
  const ids = new Set(messages.filter((message) => [message.senderId, message.receiverId].includes(otherProfileId)).map((message) => message.id))
  Object.keys(all).forEach((id) => {
    all[id] = (all[id] || []).map((message) => ids.has(message.id) ? { ...message, readBy: { ...message.readBy, [accountId]: true } } : message)
  })
  write(all)
}

export function deleteConversation(accountId, otherProfileId) {
  const all = read()
  const messages = all[accountId] || []
  const ids = new Set(messages.filter((message) => [message.senderId, message.receiverId].includes(otherProfileId)).map((message) => message.id))
  Object.keys(all).forEach((id) => { all[id] = (all[id] || []).filter((message) => !ids.has(message.id)) })
  write(all)
}
