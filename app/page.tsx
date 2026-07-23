import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import Stats from '@/components/stats'
import FeaturedWork from '@/components/featured-work'
import Principles from '@/components/principles'
import CTA from '@/components/cta'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="bg-background text-foreground">
      <Navbar />
      <Hero />
      <Stats />
      <FeaturedWork />
      <Principles />
      <CTA />
      <Footer />
    </main>
  );
}
