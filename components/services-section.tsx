import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, Home, GraduationCap, Stethoscope } from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: Heart,
    title: "Dog Walking",
    description:
      "Regular walks tailored to your dog's needs and energy level. Professional walkers ensure your pet gets the exercise they need.",
    features: ["30-60 minute walks", "GPS tracking", "Photo updates"],
  },
  {
    icon: Home,
    title: "Pet Sitting",
    description:
      "In-home pet care when you're away. Your furry friend stays comfortable in their familiar environment.",
    features: ["Overnight stays", "Feeding & medication", "Playtime & companionship"],
  },
  {
    icon: GraduationCap,
    title: "Training",
    description: "Basic obedience and behavioral training to help your dog become the best version of themselves.",
    features: ["Basic commands", "Leash training", "Socialization"],
  },
  {
    icon: Stethoscope,
    title: "Vet Support",
    description: "Transportation to vet appointments and basic health monitoring to keep your pet healthy and happy.",
    features: ["Vet transportation", "Health monitoring", "Medication reminders"],
  },
]

export function ServicesSection() {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground font-[family-name:var(--font-poppins)] mb-4">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive pet care services designed to keep your furry friend happy, healthy, and well-exercised.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg bg-card rounded-2xl overflow-hidden"
            >
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-2xl w-fit group-hover:bg-primary/20 transition-colors duration-300">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl font-semibold font-[family-name:var(--font-poppins)]">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="text-center text-muted-foreground">{service.description}</CardDescription>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link href="/booking">
                  <Button className="w-full mt-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-semibold">
                    Book Now
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
