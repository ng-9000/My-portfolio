'use client'

import Link from 'next/link'

export interface Project {
  id: number
  slug: string
  title: string
  subtitle?: string
  category: string
  description: string
  technologies: string[]
  role?: string
  span: string
}

const PROJECTS: Project[] = [
  {
    id: 1,
    slug: 'payroll-management-system',
    title: 'Payroll Management System',
    subtitle: 'Employee Tracking & Payroll Automation Platform',
    category: 'Enterprise',
    description: 'A comprehensive web app that allows organizations to manage employees, job sites, shifts, and payrolls. Included features like user creation, job assignments, clock-in/out tracking, and real-time updates using WebSockets.',
    technologies: ['React.js', 'Redux', 'Bootstrap', 'Socket.io'],
    role: 'Frontend Developer – implemented UI components, API integrations, clock-in/out logic, and dynamic filters for employee and payroll data.',
    span: 'md:col-span-2',
  },
  {
    id: 2,
    slug: 'moon-dialer',
    title: 'Moon Dialer',
    subtitle: 'VoIP Calling App for macOS',
    category: 'Real-Time',
    description: 'A robust voice calling application built specifically for macOS using Twilio’s VoIP APIs. Enabled real-time audio communication with seamless integration into system-level calling features.',
    technologies: ['React.js', 'Twilio', 'Node.js'],
    role: 'Frontend Developer – built core UI components and integrated Twilio voice SDK.',
    span: 'md:col-span-1',
  },
  {
    id: 3,
    slug: 'post-call-survey',
    title: 'Post Call Survey',
    subtitle: 'VoIP Call Feedback App',
    category: 'Real-Time',
    description: 'A React-based feedback collection app that prompts users for a quick survey after a business call. Integrated with Twilio to trigger surveys based on call lifecycle events.',
    technologies: ['React.js', 'Twilio', 'Node.js'],
    role: 'Frontend Developer – implemented survey flow, Twilio hooks, and custom UI.',
    span: 'md:col-span-1',
  },
  {
    id: 4,
    slug: 'car-rental',
    title: 'Car Rental',
    subtitle: 'Real-Time Vehicle Tracking Platform',
    category: 'Real-Time',
    description: 'A scalable car rental application that includes live vehicle tracking using Google Maps APIs. Enabled users to book, track, and manage rentals in real-time with a smooth UI experience.',
    technologies: ['React.js', 'Google Maps API', 'Firebase'],
    role: 'Frontend Developer – developed map integration, booking flows, and responsive interface.',
    span: 'md:col-span-2',
  },
  {
    id: 5,
    slug: 'zen-live',
    title: 'Zen Live',
    subtitle: 'Live Streaming Platform with Donations',
    category: 'Production',
    description: 'An end-to-end live streaming platform enabling creators to stream via RTMP, accept Stripe donations, and manage users with Clerk. Features include a responsive design, authentication, and seamless real-time video delivery using LiveKit.',
    technologies: ['Next.js', 'LiveKit', 'Tailwind CSS', 'Stripe', 'Clerk', 'Prisma', 'Zustand'],
    role: 'Fullstack Developer – built the streaming infrastructure, donation flow, and user auth.',
    span: 'md:col-span-2',
  },
  {
    id: 6,
    slug: 'startizta',
    title: 'Startizta',
    subtitle: 'Creative Community & Social Media Platform',
    category: 'Social Media',
    description: "The world’s creative community reimagined — a social media platform bringing artists, businesses, and audiences together.",
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    role: 'Lead Frontend Engineer',
    span: 'md:col-span-1',
  },
  {
    id: 7,
    slug: 'kaival-acrylics',
    title: 'Kaival Acrylics',
    subtitle: 'Commercial Service Platform',
    category: 'SaaS',
    description: 'Commercial cleaning service platform enabling businesses to manage operations at scale.',
    technologies: ['React', 'TypeScript', 'Firebase', 'Stripe', 'Tailwind'],
    role: 'Frontend Developer',
    span: 'md:col-span-1',
  },
  {
    id: 8,
    slug: 'c3-commercial',
    title: 'C3 Commercial Cleaning',
    subtitle: 'Two-sided Marketplace',
    category: 'Marketplace',
    description: 'Two-sided marketplace connecting commercial cleaning services with enterprise clients.',
    technologies: ['Next.js', 'Prisma', 'PostgreSQL', 'React Query', 'Stripe'],
    role: 'Fullstack Developer',
    span: 'md:col-span-2',
  },
  {
    id: 9,
    slug: 'analytics-dashboard',
    title: 'Analytics Dashboard',
    subtitle: 'Real-time Data Visualization Suite',
    category: 'Production',
    description: 'Real-time data visualization platform processing millions of events daily for businesses.',
    technologies: ['React', 'TypeScript', 'D3.js', 'PostgreSQL', 'GraphQL'],
    role: 'Frontend Developer',
    span: 'md:col-span-1',
  },
  {
    id: 10,
    slug: 'internal-operations',
    title: 'Internal Operations Tool',
    subtitle: 'Enterprise ERP System',
    category: 'Internal Tools',
    description: 'Enterprise resource planning system built for internal team coordination and workflow.',
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'Real-time Sync', 'Authentication'],
    role: 'Fullstack Developer',
    span: 'md:col-span-2',
  },
]

export default function ProjectsGrid() {
  return (
    <section className="px-6 pb-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <Link
              key={project.id}
              href={`/case-studies/${project.slug}`}
              className={`${project.span} group cursor-pointer animate-fade-in block`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="h-full flex flex-col bg-card border border-border rounded-lg overflow-hidden hover:border-primary transition-all hover:shadow-lg">
                {/* Image Container */}
                <div className="relative overflow-hidden bg-muted h-64 md:h-72 flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-secondary to-muted opacity-50" />
                  <div className="relative z-10 text-center px-6">
                    <div className="text-6xl md:text-7xl font-bold text-muted-foreground opacity-10 mb-2">
                      {String(project.id).padStart(2, '0')}
                    </div>
                    <p className="text-foreground text-base md:text-lg font-semibold">{project.title}</p>
                    {project.subtitle && (
                      <p className="text-muted-foreground text-xs md:text-sm mt-1">{project.subtitle}</p>
                    )}
                  </div>
                  <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-300 opacity-0 group-hover:opacity-5 bg-primary" />
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col p-6 md:p-8">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                        {project.category}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-semibold text-foreground mt-3 mb-1">
                        {project.title}
                      </h3>
                      {project.subtitle && (
                        <p className="text-xs font-medium text-muted-foreground">
                          {project.subtitle}
                        </p>
                      )}
                    </div>
                    <span className="text-primary font-bold text-xl group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </div>

                  <p className="text-sm md:text-base text-muted-foreground mb-4 flex-1 leading-relaxed">
                    {project.description}
                  </p>

                  {project.role && (
                    <div className="mb-4 text-xs text-muted-foreground bg-muted/60 p-3 rounded-md border border-border/60">
                      <span className="font-semibold text-foreground">Role: </span>
                      {project.role}
                    </div>
                  )}

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-secondary text-foreground text-xs font-medium rounded border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <span className="text-primary font-medium text-sm group-hover:opacity-70 transition-opacity self-start mt-auto">
                    Read Case Study →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

