import { SECURITY_DISCLOSURE } from '../../utils/security'

export default function PrivacyNotice({
  title = 'Frontend Prototype & Privacy Assurance',
  children,
  compact = false,
}) {
  return (
    <aside className={`prototype-notice${compact ? ' compact' : ''}`} role="note">
      <div className="notice-icon" aria-hidden="true">✦</div>
      <div className="notice-content">
        <strong>{title}</strong>
        <p>{children || SECURITY_DISCLOSURE}</p>
      </div>
    </aside>
  )
}

