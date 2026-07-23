export default function EngineeringPhilosophy() {
  const principles = [
    {
      icon: '⚡',
      title: 'Performance before complexity',
      description: 'Fast, responsive experiences are non-negotiable. Optimization is built in from the start, not added later.'
    },
    {
      icon: '🔄',
      title: 'Reusable components over duplicated code',
      description: 'Every component should solve a problem once. Duplication is debt. Reusability is scalability.'
    },
    {
      icon: '✨',
      title: 'Simple user experiences solve difficult problems',
      description: 'The best engineering is invisible. Complex systems should feel effortless to use.'
    },
    {
      icon: '🏗️',
      title: 'Scalable architecture enables faster development',
      description: 'Good structure compounds over time. The easier it is to add features, the faster we ship.'
    }
  ]

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-foreground mb-16">
          Engineering Philosophy
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {principles.map((principle, index) => (
            <div
              key={index}
              className="p-8 border border-border rounded-lg hover:border-primary transition-colors animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-4xl mb-4">{principle.icon}</div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {principle.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
