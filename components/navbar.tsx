'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-background border-b border-border' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Nishin
        </Link>
        
        <div className="hidden md:flex items-center gap-12">
          <Link href="/projects" className="text-foreground hover:text-primary transition-colors text-sm">
            Work
          </Link>
          <Link href="/engineering" className="text-foreground hover:text-primary transition-colors text-sm">
            Engineering
          </Link>
          <Link href="/contact" className="text-foreground hover:text-primary transition-colors text-sm">
            Contact
          </Link>
        </div>

        <button className="px-4 py-2 bg-foreground text-background text-sm font-medium rounded hover:bg-opacity-90 transition-all">
          Resume
        </button>
      </div>
    </nav>
  )
}
