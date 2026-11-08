import { useState } from 'react'

/**
 * Robust ProfileAvatar component with smooth fallback to monogram avatar.
 * Zero external dependencies. Fully responsive and accessible.
 */
export default function ProfileAvatar({
  src,
  alt = 'Profile photograph',
  gender = 'Bride',
  initial = 'S',
  size = 'md',
  className = '',
  badge = null,
}) {
  const [hasError, setHasError] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  const genderClass = gender ? `avatar-${gender.toLowerCase()}` : 'avatar-bride'
  const sizeClass = `avatar-size-${size}`

  const showMonogram = !src || hasError

  return (
    <div className={`profile-avatar-container ${sizeClass} ${className}`}>
      {showMonogram ? (
        <div className={`avatar-monogram ${genderClass}`} aria-label={alt}>
          <span>{initial.toUpperCase()}</span>
        </div>
      ) : (
        <div className={`avatar-img-wrapper ${genderClass} ${isLoaded ? 'loaded' : 'loading'}`}>
          <img
            src={src}
            alt={alt}
            className="avatar-photo"
            loading="lazy"
            decoding="async"
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
          />
          {!isLoaded && (
            <div className={`avatar-skeleton ${genderClass}`}>
              <span>{initial.toUpperCase()}</span>
            </div>
          )}
        </div>
      )}
      {badge && <span className="avatar-badge">{badge}</span>}
    </div>
  )
}

