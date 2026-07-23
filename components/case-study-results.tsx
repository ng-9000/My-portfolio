interface ResultMetric {
  label: string
  value: string
}

interface CaseStudyResultsProps {
  metrics: ResultMetric[]
}

export default function CaseStudyResults({ metrics }: CaseStudyResultsProps) {
  return (
    <section className="py-20 px-6 border-b border-border">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-semibold text-foreground mb-12">Results</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <div key={index} className="border border-border rounded-lg p-6">
              <p className="text-sm text-muted-foreground uppercase tracking-wide mb-3">{metric.label}</p>
              <p className="text-2xl font-semibold text-foreground">{metric.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
