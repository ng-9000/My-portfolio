interface CaseStudyOverviewProps {
  what: string
  who: string
  why: string
}

export default function CaseStudyOverview({ what, who, why }: CaseStudyOverviewProps) {
  return (
    <section className="py-20 px-6 border-b border-border">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold text-foreground mb-12">Overview</h2>
        
        <div className="space-y-12">
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">What</h3>
            <p className="text-lg text-foreground leading-relaxed">{what}</p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">Who</h3>
            <p className="text-lg text-foreground leading-relaxed">{who}</p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">Why</h3>
            <p className="text-lg text-foreground leading-relaxed">{why}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
