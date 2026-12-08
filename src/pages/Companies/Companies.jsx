import PageBanner from '../../components/common/PageBanner/PageBanner'
import SectionHeading from '../../components/common/SectionHeading/SectionHeading'
import CompanyCard from '../../components/common/CompanyCard/CompanyCard'
import PersonCard from '../../components/common/PersonCard/PersonCard'
import ServiceCard from '../../components/common/ServiceCard/ServiceCard'
import CTASection from '../../components/common/CTASection/CTASection'
import Reveal from '../../components/common/Reveal'
import usePageTitle from '../../hooks/usePageTitle'
import { companiesPage, companies, marketingPartner } from '../../data/companies'
import { activities } from '../../data/group'
import siteConfig from '../../data/siteConfig'

export default function Companies() {
  usePageTitle('Sister Concern Companies')
  return (
    <>
      <PageBanner {...companiesPage.banner} breadcrumbs={[{ label: 'Sister Concerns' }]} />
      <section className="section">
        <div className="container">
          <Reveal className="prose">
            {companiesPage.intro.map((p) => <p key={p}>{p}</p>)}
            <p><strong>{siteConfig.registrations}</strong></p>
          </Reveal>
          <div className="grid grid-3">
            {companies.map((c, i) => <Reveal key={c.name} delay={(i % 3) * 100}><CompanyCard {...c} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <Reveal><SectionHeading heading="Business Activities" /></Reveal>
          <div className="grid grid-3">
            {activities.map((a, i) => (
              <Reveal key={a.title} delay={(i % 3) * 100}><ServiceCard icon={a.icon} title={a.title} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal><SectionHeading label={marketingPartner.label} heading={marketingPartner.heading} subheading={marketingPartner.subheading} /></Reveal>
          <div className="grid grid-2">
            {marketingPartner.people.map((name) => <Reveal key={name}><PersonCard name={name} post={marketingPartner.heading} /></Reveal>)}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
