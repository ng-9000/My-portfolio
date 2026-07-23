export default function EngineeringPrinciplesPractice() {
  const principles = [
    {
      title: 'Designing Reusable Frontend Systems',
      description: 'Component libraries aren\'t just about code reuse. They\'re about establishing patterns, documenting decisions, and enabling teams to ship faster. I build systems where components are predictable, composable, and solve real problems.',
      icon: '🧩'
    },
    {
      title: 'Building Scalable Dashboards',
      description: 'Dashboards handle complex data visualization and real-time updates. I focus on clean architecture, smart caching strategies, and performance optimization to deliver dashboards that stay fast even with millions of data points.',
      icon: '📊'
    },
    {
      title: 'Optimizing Application Performance',
      description: 'Performance is a feature. Through strategic code splitting, lazy loading, and efficient rendering, I build applications that feel instant. Speed directly impacts user experience and business metrics.',
      icon: '⚡'
    }
  ]

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-foreground mb-16">
          Principles in Practice
        </h2>

        <div className="space-y-24">
          {principles.map((principle, index) => (
            <div
              key={index}
              className={`flex gap-12 items-start animate-fade-in ${
                index % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex-1">
                <h3 className="text-4xl font-bold text-foreground mb-6">
                  {principle.title}
                </h3>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {principle.description}
                </p>
              </div>

              <div className="flex-1 flex items-center justify-center">
                <div className="w-64 h-64 bg-secondary rounded-lg flex items-center justify-center text-7xl">
                  {principle.icon}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
