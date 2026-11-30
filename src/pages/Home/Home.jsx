import HeroSection from '../../components/home/HeroSection/HeroSection'
import IntroSection from '../../components/home/IntroSection/IntroSection'
import ServicesPreview from '../../components/home/ServicesPreview/ServicesPreview'
import ProjectsPreview from '../../components/home/ProjectsPreview/ProjectsPreview'
import PresenceMap from '../../components/home/PresenceMap/PresenceMap'
import WhyChooseUs from '../../components/home/WhyChooseUs/WhyChooseUs'
import ProcessSection from '../../components/home/ProcessSection/ProcessSection'
import FaqSection from '../../components/home/FaqSection/FaqSection'
import Marquee from '../../components/common/Marquee/Marquee'
import CTASection from '../../components/common/CTASection/CTASection'
import usePageTitle from '../../hooks/usePageTitle'

export default function Home() {
  usePageTitle('')
  return (
    <>
      <HeroSection />
      <Marquee />
      <IntroSection />
      <ServicesPreview />
      <ProjectsPreview />
      <PresenceMap />
      <WhyChooseUs />
      <ProcessSection />
      <FaqSection />
      <CTASection />
    </>
  )
}
