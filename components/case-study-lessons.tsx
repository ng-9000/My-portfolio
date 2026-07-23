interface Lesson {
  title: string
  content: string
}

interface CaseStudyLessonsProps {
  lessons: Lesson[]
}

export default function CaseStudyLessons({ lessons }: CaseStudyLessonsProps) {
  return (
    <section className="py-20 px-6 border-b border-border">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold text-foreground mb-12">Key Engineering Decisions</h2>
        
        <div className="space-y-8">
          {lessons.map((lesson, index) => (
            <div key={index}>
              <h3 className="text-lg font-semibold text-foreground mb-3">{lesson.title}</h3>
              <p className="text-foreground leading-relaxed text-muted-foreground">{lesson.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
