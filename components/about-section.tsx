import { Linkedin, Github, Mail } from "lucide-react"

export function AboutSection() {
  const team = [
    {
      name: "Alex Chen",
      role: "CEO & Co-founder",
      bio: "Former VP at TechStars, 10+ years in venture capital and startup ecosystem.",
      avatar: "/professional-headshot-ceo-tech-startup.jpg",
    },
    {
      name: "Sarah Kim",
      role: "CTO & Co-founder",
      bio: "Ex-Google AI researcher, PhD in Machine Learning from Stanford.",
      avatar: "/professional-headshot-cto-tech-woman.jpg",
    },
    {
      name: "Marcus Rodriguez",
      role: "Head of Product",
      bio: "Former product lead at Notion, expert in B2B SaaS and user experience.",
      avatar: "/professional-headshot-product-manager-tech.jpg",
    },
  ]

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-balance">Who we are</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              We're a team of innovators building smarter tools for the startup-investor ecosystem. Our mission is to
              make investing more transparent, consistent, and efficient.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {team.map((member, index) => (
              <div
                key={index}
                className="animate-fade-in-up bg-background border border-border rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden">
                  <img
                    src={member.avatar || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                <p className="text-primary font-medium mb-3">{member.role}</p>
                <p className="text-muted-foreground text-sm text-pretty">{member.bio}</p>

                <div className="flex justify-center space-x-3 mt-4">
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    <Linkedin size={18} />
                  </a>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    <Github size={18} />
                  </a>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    <Mail size={18} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Company Values */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <h4 className="text-lg font-semibold mb-2">Transparency</h4>
              <p className="text-muted-foreground text-sm">
                Clear, unbiased insights that both founders and investors can trust.
              </p>
            </div>
            <div className="text-center">
              <h4 className="text-lg font-semibold mb-2">Efficiency</h4>
              <p className="text-muted-foreground text-sm">
                Streamlining the investment process to focus on what matters most.
              </p>
            </div>
            <div className="text-center">
              <h4 className="text-lg font-semibold mb-2">Innovation</h4>
              <p className="text-muted-foreground text-sm">
                Leveraging cutting-edge AI to solve real problems in venture capital.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
