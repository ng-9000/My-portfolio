interface ArchitectureLayer {
  name: string
  components: string[]
}

interface CaseStudyArchitectureProps {
  layers: ArchitectureLayer[]
  description?: string
}

export default function CaseStudyArchitecture({ layers, description }: CaseStudyArchitectureProps) {
  return (
    <section className="py-20 px-6 border-b border-border">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-semibold text-foreground mb-4">Architecture</h2>
        {description && (
          <p className="text-muted-foreground mb-12">{description}</p>
        )}
        
        <div className="space-y-6">
          {layers.map((layer, index) => (
            <div key={index} className="border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">{layer.name}</h3>
              <div className="flex flex-wrap gap-3">
                {layer.components.map((component, i) => (
                  <div
                    key={i}
                    className="px-4 py-2 bg-muted border border-border rounded text-foreground text-sm"
                  >
                    {component}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
