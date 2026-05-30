import HeroSection from '@/components/HeroSection'
import SpecsBar from '@/components/SpecsBar'
import AboutSection from '@/components/AboutSection'
import BrandPhilosophy from '@/components/BrandPhilosophy'
import OurCommitment from '@/components/OurCommitment'
import ProductLineup from '@/components/ProductLineup'
import StatsBar from '@/components/StatsBar'
import VideoSection from '@/components/VideoSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <main>
        <HeroSection />
        <SpecsBar />
        <AboutSection />
        <BrandPhilosophy />
        <OurCommitment />
        <ProductLineup />
        <StatsBar />
        <VideoSection />
      </main>
      <Footer />
    </>
  )
}
