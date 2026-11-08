import { Link } from 'react-router-dom'

/**
 * Standard Left-Aligned Page Breadcrumbs
 */
export function PageBreadcrumbs({ items = [] }) {
  if (!items || items.length === 0) return null

  return (
    <nav className="breadcrumb-nav" aria-label="Breadcrumbs">
      {items.map((item, index) => {
        const isLast = index === items.length - 1
        return (
          <span key={index} className="breadcrumb-crumb">
            {index > 0 && (
              <span className="breadcrumb-divider" aria-hidden="true">
                ›
              </span>
            )}
            {isLast || !item.to ? (
              <span aria-current="page" className="breadcrumb-active">
                {item.label}
              </span>
            ) : (
              <Link to={item.to} className="breadcrumb-link">
                {item.label}
              </Link>
            )}
          </span>
        )
      })}
    </nav>
  )
}

/**
 * Standard Left-Aligned PageHeader Component
 * Ensures uniform visual hierarchy, consistent left-alignment, typography,
 * and vertical spacing across all pages of ShubhSadi.
 */
export default function PageHeader({
  breadcrumbs,
  eyebrow,
  title,
  subtitle,
  actions,
  children,
  className = '',
}) {
  return (
    <header className={`page-header-standard ${className}`.trim()}>
      {breadcrumbs && <PageBreadcrumbs items={breadcrumbs} />}
      {eyebrow && <p className="page-header-eyebrow">{eyebrow}</p>}
      <h1 className="page-header-title">{title}</h1>
      {subtitle && <p className="page-header-lead">{subtitle}</p>}
      {children}
      {actions && <div className="page-header-actions">{actions}</div>}
    </header>
  )
}

