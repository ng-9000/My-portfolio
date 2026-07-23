export default function EngineeringJourney() {
  const milestones = [
    {
      year: '2022',
      milestone: 'Joined Moon Technolabs',
      description: 'Started my professional journey as a frontend engineer'
    },
    {
      year: '',
      milestone: 'Built enterprise business applications',
      description: 'Created scalable systems handling thousands of transactions daily'
    },
    {
      year: '',
      milestone: 'Worked on real-time communication systems',
      description: 'Developed WebRTC-based platforms with live collaboration features'
    },
    {
      year: '',
      milestone: 'Developed SaaS platforms',
      description: 'Built multi-tenant applications with complex permission systems'
    },
    {
      year: '',
      milestone: 'Built production B2B applications',
      description: 'Created enterprise tools handling critical business workflows'
    },
    {
      year: 'Today',
      milestone: 'Focused on product engineering',
      description: 'Building scalable, performant frontend systems that users love'
    }
  ]

  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl font-bold text-foreground mb-16">
          Career Journey
        </h2>

        <div className="space-y-12">
          {milestones.map((item, index) => (
            <div
              key={index}
              className="flex gap-8 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex-shrink-0 w-32">
                {item.year && (
                  <div className="text-2xl font-bold text-primary">
                    {item.year}
                  </div>
                )}
              </div>

              <div className="flex-grow pb-12 border-l-2 border-border pl-8">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {item.milestone}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
