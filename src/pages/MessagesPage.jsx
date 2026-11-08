import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../context/AuthContext'
import { demoProfiles } from '../data/demoProfiles'
import { getInterests, getBlocked, addActivity, addNotification } from '../utils/dashboardStore'
import { deleteConversation, getConversations, markConversationRead, sendDemoMessage } from '../utils/messageStore'
import { getProfile } from '../utils/profileStore'
import { sanitizeInput } from '../utils/security'
import SEOHead from '../components/common/SEOHead'

export default function MessagesPage() {
  const { t } = useTranslation()
  const { account } = useAuth()
  const currentId = getProfile(account).profileId
  const interests = getInterests(currentId)
  const blocked = getBlocked(currentId)
  
  // Require mutual acceptance and exclude blocked profiles
  const acceptedIds = interests
    .filter((item) => item.status === 'accepted')
    .map((item) => (item.senderId === currentId ? item.receiverId : item.senderId))

  const availableProfiles = demoProfiles.filter(
    (profile) => acceptedIds.includes(profile.profileId) && !blocked.includes(profile.profileId)
  )

  const [selectedId, setSelectedId] = useState(availableProfiles[0]?.profileId || '')
  const [body, setBody] = useState('')
  const [error, setError] = useState('')
  const [refresh, setRefresh] = useState(0)

  const selected = availableProfiles.find((profile) => profile.profileId === selectedId)
  const messages = useMemo(
    () =>
      getConversations(currentId).filter((message) =>
        [message.senderId, message.receiverId].includes(selectedId)
      ),
    [currentId, selectedId, refresh]
  )

  useEffect(() => {
    if (selectedId) markConversationRead(currentId, selectedId)
  }, [currentId, selectedId, refresh])

  function submit(event) {
    event.preventDefault()
    if (!selected) return

    const sanitized = sanitizeInput(body)
    if (!sanitized) {
      setError('Please write a message before sending.')
      return
    }
    if (sanitized.length > 500) {
      setError('Please keep messages under 500 characters.')
      return
    }

    sendDemoMessage(currentId, selected.profileId, sanitized)
    addNotification(
      selected.profileId,
      'New message received',
      'You received an illustrative message from an accepted connection.',
      '/dashboard/messages'
    )
    addActivity(
      currentId,
      'message-sent',
      `Sent a message to ${selected.firstName} (${selected.profileId}).`,
      selected.profileId
    )

    setBody('')
    setError('')
    setRefresh((val) => val + 1)
  }

  return (
    <section className="messages-page">
      <SEOHead
        title="Private Conversations – User Messages | ShubhSadi"
        description="Private matrimonial messaging for mutual connections."
        noindex={true}
      />

      <div className="container">
        <div className="messages-heading">
          <div>
            <p className="eyebrow">{t('messages.title', 'Private Conversations')}</p>
            <h1>
              {t('messages.title', 'Conversations with care.')}
            </h1>
            <p>
              Direct messaging is available between mutually accepted connections. All messages are demonstration records stored locally in your browser.
            </p>
          </div>
          <Link className="button button-outline" to="/dashboard">
            {t('common.myDashboard', 'Back to dashboard')}
          </Link>
        </div>

        {availableProfiles.length ? (
          <div className="messages-layout">
            <aside className="conversation-list">
              <h2>Accepted Connections</h2>
              {availableProfiles.map((profile) => (
                <button
                  className={selectedId === profile.profileId ? 'active' : ''}
                  type="button"
                  key={profile.profileId}
                  onClick={() => setSelectedId(profile.profileId)}
                >
                  <span className="conversation-thumb">
                    {profile.photoUrl ? (
                      <img
                        src={profile.photoUrl}
                        alt={profile.firstName}
                        className="conversation-thumb-img"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                          e.currentTarget.nextElementSibling.style.display = 'grid'
                        }}
                      />
                    ) : null}
                    <span className="conversation-initial" style={{ display: profile.photoUrl ? 'none' : 'grid' }}>
                      {profile.firstName.slice(0, 1)}
                    </span>
                  </span>
                  <strong>
                    {profile.firstName} {profile.lastName}
                  </strong>
                  <small>{profile.city} · {profile.profileId}</small>
                </button>
              ))}
            </aside>

            <main className="conversation-panel">
              <div className="conversation-header">
                <div className="conversation-thumb header-thumb">
                  {selected?.photoUrl ? (
                    <img
                      src={selected.photoUrl}
                      alt={selected.firstName}
                      className="conversation-thumb-img"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                        e.currentTarget.nextElementSibling.style.display = 'grid'
                      }}
                    />
                  ) : null}
                  <span className="conversation-initial" style={{ display: selected?.photoUrl ? 'none' : 'grid' }}>
                    {selected?.firstName?.slice(0, 1) || 'S'}
                  </span>
                </div>
                <div>
                  <h2>
                    {selected?.firstName} {selected?.lastName}
                  </h2>
                  <small>{selected?.profileId} · Mutual connection preview</small>
                </div>
                <button
                  className="text-button danger"
                  type="button"
                  onClick={() => {
                    if (window.confirm('Delete this demonstration chat history?')) {
                      deleteConversation(currentId, selected.profileId)
                      setRefresh((v) => v + 1)
                    }
                  }}
                >
                  {t('messages.deleteChat', 'Delete conversation')}
                </button>
              </div>

              <div className="message-list">
                {messages.length ? (
                  messages.map((message) => (
                    <div
                      className={`message-bubble${message.senderId === currentId ? ' mine' : ''}`}
                      key={message.id}
                    >
                      <p>{message.body}</p>
                      <small>{new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</small>
                    </div>
                  ))
                ) : (
                  <div className="message-empty">
                    <span aria-hidden="true">♡</span>
                    <p>
                      Your conversation with {selected?.firstName} can begin with a warm, respectful family introduction.
                    </p>
                  </div>
                )}
              </div>

              <form className="message-compose" onSubmit={submit}>
                <label className="sr-only" htmlFor="message-input">
                  {t('messages.typeMessage', 'Type your message')}
                </label>
                <textarea
                  id="message-input"
                  rows="3"
                  maxLength="500"
                  value={body}
                  onChange={(e) => {
                    setBody(e.target.value)
                    setError('')
                  }}
                  placeholder={t('messages.typeMessage', 'Write a thoughtful, respectful message…')}
                />
                <div>
                  <small>{body.length}/500</small>
                  {error && <p role="alert">{error}</p>}
                </div>
                <button className="button button-primary" type="submit">
                  {t('messages.send', 'Send message')}
                </button>
              </form>
              <div style={{ padding: '8px 12px', background: 'var(--color-haldi-light, #FFF8E7)', borderRadius: 'var(--radius)', border: '1px solid var(--color-champagne)', marginTop: '12px' }}>
                <p style={{ margin: 0, fontSize: '11px', color: '#555' }}>
                  🛡️ {t('messages.chatSafety', 'Matrimonial Safety: Never share banking OTPs, financial details, or passwords with anyone.')}
                </p>
              </div>
            </main>
          </div>
        ) : (
          <div className="message-page-empty">
            <span aria-hidden="true">♡</span>
            <h2>{t('messages.noConversations', 'Messaging follows mutual acceptance.')}</h2>
            <p>
              {t('messages.conversationPrompt', 'To protect member privacy, messaging is only unlocked after both parties accept an expression of interest.')}
            </p>
            <div className="button-row center-actions">
              <Link className="button button-primary" to="/dashboard/interests">
                {t('dashboard.interests', 'Check received interests')}
              </Link>
              <Link className="button button-outline" to="/matches">
                {t('common.findMatches', 'Explore eligible matches')}
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
