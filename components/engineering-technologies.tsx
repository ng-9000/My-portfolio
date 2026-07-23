export default function EngineeringTechnologies() {
  const technologies = [
    'React',
    'Next.js',
    'TypeScript',
    'Tailwind',
    'React Query',
    'Redux',
    'Zustand',
    'Stripe',
    'Twilio',
    'Google Maps',
    'Socket.io',
    'Prisma',
    'Firebase',
    'Clerk',
    'Three.js'
  ]

  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl font-bold text-foreground mb-4">
          Favorite Technologies
        </h2>
        
        <p className="text-lg text-muted-foreground mb-16">
          Tools and frameworks I reach for when building production software
        </p>

        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-medium border border-border hover:border-primary transition-colors animate-fade-in"
              style={{ animationDelay: `${index * 30}ms` }}
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
