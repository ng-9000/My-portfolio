'use client'

import Link from 'next/link'

export default function ContactOptions() {
  const options = [
    {
      id: 'email',
      title: 'Email',
      description: 'Drop me a line directly',
      icon: '✉️',
      href: 'mailto:nishin@example.com'
    },
    {
      id: 'phone',
      title: 'Phone',
      description: 'Let\'s have a quick chat',
      icon: '☎️',
      href: 'tel:+919876543210'
    },
    {
      id: 'linkedin',
      title: 'LinkedIn',
      description: 'Connect on LinkedIn',
      icon: '🔗',
      href: 'https://linkedin.com'
    },
    {
      id: 'github',
      title: 'GitHub',
      description: 'Check out my projects',
      icon: '💻',
      href: 'https://github.com'
    }
  ]

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-12">Other Ways to Connect</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {options.map((option) => (
            <Link
              key={option.id}
              href={option.href}
              target={option.id !== 'email' && option.id !== 'phone' ? '_blank' : undefined}
              rel={option.id !== 'email' && option.id !== 'phone' ? 'noopener noreferrer' : undefined}
              className="group bg-card border border-border rounded-lg p-8 hover:border-primary hover:shadow-lg transition-all cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <span className="text-4xl">{option.icon}</span>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-1 group-hover:text-primary transition-colors">
                    {option.title}
                  </h3>
                  <p className="text-muted-foreground">{option.description}</p>
                </div>
                <span className="text-2xl text-primary opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
