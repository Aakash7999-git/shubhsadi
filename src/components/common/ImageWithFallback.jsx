import { useState } from 'react'

export default function ImageWithFallback({
  src,
  alt = 'Profile photo',
  className = '',
  loading = 'lazy',
  ...props
}) {
  const [error, setError] = useState(false)

  if (!src || error) {
    return (
      <div className={`image-fallback ${className}`} role="img" aria-label={alt}>
        <img
          src="/images/branding/shubhsadi-logo.png"
          alt={alt}
          style={{ width: '45%', height: '45%', objectFit: 'contain', opacity: 0.9, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.15))' }}
        />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      onError={() => setError(true)}
      {...props}
    />
  )
}

