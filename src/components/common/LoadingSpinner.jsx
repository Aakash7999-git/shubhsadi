export default function LoadingSpinner({ text = 'Loading thoughtful connections…' }) {
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <div className="spinner-haldi" aria-hidden="true">
        <span className="spinner-inner">
          <img
            src="/images/branding/shubhsadi-logo.png"
            alt=""
            className="spinner-logo-img"
          />
        </span>
      </div>
      <p className="loading-text">{text}</p>
    </div>
  )
}

