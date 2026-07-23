'use client'

import { useState } from 'react'

const FILTER_OPTIONS = [
  'All',
  'Production',
  'Enterprise',
  'SaaS',
  'Marketplace',
  'Internal Tools',
  'Real-Time',
  'B2B',
  'Experimental',
]

export default function ProjectsFilter() {
  const [activeFilter, setActiveFilter] = useState('All')

  return (
    <section className="px-6 pb-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap gap-3">
          {FILTER_OPTIONS.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === filter
                  ? 'bg-foreground text-background'
                  : 'bg-secondary text-foreground hover:bg-muted border border-border'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
