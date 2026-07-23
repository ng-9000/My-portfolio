export default function Stats() {
  const stats = [
    {
      number: '4+',
      label: 'Years Experience',
    },
    {
      number: '50+',
      label: 'Enterprise Applications',
    },
    {
      number: '30+',
      label: 'Production Projects',
    },
    {
      number: '100%',
      label: 'Modern Frontend Engineering',
    },
  ]

  return (
    <section className="py-20 px-6 bg-muted">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-background border border-border rounded-lg p-6">
                <div className="text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <p className="text-muted-foreground text-sm">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
