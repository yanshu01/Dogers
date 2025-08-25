"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, CheckCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface FormData {
  name: string
  email: string
  phone: string
  breed: string
  time: string
  location: string
}

export function BookingForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    breed: "",
    time: "",
    location: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const { toast } = useToast()

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const GOOGLE_SCRIPT_URL =
        "https://script.google.com/macros/s/AKfycby-wx4Up-kgLehoWdDW0ppMRJmGlVRUvwvsCKrfBHz2YnScgrdyDwJuwku7tyoFbyxqtQ/exec"

      const submissionData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        breed: formData.breed,
        time: formData.time,
        location: formData.location,
        timestamp: new Date().toISOString(),
      }

      console.log("[v0] Submitting booking data:", submissionData)

      const formDataToSend = new FormData()
      Object.entries(submissionData).forEach(([key, value]) => {
        formDataToSend.append(key, value)
      })

      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: formDataToSend,
      })

      console.log("[v0] Response status:", response.status)
      console.log("[v0] Response ok:", response.ok)

      if (response.ok) {
        setIsSuccess(true)
        toast({
          title: "Booking Successful!",
          description: "Thank you! Your booking has been recorded. We'll contact you soon.",
        })
        setFormData({
          name: "",
          email: "",
          phone: "",
          breed: "",
          time: "",
          location: "",
        })
        console.log("[v0] Booking submitted successfully")
      } else {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
    } catch (error) {
      console.error("[v0] Booking submission error:", error)
      toast({
        title: "Error",
        description: "There was an error submitting your booking. Please try again or contact us directly.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <Card className="max-w-2xl mx-auto border-0 shadow-xl bg-card rounded-3xl overflow-hidden">
        <CardContent className="p-12 text-center">
          <div className="mb-6">
            <CheckCircle className="h-16 w-16 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground font-sans mb-2">Thank You!</h2>
            <p className="text-muted-foreground">
              Your booking has been recorded. We'll contact you soon to confirm your dog walking appointment.
            </p>
          </div>
          <Button
            onClick={() => setIsSuccess(false)}
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl"
          >
            Book Another Walk
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="max-w-2xl mx-auto border-0 shadow-xl bg-card rounded-3xl overflow-hidden">
      <CardHeader className="text-center pb-6">
        <CardTitle className="text-2xl font-bold font-sans flex items-center justify-center gap-2">
          <Heart className="h-6 w-6 text-primary" />
          Book Your Dog Walk
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          Fill out the form below and we'll match you with a trusted walker in your area.
        </CardDescription>
      </CardHeader>

      <CardContent className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground font-medium">
                Pet Owner Name *
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Your full name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                required
                className="rounded-xl border-border focus:ring-primary focus:border-primary"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground font-medium">
                Email Address *
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                required
                className="rounded-xl border-border focus:ring-primary focus:border-primary"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-foreground font-medium">
                Phone Number *
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="(555) 123-4567"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                required
                className="rounded-xl border-border focus:ring-primary focus:border-primary"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="breed" className="text-foreground font-medium">
              Dog Breed *
            </Label>
            <Select onValueChange={(value) => handleInputChange("breed", value)} required>
              <SelectTrigger className="rounded-xl border-border focus:ring-primary focus:border-primary">
                <SelectValue placeholder="Select your dog's breed" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="golden-retriever">Golden Retriever</SelectItem>
                <SelectItem value="labrador">Labrador</SelectItem>
                <SelectItem value="german-shepherd">German Shepherd</SelectItem>
                <SelectItem value="border-collie">Border Collie</SelectItem>
                <SelectItem value="bulldog">Bulldog</SelectItem>
                <SelectItem value="poodle">Poodle</SelectItem>
                <SelectItem value="beagle">Beagle</SelectItem>
                <SelectItem value="mixed-breed">Mixed Breed</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="time" className="text-foreground font-medium">
              Preferred Walk Time *
            </Label>
            <Select onValueChange={(value) => handleInputChange("time", value)} required>
              <SelectTrigger className="rounded-xl border-border focus:ring-primary focus:border-primary">
                <SelectValue placeholder="Select preferred time" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="morning">Morning (7:00 AM - 11:00 AM)</SelectItem>
                <SelectItem value="afternoon">Afternoon (12:00 PM - 4:00 PM)</SelectItem>
                <SelectItem value="evening">Evening (5:00 PM - 8:00 PM)</SelectItem>
                <SelectItem value="flexible">Flexible</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="location" className="text-foreground font-medium">
              Location *
            </Label>
            <Input
              id="location"
              type="text"
              placeholder="Your address or neighborhood"
              value={formData.location}
              onChange={(e) => handleInputChange("location", e.target.value)}
              required
              className="rounded-xl border-border focus:ring-primary focus:border-primary"
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2" />
                Submitting...
              </>
            ) : (
              <>
                <Heart className="mr-2 h-4 w-4" />
                Book My Walk
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
