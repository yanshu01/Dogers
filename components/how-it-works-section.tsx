import { Card, CardContent } from "@/components/ui/card"
import { FileText, Users, Calendar } from "lucide-react"

const steps = [
  {
    icon: FileText,
    title: "Fill Out a Quick Form",
    description: "Tell us about your dog, your location, and your preferred walking times. It takes just 2 minutes.",
    step: "01",
  },
  {
    icon: Users,
    title: "Get Matched with a Walker",
    description: "We'll connect you with a trusted, experienced walker in your area who's perfect for your pet.",
    step: "02",
  },
  {
    icon: Calendar,
    title: "Enjoy Hassle-Free Walks",
    description: "Relax knowing your furry friend is getting the exercise and attention they deserve.",
    step: "03",
  },
]

export function HowItWorksSection() {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground font-[family-name:var(--font-poppins)] mb-4">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Getting started with Dogers is simple. Follow these three easy steps to give your dog the care they
            deserve.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connection lines for desktop */}
          <div className="hidden md:block absolute top-24 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-primary via-accent to-primary opacity-30" />

          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="text-center border-0 shadow-lg bg-card rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-8">
                  <div className="relative mb-6">
                    <div className="mx-auto p-6 bg-primary/10 rounded-3xl w-fit group-hover:bg-primary/20 transition-colors duration-300 relative">
                      <step.icon className="h-10 w-10 text-primary" />
                      <div className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center">
                        {step.step}
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold font-[family-name:var(--font-poppins)] mb-4 text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
