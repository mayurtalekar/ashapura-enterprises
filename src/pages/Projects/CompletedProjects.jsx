import PageBanner from '../../components/common/PageBanner/PageBanner'
import CTASection from '../../components/common/CTASection/CTASection'
import Reveal from '../../components/common/Reveal'
import ImageSlider from '../../components/common/ImageSlider/ImageSlider'
import usePageTitle from '../../hooks/usePageTitle'
import { completedProjects, projectPages, imageDisclaimer } from '../../data/projects'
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
              <div className="featured__visual featured__visual--slider pattern-dark">
                <ImageSlider photos={project.gallery} title={project.name} />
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
          <p className="proj-disclaimer">{imageDisclaimer}</p>
        </div>
      </section>

      <CTASection />
    </>
  )
}
