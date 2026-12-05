import { Navigate, useParams } from 'react-router-dom'
import PageBanner from '../../components/common/PageBanner/PageBanner'
import SectionHeading from '../../components/common/SectionHeading/SectionHeading'
import CTASection from '../../components/common/CTASection/CTASection'
import Button from '../../components/common/Button/Button'
import Reveal from '../../components/common/Reveal'
import ImageSlider from '../../components/common/ImageSlider/ImageSlider'
import usePageTitle from '../../hooks/usePageTitle'
import { projectPages, runningProjects, imageDisclaimer } from '../../data/projects'
import './Projects.css'

function Detail({ project }) {
  usePageTitle(project.name)
  const page = projectPages.running
  return (
    <>
      <PageBanner
        heading={project.name}
        subheading={project.text}
        breadcrumbs={[{ label: page.title, to: '/projects/running' }, { label: project.name }]}
      />

      <section className="section">
        <div className="container">
          <Reveal className="featured">
            <div className="featured__visual featured__visual--slider pattern-dark">
              <ImageSlider photos={project.gallery} title={project.name} />
              <span className="badge badge--running">{page.statusLabel}</span>
            </div>
            <div className="featured__body">
              <h2>Project Details</h2>
              <table className="featured__table">
                <tbody>
                  {project.details.map(([k, v]) => (
                    <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
                  ))}
                </tbody>
              </table>
              {project.description.map((p) => <p key={p}>{p}</p>)}
              <div className="featured__action">
                <Button to={`/contact?interest=${page.interest}&location=${project.interestLocation}`}>{page.buttonLabel}</Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <Reveal><SectionHeading label="Gallery" heading="Views & Plans" subheading="Select an image to open it in full size." /></Reveal>
          <div className="gallery">
            {project.gallery.map(({ src, caption }) => (
              <Reveal as="figure" key={caption} className="gallery__item">
                <a href={src} target="_blank" rel="noopener noreferrer"><img src={src} alt={`${project.name} – ${caption}`} loading="lazy" /></a>
                <figcaption>{caption}</figcaption>
              </Reveal>
            ))}
          </div>
          <p className="proj-disclaimer">{imageDisclaimer}</p>
        </div>
      </section>

      <CTASection />
    </>
  )
}

export default function ProjectDetail() {
  const { id } = useParams()
  const project = runningProjects.find((p) => p.id === id && p.details)
  return project ? <Detail key={project.id} project={project} /> : <Navigate to="/projects/running" replace />
}
