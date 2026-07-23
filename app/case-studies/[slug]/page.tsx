import { caseStudies } from '@/lib/case-study-data'
import Navbar from '@/components/navbar'
import CaseStudyHero from '@/components/case-study-hero'
import CaseStudyOverview from '@/components/case-study-overview'
import CaseStudyChallenge from '@/components/case-study-challenge'
import CaseStudyContribution from '@/components/case-study-contribution'
import CaseStudyTechStack from '@/components/case-study-tech-stack'
import CaseStudyFeatures from '@/components/case-study-features'
import CaseStudyScreenshots from '@/components/case-study-screenshots'
import CaseStudyArchitecture from '@/components/case-study-architecture'
import CaseStudyChallenges from '@/components/case-study-challenges'
import CaseStudyResults from '@/components/case-study-results'
import CaseStudyLessons from '@/components/case-study-lessons'
import CaseStudyNextProject from '@/components/case-study-next-project'
import CaseStudyCTA from '@/components/case-study-cta'
import Footer from '@/components/footer'

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({
    slug,
  }))
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params
  const caseStudy = caseStudies[slug]

  if (!caseStudy) {
    return (
      <main className="bg-background text-foreground">
        <Navbar />
        <section className="py-24 px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-semibold mb-4">Case Study Not Found</h1>
            <p className="text-muted-foreground mb-8">The case study you&apos;re looking for doesn&apos;t exist.</p>
            <a href="/projects" className="text-primary font-medium hover:opacity-70">
              Back to Projects →
            </a>
          </div>
        </section>
        <Footer />
      </main>
    )
  }

  return (
    <main className="bg-background text-foreground">
      <Navbar />
      <CaseStudyHero
        title={caseStudy.title}
        category={caseStudy.category}
        role={caseStudy.role}
        duration={caseStudy.duration}
        teamSize={caseStudy.teamSize}
        status={caseStudy.status}
      />
      <CaseStudyOverview
        what={caseStudy.overview.what}
        who={caseStudy.overview.who}
        why={caseStudy.overview.why}
      />
      <CaseStudyChallenge
        problem={caseStudy.challenge.problem}
        goal={caseStudy.challenge.goal}
      />
      <CaseStudyContribution contributions={caseStudy.contributions} />
      <CaseStudyTechStack categories={caseStudy.techStack} />
      <CaseStudyFeatures features={caseStudy.features} />
      <CaseStudyScreenshots screenshots={caseStudy.screenshots} />
      <CaseStudyArchitecture
        layers={caseStudy.architecture.layers}
        description={caseStudy.architecture.description}
      />
      <CaseStudyChallenges challenges={caseStudy.challenges} />
      <CaseStudyResults metrics={caseStudy.results} />
      <CaseStudyLessons lessons={caseStudy.lessons} />
      <CaseStudyNextProject
        previousProject={caseStudy.navigation.previousProject}
        nextProject={caseStudy.navigation.nextProject}
      />
      <CaseStudyCTA />
      <Footer />
    </main>
  )
}
