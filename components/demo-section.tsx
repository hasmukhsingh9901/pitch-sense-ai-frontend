import { Button } from "@/components/ui/button"
import { Play, ExternalLink } from "lucide-react"

export function DemoSection() {
  return (
    <section id="demo" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-balance">See it in action</h2>
          <p className="text-xl text-muted-foreground mb-12 text-pretty">
            Watch how PitchSense AI transforms a raw pitch deck into structured investor insights in under 30 seconds.
          </p>

          {/* Demo Video Placeholder */}
          <div className="relative mb-8 animate-fade-in-up">
            <div className="bg-card border border-border rounded-xl overflow-hidden shadow-2xl">
              <div className="aspect-video bg-muted flex items-center justify-center relative group cursor-pointer">
                <img
                  src="/video-thumbnail-ai-dashboard-demo-with-play-button.jpg"
                  alt="Demo Video Thumbnail"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/30 transition-colors">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="h-6 w-6 text-primary-foreground ml-1" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Demo Steps */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="animate-fade-in-up" style={{ animationDelay: "200ms" }}>
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold mb-3 mx-auto">
                  1
                </div>
                <h4 className="font-semibold mb-2">Upload Deck</h4>
                <p className="text-sm text-muted-foreground">Drag and drop your pitch deck or browse to select</p>
              </div>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: "400ms" }}>
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold mb-3 mx-auto">
                  2
                </div>
                <h4 className="font-semibold mb-2">AI Analysis</h4>
                <p className="text-sm text-muted-foreground">Our AI extracts and benchmarks key metrics</p>
              </div>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: "600ms" }}>
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold mb-3 mx-auto">
                  3
                </div>
                <h4 className="font-semibold mb-2">Export Notes</h4>
                <p className="text-sm text-muted-foreground">Download structured insights and risk assessment</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="group">
              <Play className="mr-2 h-4 w-4" />
              Watch Full Demo
            </Button>
            <Button variant="outline" size="lg" className="group bg-transparent">
              Try Live Demo
              <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
