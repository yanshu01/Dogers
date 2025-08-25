import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Heart, Star } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-background to-muted py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground font-[family-name:var(--font-poppins)] leading-tight">
                Trusted Dog Walking Services in <span className="text-primary">Your City</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg">
                Book a reliable walker for your furry friend in just a few clicks. Professional, caring, and always
                available when you need us.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/booking">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Heart className="mr-2 h-5 w-5" />
                  Book a Walk
                </Button>
              </Link>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold px-8 py-3 rounded-xl transition-all duration-300 bg-transparent"
              >
                Learn More
              </Button>
            </div>

            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-1">
                {[...Array(4)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-muted-foreground">
                <span className="font-semibold text-foreground">385+</span> happy pet parents
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/golden-retriever-park-walk.png"
                alt="Professional dog walker with happy golden retriever"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>

            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground p-4 rounded-2xl shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-sm">Available</div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 bg-primary text-primary-foreground p-4 rounded-2xl shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-bold">100%</div>
                <div className="text-sm">Trusted</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
