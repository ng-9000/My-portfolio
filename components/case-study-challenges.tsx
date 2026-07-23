interface Challenge {
  problem: string
  decision: string
  reasoning: string
  outcome: string
}

interface CaseStudyChallengesProps {
  challenges: Challenge[]
}

export default function CaseStudyChallenges({ challenges }: CaseStudyChallengesProps) {
  return (
    <section className="py-20 px-6 border-b border-border">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-semibold text-foreground mb-12">Engineering Challenges</h2>
        
        <div className="space-y-8">
          {challenges.map((challenge, index) => (
            <div key={index} className="border border-border rounded-lg p-8">
              <div className="flex gap-2 mb-6">
                <span className="text-2xl font-bold text-primary">{String(index + 1).padStart(2, '0')}</span>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                    The Problem
                  </h4>
                  <p className="text-foreground leading-relaxed mb-6">{challenge.problem}</p>
                  
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                    The Decision
                  </h4>
                  <p className="text-foreground leading-relaxed">{challenge.decision}</p>
                </div>
                
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                    Why This Approach
                  </h4>
                  <p className="text-foreground leading-relaxed mb-6">{challenge.reasoning}</p>
                  
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                    The Outcome
                  </h4>
                  <p className="text-foreground leading-relaxed">{challenge.outcome}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
