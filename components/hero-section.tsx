import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-muted/30 pt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance mb-6">
              Where founders meet investors with <span className="text-primary">AI insights</span>
            </h1>
            <p className="text-xl sm:text-2xl text-muted-foreground text-pretty mb-8 max-w-3xl mx-auto">
              Upload a pitch deck, get concise, benchmarked, and risk-aware investor notes — in seconds.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button size="lg" className="group">
                View Prototype
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="group bg-transparent">
                <Play className="mr-2 h-4 w-4" />
                Watch Demo
              </Button>
            </div>
          </div>

          {/* Dashboard Mockup */}
          <div className="animate-fade-in-up animation-delay-300 relative">
            <div className="bg-card border border-border rounded-xl p-6 shadow-2xl max-w-4xl mx-auto">
              <div className="bg-muted rounded-lg aspect-video flex items-center justify-center">
                <img
                  src="/modern-ai-dashboard-interface-with-pitch-deck-anal.jpg"
                  alt="PitchSense AI Dashboard"
                  className="rounded-lg w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
