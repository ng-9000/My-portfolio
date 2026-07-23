export default function CTA() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-3xl mx-auto text-center animate-fade-in">
        <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
          Looking for a Frontend Engineer?
        </h2>
        
        <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
          Whether you're a startup looking to build your MVP or an established business needing to scale your frontend, I'm here to help bring your vision to life.
        </p>

        <button className="px-8 py-4 bg-primary text-primary-foreground font-medium rounded text-lg hover:bg-[#1D4ED8] transition-all">
          Let's Talk
        </button>
      </div>
    </section>
  )
}
