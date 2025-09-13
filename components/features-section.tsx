import { Upload, Bot, BarChart3, AlertTriangle, FileText, Download } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: Upload,
      title: "Upload Pitch Decks",
      description: "Support for PDF, PPT, and image formats. Drag and drop for instant processing.",
    },
    {
      icon: Bot,
      title: "AI Extraction",
      description: "Automatically extract team info, traction metrics, and financial projections.",
    },
    {
      icon: BarChart3,
      title: "Sector Benchmarks",
      description: "Compare metrics against industry averages and similar-stage companies.",
    },
    {
      icon: AlertTriangle,
      title: "Risk Assessment",
      description: "Flag inflated numbers, missing data, and potential red flags automatically.",
    },
    {
      icon: FileText,
      title: "Structured Notes",
      description: "Generate clean, consistent investor notes with key insights highlighted.",
    },
    {
      icon: Download,
      title: "Export Ready",
      description: "Download notes in multiple formats for easy sharing and archiving.",
    },
  ]

  return (
    <section id="features" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-balance">What you get today</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Transform pitch decks into actionable insights with our comprehensive AI analysis suite.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="animate-fade-in-up bg-background border border-border rounded-xl p-6 hover:shadow-lg transition-shadow"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-pretty">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
