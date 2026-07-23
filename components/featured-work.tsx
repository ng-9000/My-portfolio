export default function FeaturedWork() {
  const projects = [
    {
      title: 'Startizta',
      description: 'Creative Community & Social Media Platform',
      technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      imagePosition: 'left' as const,
    },
    {
      title: 'Moon Dialer',
      description: 'VoIP Calling Application for macOS',
      technologies: ['React.js', 'Twilio', 'Node.js'],
      imagePosition: 'right' as const,
    },
    {
      title: 'Analytics Dashboard',
      description: 'Real-time Data Visualization Suite',
      technologies: ['React', 'TypeScript', 'D3.js', 'API Integration'],
      imagePosition: 'left' as const,
    },
  ]

  return (
    <section id="work" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Featured Work</h2>
          <p className="text-muted-foreground">
            A selection of projects that showcase my approach to building scalable, performant applications.
          </p>
        </div>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`grid md:grid-cols-2 gap-12 items-center animate-fade-in`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className={`order-1 ${project.imagePosition === 'right' ? 'md:order-2' : ''}`}>
                <div className="bg-muted border border-border rounded-lg aspect-video flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl font-bold text-muted-foreground opacity-20 mb-4">
                      {index + 1}
                    </div>
                  </div>
                </div>
              </div>

              <div className={`order-2 ${project.imagePosition === 'right' ? 'md:order-1' : ''}`}>
                <h3 className="text-3xl font-semibold text-foreground mb-2">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-muted border border-border text-foreground text-sm rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button className="text-primary font-medium hover:opacity-70 transition-opacity">
                  Read Case Study →
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-20">
          <button className="px-8 py-3 border border-border text-foreground font-medium rounded hover:bg-muted transition-all">
            View All Work
          </button>
        </div>
      </div>
    </section>
  )
}
