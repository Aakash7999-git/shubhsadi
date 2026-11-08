import { Outlet } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import BackToTop from '../components/common/BackToTop'
import ScrollToTop from '../components/common/ScrollToTop'
import FloatingDonateButton from '../components/common/FloatingDonateButton'

export default function SiteLayout() {
  return (
    <div className="site-shell">
      <ScrollToTop />
      <Header />
      <FloatingDonateButton />
      <main id="main-content" className="site-main">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
