import { Link } from 'react-router-dom'
import { FaChevronRight } from 'react-icons/fa'
import Skyline from '../Skyline/Skyline'
import './PageBanner.css'

// breadcrumbs: [{ label, to? }] — Home is added automatically; the last item is the current page.
export default function PageBanner({ heading, subheading, breadcrumbs = [] }) {
  return (
    <section className="page-banner pattern-dark">
      <div className="page-banner__glow" aria-hidden="true" />
      <Skyline variant="mini" seed={11} />
      <div className="container page-banner__inner">
        <nav aria-label="Breadcrumb" className="page-banner__crumbs">
          <ol>
            <li><Link to="/">Home</Link></li>
            {breadcrumbs.map((c, i) => (
              <li key={c.label}>
                <FaChevronRight aria-hidden="true" />
                {c.to && i < breadcrumbs.length - 1 ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
              </li>
            ))}
          </ol>
        </nav>
        <h1>{heading}</h1>
        <span className="page-banner__bar" aria-hidden="true" />
        {subheading && <p>{subheading}</p>}
      </div>
    </section>
  )
}
