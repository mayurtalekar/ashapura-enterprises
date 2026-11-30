import { FaHardHat } from 'react-icons/fa'
import PageBanner from '../../components/common/PageBanner/PageBanner'
import CTASection from '../../components/common/CTASection/CTASection'
import Reveal from '../../components/common/Reveal'
import usePageTitle from '../../hooks/usePageTitle'
import { completedProjects, projectPages } from '../../data/projects'
import './Projects.css'

export default function CompletedProjects() {
  usePageTitle('Completed Projects')
  const page = projectPages.completed
  return (
    <>
      <PageBanner {...page.banner} breadcrumbs={[{ label: 'Projects' }, { label: page.title }]} />

      <section className="section">
        <div className="container">
          <Reveal className="proj-intro">
            {page.intro.map((p) => <p key={p}>{p}</p>)}
          </Reveal>

          {completedProjects.map((project) => (
            <Reveal as="article" key={project.id} className="featured">
              <div className="featured__visual pattern-dark">
                {project.image ? <img src={project.image} alt={project.name} /> : <FaHardHat aria-hidden="true" />}
                <span className="badge badge--completed">Completed</span>
              </div>
              <div className="featured__body">
                <h2>{project.name}</h2>
                <table className="featured__table">
                  <tbody>
                    {project.details.map(([k, v]) => (
                      <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
                    ))}
                  </tbody>
                </table>
                {project.description.map((p) => <p key={p}>{p}</p>)}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  )
}
