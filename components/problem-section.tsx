import { AlertTriangle, Clock, TrendingDown } from "lucide-react"

export function ProblemSection() {
  const problems = [
    {
      icon: Clock,
      title: "Slow Reviews",
      description: "Investors spend hours analyzing each deck, creating bottlenecks in the funding process.",
    },
    {
      icon: TrendingDown,
      title: "Inconsistent Analysis",
      description: "Different reviewers focus on different aspects, leading to inconsistent evaluation criteria.",
    },
    {
      icon: AlertTriangle,
      title: "Risky Decisions",
      description: "Important red flags and market risks are often missed in manual review processes.",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-balance">The Investor Challenge</h2>
          <p className="text-xl text-muted-foreground mb-12 text-pretty max-w-2xl mx-auto">
            Investors are drowning in decks. Founders struggle to stand out. Reviews are slow, inconsistent, and biased.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {problems.map((problem, index) => (
              <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 200}ms` }}>
                <div className="bg-background border border-border rounded-xl p-6 h-full">
                  <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <problem.icon className="h-6 w-6 text-destructive" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{problem.title}</h3>
                  <p className="text-muted-foreground text-pretty">{problem.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
