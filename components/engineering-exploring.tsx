export default function EngineeringExploring() {
  const topics = [
    {
      title: 'AI-assisted development',
      description: 'Exploring how AI can enhance developer productivity without replacing critical thinking'
    },
    {
      title: 'Modern React Architecture',
      description: 'Diving deep into Server Components, Suspense boundaries, and data fetching patterns'
    },
    {
      title: 'Performance Optimization',
      description: 'Advanced techniques for Core Web Vitals, streaming, and edge computing'
    },
    {
      title: 'Design Systems',
      description: 'Building comprehensive design systems that scale across teams and products'
    },
    {
      title: 'Motion Design',
      description: 'Meaningful animations that enhance UX without feeling frivolous or slow'
    },
    {
      title: 'Developer Experience',
      description: 'Creating tools and patterns that make engineering more enjoyable and productive'
    }
  ]

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-foreground mb-4">
          Currently Exploring
        </h2>
        
        <p className="text-lg text-muted-foreground mb-16 max-w-2xl">
          I believe in continuous learning. These topics drive my professional growth and keep me excited about engineering.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {topics.map((topic, index) => (
            <div
              key={index}
              className="p-8 border border-border rounded-lg hover:border-primary hover:bg-secondary transition-all animate-fade-in"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {topic.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {topic.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
