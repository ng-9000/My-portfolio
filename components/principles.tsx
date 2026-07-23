export default function Principles() {
  const principles = [
    {
      icon: '⚡',
      title: 'Performance First',
      description: 'Optimizing for speed and efficiency is fundamental to everything I build.',
    },
    {
      icon: '🧩',
      title: 'Reusable Components',
      description: 'Modular architecture that scales gracefully with your application.',
    },
    {
      icon: '🏗️',
      title: 'Scalable Architecture',
      description: 'Building systems that grow with your business needs.',
    },
    {
      icon: '👥',
      title: 'User-Centered Design',
      description: 'Every decision is driven by the user experience.',
    },
  ]

  return (
    <section id="engineering" className="py-24 px-6 bg-muted">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Engineering Principles</h2>
          <p className="text-muted-foreground">
            My approach to building software is guided by these core principles.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {principles.map((principle, index) => (
            <div
              key={index}
              className="bg-background border border-border rounded-lg p-8 hover:border-primary transition-colors animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-4xl mb-4">{principle.icon}</div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {principle.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
