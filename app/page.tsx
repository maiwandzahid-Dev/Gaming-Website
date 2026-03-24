import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/sections/hero-section'
import { GamesSection } from '@/components/sections/games-section'
import { FeaturesSection } from '@/components/sections/features-section'
import { CommunitySection } from '@/components/sections/community-section'
import { TestimonialsSection } from '@/components/sections/testimonials-section'
import { NewsSection } from '@/components/sections/news-section'
import { Footer } from '@/components/footer'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <GamesSection />
      <FeaturesSection />
      <CommunitySection />
      <TestimonialsSection />
      <NewsSection />
      <Footer />
    </main>
  )
}
