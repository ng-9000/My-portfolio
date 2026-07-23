import { Metadata } from 'next'
import Navbar from '@/components/navbar'
import ContactHeader from '@/components/contact-header'
import ContactAvailability from '@/components/contact-availability'
import ContactOptions from '@/components/contact-options'
import ContactForm from '@/components/contact-form'
import ContactFAQ from '@/components/contact-faq'
import ContactCTA from '@/components/contact-cta'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'Contact | Nishin Goswami',
  description: 'Get in touch with me. Available for full-time roles, freelance projects, contract work, and technical consulting.'
}

export default function ContactPage() {
  return (
    <main className="bg-background text-foreground">
      <Navbar />
      <ContactHeader />
      <ContactAvailability />
      <ContactOptions />
      <ContactForm />
      <ContactFAQ />
      <ContactCTA />
      <Footer />
    </main>
  )
}
