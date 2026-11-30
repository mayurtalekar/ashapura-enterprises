import PageBanner from '../../components/common/PageBanner/PageBanner'
import ProjectCard from '../../components/common/ProjectCard/ProjectCard'
import CTASection from '../../components/common/CTASection/CTASection'
import Tilt from '../../components/common/Tilt'
import Reveal from '../../components/common/Reveal'
import usePageTitle from '../../hooks/usePageTitle'
import { projectPages, sum } from '../../data/projects'
import './Projects.css'

// Shared layout for the Running and Upcoming project pages.
export default function ProjectListPage({ type }) {
  const page = projectPages[type]
  usePageTitle(page.title)
  const total = sum(page.items)

  return (
    <>
      <PageBanner {...page.banner} breadcrumbs={[{ label: 'Projects' }, { label: page.title }]} />

      <section className="section">
        <div className="container">
          <Reveal className="proj-intro">
            {page.intro.map((p) => <p key={p}>{p}</p>)}
          </Reveal>

          <div className={`grid ${page.items.length === 4 ? 'proj-grid--four' : 'grid-3'}`}>
            {page.items.map((item, i) => (
              <Reveal key={item.id} delay={(i % 3) * 100}>
                <Tilt><ProjectCard
                  location={item.location}
                  count={item.count}
                  text={item.text}
                  image={item.image}
                  status={type}
                  statusLabel={page.statusLabel}
                  buttonLabel={page.buttonLabel}
                  to={`/contact?interest=${page.interest}&location=${encodeURIComponent(item.interestLocation)}`}
                /></Tilt>
              </Reveal>
            ))}
          </div>

          <Reveal className="summary-box">
            <h3>Portfolio Summary</h3>
            <ul>
              {page.items.map((item) => (
                <li key={item.id}><span>{item.location}</span><strong>{item.count} {item.count === 1 ? 'Project' : 'Projects'}</strong></li>
              ))}
              <li className="summary-box__total"><span>Total</span><strong>{total}</strong></li>
            </ul>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  )
}
