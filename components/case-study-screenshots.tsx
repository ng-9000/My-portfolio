interface Screenshot {
  label: string
  description?: string
}

interface CaseStudyScreenshotsProps {
  screenshots: Screenshot[]
}

export default function CaseStudyScreenshots({ screenshots }: CaseStudyScreenshotsProps) {
  return (
    <section className="py-20 px-6 border-b border-border">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-semibold text-foreground mb-12">Screenshots</h2>
        
        <div className="space-y-6">
          {screenshots.map((screenshot, index) => (
            <div key={index}>
              <div className="mb-3">
                <h3 className="text-lg font-semibold text-foreground">{screenshot.label}</h3>
                {screenshot.description && (
                  <p className="text-muted-foreground text-sm mt-1">{screenshot.description}</p>
                )}
              </div>
              <div className="bg-muted border border-border rounded-lg aspect-video flex items-center justify-center">
                <div className="text-center text-muted-foreground">Screenshot - {screenshot.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
