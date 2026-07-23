import Navbar from '@/components/navbar'
import ProjectsHeader from '@/components/projects-header'
import ProjectsFilter from '@/components/projects-filter'
import ProjectsGrid from '@/components/projects-grid'
import ProjectsCTA from '@/components/projects-cta'
import Footer from '@/components/footer'

export const metadata = {
  title: 'Projects | Nishin Goswami',
  description: 'Selected software products and enterprise applications built for startups and businesses.',
}

export default function ProjectsPage() {
  return (
    <main className="bg-background text-foreground">
      <Navbar />
      <div className="pt-20">
        <ProjectsHeader />
        <ProjectsFilter />
        <ProjectsGrid />
        <ProjectsCTA />
      </div>
      <Footer />
    </main>
  )
}
