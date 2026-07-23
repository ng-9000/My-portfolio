interface CaseStudyHeroProps {
  title: string
  category: string
  role: string
  duration: string
  teamSize: string
  status: string
}

export default function CaseStudyHero({ title, category, role, duration, teamSize, status }: CaseStudyHeroProps) {
  return (
    <section className="pt-20 pb-16 px-6 border-b border-border">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="inline-block mb-4">
            <span className="px-3 py-1 bg-muted border border-border text-foreground text-sm rounded">
              {category}
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight leading-tight text-foreground mb-6">
            {title}
          </h1>
        </div>

        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <p className="text-sm text-muted-foreground uppercase tracking-wide mb-2">Role</p>
            <p className="text-foreground font-medium">{role}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground uppercase tracking-wide mb-2">Duration</p>
            <p className="text-foreground font-medium">{duration}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground uppercase tracking-wide mb-2">Team Size</p>
            <p className="text-foreground font-medium">{teamSize}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground uppercase tracking-wide mb-2">Status</p>
            <p className="text-foreground font-medium">{status}</p>
          </div>
        </div>

        <div className="bg-muted border border-border rounded-lg aspect-video flex items-center justify-center">
          <div className="text-center">
            <div className="text-muted-foreground">Browser Mockup</div>
          </div>
        </div>
      </div>
    </section>
  )
}
