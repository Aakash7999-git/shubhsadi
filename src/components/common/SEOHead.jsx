import { useEffect } from 'react'

/**
 * Dynamic SEO and Document Metadata Manager
 * Updates page title, meta description, canonical link, robots directives, and JSON-LD structured data.
 * Respects real-time administrative SEO configurations stored in LocalStorage.
 */
export default function SEOHead({
  title = 'ShubhSadi | Rishtey Jo Dil Se Judey – Premium Indian Matrimony',
  description = 'ShubhSadi is a premium, inclusive Indian matrimonial platform for meaningful beginnings, traditional family values, and thoughtful lifelong connections.',
  canonical = 'https://shubhsadi.com/',
  noindex = false,
  structuredData = null,
}) {
  useEffect(() => {
    let effectiveTitle = title
    let effectiveDesc = description
    let effectiveCanonical = canonical
    let effectiveOgImage = '/images/hero/hero-wedding-couple.jpg'

    try {
      const custom = JSON.parse(localStorage.getItem('shubhsadi_seo_meta_v1') || '{}')
      if (custom.siteTitle && (title.includes('ShubhSadi | Rishtey') || title.startsWith('ShubhSadi |'))) {
        effectiveTitle = custom.siteTitle
      }
      if (custom.metaDescription && (description.includes('ShubhSadi') || description.includes('matrimonial'))) {
        effectiveDesc = custom.metaDescription
      }
      if (custom.canonicalUrl && canonical === 'https://shubhsadi.com/') {
        effectiveCanonical = custom.canonicalUrl
      }
      if (custom.ogImage) {
        effectiveOgImage = custom.ogImage
      }
    } catch {
      // fallback to props
    }

    // 1. Update Title
    const formattedTitle = effectiveTitle.includes('ShubhSadi') ? effectiveTitle : `${effectiveTitle} | ShubhSadi`
    document.title = formattedTitle

    // 2. Meta description
    let metaDesc = document.querySelector('meta[name="description"]')
    if (!metaDesc) {
      metaDesc = document.createElement('meta')
      metaDesc.name = 'description'
      document.head.appendChild(metaDesc)
    }
    metaDesc.content = effectiveDesc

    // 3. Robots directive (noindex for private/account pages)
    let metaRobots = document.querySelector('meta[name="robots"]')
    if (!metaRobots) {
      metaRobots = document.createElement('meta')
      metaRobots.name = 'robots'
      document.head.appendChild(metaRobots)
    }
    metaRobots.content = noindex ? 'noindex, nofollow' : 'index, follow'

    // 4. Canonical URL
    let linkCanonical = document.querySelector('link[rel="canonical"]')
    if (!linkCanonical) {
      linkCanonical = document.createElement('link')
      linkCanonical.rel = 'canonical'
      document.head.appendChild(linkCanonical)
    }
    linkCanonical.href = effectiveCanonical

    // 5. Open Graph Tags
    const updateOg = (property, content) => {
      let tag = document.querySelector(`meta[property="${property}"]`)
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('property', property)
        document.head.appendChild(tag)
      }
      tag.content = content
    }
    updateOg('og:title', formattedTitle)
    updateOg('og:description', effectiveDesc)
    updateOg('og:url', effectiveCanonical)
    updateOg('og:image', effectiveOgImage)

    // 6. JSON-LD Structured Data
    const scriptId = 'shubhsadi-structured-data'
    let scriptTag = document.getElementById(scriptId)
    if (structuredData) {
      if (!scriptTag) {
        scriptTag = document.createElement('script')
        scriptTag.id = scriptId
        scriptTag.type = 'application/ld+json'
        document.head.appendChild(scriptTag)
      }
      scriptTag.text = JSON.stringify(structuredData)
    } else if (scriptTag) {
      scriptTag.remove()
    }

    return () => {
      // cleanup structured data if navigating away
      const tag = document.getElementById(scriptId)
      if (tag) tag.remove()
    }
  }, [title, description, canonical, noindex, structuredData])

  return null
}
