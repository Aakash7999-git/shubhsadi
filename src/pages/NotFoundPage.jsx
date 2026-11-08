import { Link } from 'react-router-dom'
import SEOHead from '../components/common/SEOHead'

export default function NotFoundPage() {
  return (
    <section className="simple-page not-found-page">
      <SEOHead
        title="404 – Page Not Found | ShubhSadi"
        description="The page you are looking for could not be found. Explore ShubhSadi matches, membership, or return home."
        noindex={true}
      />
      <div className="container narrow">
        <div className="not-found-card">
          <span className="not-found-badge" aria-hidden="true">404</span>
          <p className="eyebrow">A Path Less Traveled</p>
          <h1>That page took a <em>different turn.</em></h1>
          <p className="hero-lede">
            The page you requested may have moved or does not exist. You can explore meaningful connections, read about our mission, or return to the homepage.
          </p>
          <div className="button-row center-actions">
            <Link className="button button-primary" to="/">
              Return Home
            </Link>
            <Link className="button button-outline" to="/matches">
              Explore Matches
            </Link>
            <Link className="text-link" to="/how-it-works">
              How It Works →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

