export default function EngineeringProcess() {
  const stages = [
    {
      number: '01',
      title: 'Understanding the Problem',
      description: 'Deep dive into requirements, user needs, and constraints. No code, just clarity.'
    },
    {
      number: '02',
      title: 'Planning',
      description: 'Map out data flow, component hierarchy, and technical approach before building.'
    },
    {
      number: '03',
      title: 'UI Architecture',
      description: 'Design component structure and establish patterns for consistency and reusability.'
    },
    {
      number: '04',
      title: 'Component Development',
      description: 'Build isolated, testable components following established patterns and conventions.'
    },
    {
      number: '05',
      title: 'API Integration',
      description: 'Connect frontend to backend with proper error handling and data management.'
    },
    {
      number: '06',
      title: 'Performance Optimization',
      description: 'Identify bottlenecks and optimize rendering, bundle size, and runtime performance.'
    },
    {
      number: '07',
      title: 'Testing',
      description: 'Unit tests, integration tests, and manual QA to ensure reliability and correctness.'
    },
    {
      number: '08',
      title: 'Deployment',
      description: 'Deploy with confidence using automated testing and monitoring in production.'
    }
  ]

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-foreground mb-16">
          Development Process
        </h2>

        <div className="space-y-8">
          {stages.map((stage, index) => (
            <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
              <div className="flex gap-8">
                <div className="flex-shrink-0 w-24">
                  <div className="text-3xl font-bold text-primary">{stage.number}</div>
                </div>
                
                <div className="flex-grow pb-8 border-b border-border">
                  <h3 className="text-2xl font-semibold text-foreground mb-3">
                    {stage.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed max-w-2xl">
                    {stage.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
