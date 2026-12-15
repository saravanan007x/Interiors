import HeroSection from '../components/sections/HeroSection'
import IntroSection from '../components/sections/IntroSection'
import StorySection from '../components/sections/StorySection'
import ProjectsSection from '../components/sections/ProjectsSection'
import HorizontalGallerySection from '../components/sections/HorizontalGallerySection'
import ProcessSection from '../components/sections/ProcessSection'
import CinematicQuoteSection from '../components/sections/CinematicQuoteSection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import ContactSection from '../components/sections/ContactSection'

export default function Home() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <StorySection />
      <ProjectsSection />
      <HorizontalGallerySection />
      <ProcessSection />
      <CinematicQuoteSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  )
}
