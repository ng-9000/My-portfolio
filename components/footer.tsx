import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-lg font-semibold">
            Nishin Goswami
          </div>

          <div className="flex items-center gap-8">
            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
              LinkedIn
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
              GitHub
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
              Email
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
              Resume
            </Link>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground text-sm">
          © 2024 Nishin Goswami. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
