import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * ScrollToTop ensures that when users navigate between routes in this Single Page Application (SPA),
 * the window resets to the top-left coordinate (0, 0), or scrolls smoothly to the target hash element.
 * This fixes the issue where navigating from a scrolled page (like homepage) leaves other pages
 * appearing scrolled down or stuck underneath the homepage.
 */
export default function ScrollToTop() {
  const { pathname, search, hash } = useLocation()

  useEffect(() => {
    // If a hash anchor is provided (e.g., #faq or #payment-section), attempt to scroll to it
    if (hash) {
      // Small timeout allows the target page/DOM elements to mount
      const timer = setTimeout(() => {
        const element = document.querySelector(hash)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
        }
      }, 50)
      return () => clearTimeout(timer)
    }

    // Default: Reset scroll position to top instantly on every route change
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, search, hash])

  return null
}

