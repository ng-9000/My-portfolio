'use client'

import { useState } from 'react'

export default function ContactFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: 'Are you open to relocation?',
      answer: 'I\'m currently based in Pune but open to relocating for the right opportunity. I\'m also comfortable working fully remote or in a hybrid setup.'
    },
    {
      question: 'What technologies do you specialize in?',
      answer: 'I specialize in modern frontend development with React, Next.js, and TypeScript. I also have strong experience with backend technologies, full-stack development, and performance optimization.'
    },
    {
      question: 'Are you available for freelance work?',
      answer: 'Yes, I\'m available for freelance projects. I work on contract basis and can take on projects alongside my current commitments. Let\'s discuss your needs.'
    },
    {
      question: 'Do you work remotely?',
      answer: 'Absolutely! I\'ve successfully worked remotely for several years and have a strong setup for it. I\'m also flexible with on-site or hybrid arrangements.'
    },
    {
      question: 'What is your notice period?',
      answer: 'My current notice period is 2 months. I\'m committed to ensuring a smooth transition and handing over projects properly.'
    }
  ]

  return (
    <section className="py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-12">Frequently Asked Questions</h2>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-border rounded-lg overflow-hidden hover:border-primary transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 bg-card hover:bg-secondary transition-colors flex items-center justify-between"
              >
                <span className="text-lg font-semibold text-foreground text-left">{faq.question}</span>
                <span className={`text-2xl text-primary transition-transform ${openIndex === index ? 'rotate-180' : ''}`}>
                  ↓
                </span>
              </button>
              
              {openIndex === index && (
                <div className="px-6 py-4 bg-secondary border-t border-border">
                  <p className="text-foreground leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
