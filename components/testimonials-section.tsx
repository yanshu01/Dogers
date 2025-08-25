"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const testimonials = [
  {
    name: "Sarah Johnson",
    petName: "Max",
    rating: 4,
    text: "PawWalk has been a lifesaver! The walker sends me photos and updates during every walk. Max comes home tired and happy.",
    image: "/placeholder-41pl6.png",
  },
  {
    name: "Mike Chen",
    petName: "Luna",
    rating: 4,
    text: "Professional, reliable, and Luna absolutely loves her walker. I can focus on work knowing she's in great hands.",
    image: "/placeholder-6qgcr.png",
  },
  {
    name: "Emily Rodriguez",
    petName: "Buddy",
    rating: 5,
    text: "The GPS tracking gives me peace of mind, and the walker is so caring. Buddy gets excited every time he sees her!",
    image: "/woman-labrador.png",
  },
  {
    name: "David Thompson",
    petName: "Bella",
    rating: 5,
    text: "Amazing service! The walker goes above and beyond, and Bella has never been happier. Highly recommend PawWalk.",
    image: "/man-and-german-shepherd.png",
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground font-[family-name:var(--font-poppins)] mb-4">
            What Pet Parents Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our happy customers have to say about PawWalk.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <Card className="border-0 shadow-xl bg-card rounded-3xl overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="text-center">
                <div className="flex justify-center mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 fill-accent text-accent" />
                  ))}
                </div>

                <blockquote className="text-xl md:text-2xl text-foreground mb-8 leading-relaxed font-medium">
                  "{testimonials[currentIndex].text}"
                </blockquote>

                <div className="flex items-center justify-center gap-4">
                  <img
                    src={testimonials[currentIndex].image || "/placeholder.svg"}
                    alt={testimonials[currentIndex].name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-primary/20"
                  />
                  <div className="text-left">
                    <div className="font-semibold text-foreground font-[family-name:var(--font-poppins)]">
                      {testimonials[currentIndex].name}
                    </div>
                    <div className="text-muted-foreground">{testimonials[currentIndex].petName}'s Parent</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation buttons */}
          <Button
            variant="outline"
            size="icon"
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border-2 border-primary/20 hover:border-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border-2 border-primary/20 hover:border-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>

          {/* Dots indicator */}
          <div className="flex justify-center mt-8 gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "bg-primary" : "bg-primary/20"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
