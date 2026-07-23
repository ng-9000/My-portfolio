export default function EngineeringExpertise() {
  const expertise = [
    {
      category: 'Frontend Engineering',
      skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'React Native']
    },
    {
      category: 'Application Architecture',
      skills: ['Reusable Components', 'State Management', 'Performance Optimization', 'Routing', 'Authentication']
    },
    {
      category: 'Integrations',
      skills: ['Stripe', 'Twilio', 'Google Maps', 'REST APIs', 'Socket.io', 'Real-Time Systems']
    },
    {
      category: 'Developer Experience',
      skills: ['Git', 'Code Reviews', 'Clean Architecture', 'Scalable Folder Structures', 'Responsive Design']
    }
  ]

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-foreground mb-16">
          Technical Expertise
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {expertise.map((exp, index) => (
            <div
              key={index}
              className="p-8 border border-border rounded-lg animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h3 className="text-xl font-semibold text-foreground mb-6">
                {exp.category}
              </h3>
              
              <div className="flex flex-wrap gap-3">
                {exp.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-secondary text-secondary-foreground rounded text-sm font-medium"
                  >
                    {skill}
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
