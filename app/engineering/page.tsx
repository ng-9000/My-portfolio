import Navbar from '@/components/navbar'
import EngineeringHeader from '@/components/engineering-header'
import EngineeringPhilosophy from '@/components/engineering-philosophy'
import EngineeringProcess from '@/components/engineering-process'
import EngineeringExpertise from '@/components/engineering-expertise'
import EngineeringJourney from '@/components/engineering-journey'
import EngineeringPrinciplesPractice from '@/components/engineering-principles-practice'
import EngineeringTechnologies from '@/components/engineering-technologies'
import EngineeringExploring from '@/components/engineering-exploring'
import EngineeringCTA from '@/components/engineering-cta'
import Footer from '@/components/footer'

export const metadata = {
  title: 'Engineering Approach | Nishin Goswami',
  description: 'How I think and work as a frontend engineer. Building scalable systems, clean code, and user-focused design.',
}

export default function EngineeringPage() {
  return (
    <main className="bg-background text-foreground">
      <Navbar />
      <EngineeringHeader />
      <EngineeringPhilosophy />
      <EngineeringProcess />
      <EngineeringExpertise />
      <EngineeringJourney />
      <EngineeringPrinciplesPractice />
      <EngineeringTechnologies />
      <EngineeringExploring />
      <EngineeringCTA />
      <Footer />
    </main>
  )
}
