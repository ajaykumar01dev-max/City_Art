import AboutHero from '../components/aboutPageComponents/AboutHero'
import WhoWeAre from '../components/aboutPageComponents/WhoWeAre'
import MissionVision from '../components/aboutPageComponents/MissionVision'
import AboutCTA from '../components/aboutPageComponents/AboutCTA'
import AboutStats from '../components/aboutPageComponents/AboutStats'
import DesignProcess from '../components/aboutPageComponents/DesignProcess'
import WhyChooseUs from '../components/aboutPageComponents/WhyChooseUs'

export default function page() {
  return (
    <>
      <AboutHero />
      <WhoWeAre />
      <MissionVision />
      <AboutStats />
      <DesignProcess />
      <WhyChooseUs />
      <AboutCTA />
    </>
  )
}
