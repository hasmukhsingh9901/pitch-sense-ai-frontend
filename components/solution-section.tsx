import { ArrowRight } from "lucide-react"

export function SolutionSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-balance">An AI-powered junior analyst</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              PitchSense AI turns messy pitch materials into structured insights with benchmarks and risk awareness.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Before */}
            <div className="animate-fade-in-left">
              <div className="bg-muted/50 border border-border rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-4 text-muted-foreground">Before: Messy Pitch Deck</h3>
                <div className="space-y-3">
                  <div className="bg-background border border-border rounded-lg p-4">
                    <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-muted rounded w-1/2"></div>
                  </div>
                  <div className="bg-background border border-border rounded-lg p-4">
                    <div className="h-4 bg-muted rounded w-2/3 mb-2"></div>
                    <div className="h-3 bg-muted rounded w-3/4"></div>
                  </div>
                  <div className="bg-background border border-border rounded-lg p-4">
                    <div className="h-4 bg-muted rounded w-1/2 mb-2"></div>
                    <div className="h-3 bg-muted rounded w-2/3"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Arrow */}
            <div className="flex justify-center lg:justify-start">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <ArrowRight className="h-6 w-6 text-primary-foreground" />
              </div>
            </div>

            {/* After */}
            <div className="animate-fade-in-right lg:col-start-2 lg:row-start-1">
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-4 text-primary">After: Structured Insights</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                    <span className="font-medium">Team Score</span>
                    <span className="text-primary font-bold">8.5/10</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                    <span className="font-medium">Market Size</span>
                    <span className="text-primary font-bold">$2.4B</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                    <span className="font-medium">Risk Level</span>
                    <span className="text-destructive font-bold">Medium</span>
                  </div>
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <p className="text-sm text-primary font-medium">💡 Benchmark: 15% above sector average</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
