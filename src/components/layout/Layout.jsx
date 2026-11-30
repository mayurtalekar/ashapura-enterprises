import { Outlet, useLocation } from 'react-router-dom'
import { FaWhatsapp } from 'react-icons/fa'
import Navbar from './Navbar/Navbar'
import Footer from './Footer/Footer'
import ScrollProgress from '../common/ScrollProgress'
import ScrollToTop from '../common/ScrollToTop'
import siteConfig from '../../data/siteConfig'

export default function Layout() {
  const { pathname } = useLocation()
  return (
    <>
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />
      <main id="main">
        <div key={pathname} className="page-enter"><Outlet /></div>
      </main>
      <Footer />
      <a
        className="whatsapp-float"
        href={`https://wa.me/${siteConfig.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <FaWhatsapp aria-hidden="true" />
      </a>
    </>
  )
}
