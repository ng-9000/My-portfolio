import Link from 'next/link'

export default function Hero() {
  return (
    <section className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-semibold tracking-tight leading-tight text-foreground mb-6">
              Building software that solves real business problems.
            </h1>
            
            <div className="mb-8">
              <p className="text-sm text-muted-foreground uppercase tracking-wide mb-3">Hi, I'm Nishin Goswami</p>
              <p className="text-lg text-foreground mb-4">
                Frontend Engineer specializing in React, Next.js and TypeScript.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                I build production-ready applications for startups and businesses with a focus on scalability, performance and user experience. Every project is an opportunity to create something exceptional.
              </p>
            </div>

            <div className="flex gap-4">
              <button className="px-6 py-3 bg-primary text-primary-foreground font-medium rounded hover:bg-[#1D4ED8] transition-all">
                View My Work
              </button>
              <button className="px-6 py-3 border border-border text-foreground font-medium rounded hover:bg-muted transition-all">
                Download Resume
              </button>
            </div>
          </div>

          <div className="animate-slide-in hidden md:block">
            <div className="bg-muted rounded-lg border border-border p-6 font-mono text-sm">
              <div className="mb-4 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <pre className="text-muted-foreground overflow-x-auto">
{`export const Dashboard = () => {
  const [data, setData] = useState([])
  
  useEffect(() => {
    fetchData().then(setData)
  }, [])
  
  return (
    <div className="grid gap-4">
      {data.map(item => (
        <Card key={item.id} />
      ))}
    </div>
  )
}`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
