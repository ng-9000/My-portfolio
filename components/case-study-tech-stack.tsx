interface TechStackCategory {
  name: string
  technologies: string[]
}

interface CaseStudyTechStackProps {
  categories: TechStackCategory[]
}

export default function CaseStudyTechStack({ categories }: CaseStudyTechStackProps) {
  return (
    <section className="py-20 px-6 border-b border-border">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-semibold text-foreground mb-12">Tech Stack</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div key={index}>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.technologies.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-2 bg-muted border border-border text-foreground text-sm rounded hover:border-primary transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
