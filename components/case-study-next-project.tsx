interface ProjectLink {
  title: string
  category: string
  href: string
}

interface CaseStudyNextProjectProps {
  previousProject?: ProjectLink
  nextProject?: ProjectLink
}

export default function CaseStudyNextProject({ previousProject, nextProject }: CaseStudyNextProjectProps) {
  return (
    <section className="py-20 px-6 border-b border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {previousProject && (
            <a
              href={previousProject.href}
              className="group border border-border rounded-lg p-8 hover:border-primary transition-colors"
            >
              <p className="text-sm text-muted-foreground uppercase tracking-wide mb-2">← Previous Project</p>
              <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors mb-2">
                {previousProject.title}
              </h3>
              <p className="text-muted-foreground">{previousProject.category}</p>
            </a>
          )}
          
          {nextProject && (
            <a
              href={nextProject.href}
              className="group border border-border rounded-lg p-8 hover:border-primary transition-colors"
            >
              <p className="text-sm text-muted-foreground uppercase tracking-wide mb-2">Next Project →</p>
              <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors mb-2">
                {nextProject.title}
              </h3>
              <p className="text-muted-foreground">{nextProject.category}</p>
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
