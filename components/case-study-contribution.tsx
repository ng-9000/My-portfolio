interface ContributionCard {
  title: string
  description: string
}

interface CaseStudyContributionProps {
  contributions: ContributionCard[]
}

export default function CaseStudyContribution({ contributions }: CaseStudyContributionProps) {
  return (
    <section className="py-20 px-6 border-b border-border">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-semibold text-foreground mb-12">My Contribution</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {contributions.map((contribution, index) => (
            <div key={index} className="border border-border rounded-lg p-6 hover:border-primary/50 transition-colors">
              <h3 className="text-lg font-semibold text-foreground mb-3">{contribution.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{contribution.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
