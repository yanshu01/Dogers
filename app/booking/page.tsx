import { BookingForm } from "@/components/booking-form"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function BookingPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-foreground font-[family-name:var(--font-poppins)]">
            Book a Walk for Your Dog
          </h1>
          <p className="text-muted-foreground mt-2">
            Fill out the form below and we'll match you with a trusted walker.
          </p>
        </div>
        <BookingForm />
      </div>
    </main>
  )
}
