import { Users, MessageSquare, Radar } from "lucide-react"

export function FutureVisionSection() {
  const futureFeatures = [
    {
      icon: Users,
      title: "AI Matchmaker",
      description:
        "Intelligent founder-investor matching based on sector expertise, investment thesis, and compatibility scores.",
      status: "Coming Soon",
    },
    {
      icon: MessageSquare,
      title: "AI Copilot",
      description:
        "Interactive investment assistant that answers questions about deals and provides real-time market insights.",
      status: "Coming Soon",
    },
    {
      icon: Radar,
      title: "Market Radar",
      description:
        "Automated alerts on market trends, competitor analysis, and traction milestones across your portfolio.",
      status: "Coming Soon",
    },
  ]

  return (
    <section id="vision" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-balance">The future of smarter investing</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Beyond notes, PitchSense AI becomes the full platform where founders and investors connect with
              unprecedented intelligence and efficiency.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {futureFeatures.map((feature, index) => (
              <div
                key={index}
                className="animate-fade-in-up relative bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all hover:scale-105"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="absolute top-4 right-4">
                  <span className="bg-accent/10 text-accent text-xs font-medium px-2 py-1 rounded-full">
                    {feature.status}
                  </span>
                </div>

                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>

                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-pretty">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Roadmap Timeline */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center space-x-4 bg-card border border-border rounded-full px-6 py-3">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <span className="text-sm font-medium">Q1 2024: MVP Launch</span>
              </div>
              <div className="w-8 h-px bg-border"></div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-accent rounded-full"></div>
                <span className="text-sm font-medium">Q2 2024: AI Features</span>
              </div>
              <div className="w-8 h-px bg-border"></div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-muted-foreground rounded-full"></div>
                <span className="text-sm font-medium">Q3 2024: Full Platform</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
