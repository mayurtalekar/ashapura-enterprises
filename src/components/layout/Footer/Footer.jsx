import { Link } from 'react-router-dom'
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa'
import SmartLink from '../../common/SmartLink'
import logo from '../../../assets/images/logo.png'
import siteConfig from '../../../data/siteConfig'
import './Footer.css'

const socialIcons = { facebook: FaFacebookF, instagram: FaInstagram, linkedin: FaLinkedinIn, youtube: FaYoutube }

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__col">
          <Link to="/" className="footer__brand">
            <img src={logo} alt="Ashapura Enterprises logo" />
            <span><strong>{siteConfig.shortName}</strong><small>ENTERPRISES</small></span>
          </Link>
          <p>{siteConfig.description}</p>
        </div>

        <div className="footer__col">
          <h3>Quick Links</h3>
          <ul>{siteConfig.quickLinks.map((l) => <li key={l.path}><SmartLink to={l.path}>{l.label}</SmartLink></li>)}</ul>
        </div>

        <div className="footer__col">
          <h3>Projects</h3>
          <ul>{siteConfig.projectLinks.map((l) => <li key={l.path}><SmartLink to={l.path}>{l.label}</SmartLink></li>)}</ul>
        </div>

        <div className="footer__col">
          <h3>Contact Us</h3>
          <ul className="footer__contact">
            <li><FaPhoneAlt aria-hidden="true" /><a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}>{siteConfig.phone}</a></li>
            <li><FaEnvelope aria-hidden="true" /><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
            <li><FaMapMarkerAlt aria-hidden="true" /><span>{siteConfig.address}</span></li>
          </ul>
          <div className="footer__social">
            {siteConfig.social.map((s) => {
              const Icon = socialIcons[s.icon]
              return <a key={s.label} href={s.url} aria-label={s.label} target="_blank" rel="noopener noreferrer"><Icon aria-hidden="true" /></a>
            })}
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© {year} Ashapura Enterprises. All Rights Reserved.</span>
          <span>MSME Registered</span>
        </div>
      </div>
    </footer>
  )
}
