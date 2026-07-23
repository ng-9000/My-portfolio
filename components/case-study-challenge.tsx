interface CaseStudyChallengeProps {
  problem: string
  goal: string
}

export default function CaseStudyChallenge({ problem, goal }: CaseStudyChallengeProps) {
  return (
    <section className="py-20 px-6 border-b border-border">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-semibold text-foreground mb-12">The Challenge</h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-muted border border-border rounded-lg p-8">
            <h3 className="text-lg font-semibold text-foreground mb-4">Business Problem</h3>
            <p className="text-foreground leading-relaxed">{problem}</p>
          </div>
          
          <div className="bg-muted border border-border rounded-lg p-8">
            <h3 className="text-lg font-semibold text-foreground mb-4">Business Goal</h3>
            <p className="text-foreground leading-relaxed">{goal}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
