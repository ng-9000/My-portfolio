export default function ContactAvailability() {
  const availability = [
    'Full-time Frontend Roles',
    'Freelance Projects',
    'Contract Work',
    'Technical Consulting'
  ]

  const info = [
    { label: 'Preferred Location', value: 'Pune (Open to Relocate)' },
    { label: 'Current Notice Period', value: '2 Months' },
    { label: 'Work Preference', value: 'Hybrid / On-site / Remote' }
  ]

  return (
    <section className="py-20 px-6 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-12">Currently Available For</h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <div className="space-y-4">
              {availability.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span className="text-primary font-semibold mt-1">✓</span>
                  <span className="text-lg text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {info.map((item, index) => (
              <div key={index} className="bg-background border border-border rounded-lg p-6 hover:border-primary transition-colors">
                <p className="text-sm text-muted-foreground font-medium mb-1">{item.label}</p>
                <p className="text-lg font-semibold text-foreground">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
