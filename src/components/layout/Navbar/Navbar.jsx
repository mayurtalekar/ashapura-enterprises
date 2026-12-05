import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FaBars, FaTimes, FaChevronDown, FaSun, FaMoon } from 'react-icons/fa'
import useTheme from '../../../hooks/useTheme'
import logo from '../../../assets/images/logo.png'
import { isEnabled } from '../../../utils/links'
import siteConfig from '../../../data/siteConfig'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)
  const { pathname } = useLocation()
  const [theme, toggleTheme] = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close menus on route change
  useEffect(() => {
    setMenuOpen(false)
    setDropdownOpen(false)
  }, [pathname])

  // lock body scroll while mobile menu is open
  useEffect(() => {
    document.body.classList.toggle('no-scroll', menuOpen)
    return () => document.body.classList.remove('no-scroll')
  }, [menuOpen])

  // Escape closes menus; click outside closes dropdown
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false)
        setMenuOpen(false)
      }
    }
    const onClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [])

  // Hover opens the dropdown only on devices with a real pointer (desktop).
  const canHover = () => window.matchMedia('(hover: hover) and (min-width: 1200px)').matches
  const projectsActive = pathname.startsWith('/projects')

  return (
    <header className={`navbar ${scrolled || menuOpen ? 'navbar--solid' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" aria-label="Maa Ashapura Group – Home">
          <img src={logo} alt="Maa Ashapura Group logo" />
        </Link>

        <button
          className="navbar__toggle"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="primary-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <nav aria-label="Primary" id="primary-menu" className={`navbar__menu ${menuOpen ? 'is-open' : ''}`}>
          <ul>
            {siteConfig.navLinks.map((item) =>
              item.children && !item.children.some((c) => isEnabled(c.path)) ? (
                <li key={item.label}>
                  <span className="navbar__link is-disabled" aria-disabled="true">
                    {item.label} <FaChevronDown className="navbar__chevron" aria-hidden="true" />
                  </span>
                </li>
              ) : item.children ? (
                <li
                  key={item.label}
                  ref={dropdownRef}
                  className={`navbar__dropdown ${dropdownOpen ? 'is-open' : ''}`}
                  onMouseEnter={() => canHover() && setDropdownOpen(true)}
                  onMouseLeave={() => canHover() && setDropdownOpen(false)}
                >
                  <button
                    className={`navbar__link navbar__dropdown-toggle ${projectsActive ? 'active' : ''}`}
                    aria-expanded={dropdownOpen}
                    aria-haspopup="true"
                    onClick={() => setDropdownOpen((o) => !o)}
                  >
                    {item.label} <FaChevronDown className="navbar__chevron" aria-hidden="true" />
                  </button>
                  <ul className="navbar__submenu">
                    {item.children.map((child) => (
                      <li key={child.path}>
                        {isEnabled(child.path)
                          ? <NavLink to={child.path} className="navbar__sublink">{child.label}</NavLink>
                          : <span className="navbar__sublink is-disabled" aria-disabled="true">{child.label}</span>}
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.path}>
                  {isEnabled(item.path)
                    ? <NavLink to={item.path} end={item.path === '/'} className="navbar__link">{item.label}</NavLink>
                    : <span className="navbar__link is-disabled" aria-disabled="true">{item.label}</span>}
                </li>
              ),
            )}
            <li className="navbar__theme-item">
              <button className="navbar__theme" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} title={theme === 'dark' ? 'Light mode' : 'Dark mode'}>
                {theme === 'dark' ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
              </button>
            </li>
            <li className="navbar__cta-item">
              {isEnabled(siteConfig.contactLink.path)
                ? <NavLink to={siteConfig.contactLink.path} className="navbar__cta">{siteConfig.contactLink.label}</NavLink>
                : <span className="navbar__cta is-disabled" aria-disabled="true">{siteConfig.contactLink.label}</span>}
            </li>
          </ul>
        </nav>
      </div>
      {menuOpen && <div className="navbar__overlay" onClick={() => setMenuOpen(false)} aria-hidden="true" />}
    </header>
  )
}
