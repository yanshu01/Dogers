import { Button } from "@/components/ui/button"
import { Heart, Phone, Mail, MapPin, MessageCircle } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-muted/50 py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Heart className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-foreground font-[family-name:var(--font-poppins)]">Dogers</span>
            </div>
            <p className="text-muted-foreground">
              Trusted dog walking services that keep your furry friends happy, healthy, and well-exercised.
            </p>
            <div className="flex gap-2">
              <a
  href="https://wa.me/917017565812" 
  target="_blank" 
  rel="noopener noreferrer"
>
  <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl">
    <MessageCircle className="h-4 w-4 mr-2" />
    WhatsApp
  </Button>
</a>

            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground font-[family-name:var(--font-poppins)]">Services</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <Link href="/booking" className="hover:text-primary transition-colors">
                  Dog Walking
                </Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-primary transition-colors">
                  Pet Sitting
                </Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-primary transition-colors">
                  Training
                </Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-primary transition-colors">
                  Vet Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground font-[family-name:var(--font-poppins)]">Company</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Our Walkers
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Safety
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground font-[family-name:var(--font-poppins)]">Contact</h3>
            <div className="space-y-3 text-muted-foreground">
              <div className="flex items-center gap-2">
  <Phone className="h-4 w-4 text-primary" />
  <a href="tel:+917017565812" className="hover:underline">
    (+91) 7017565812 - Dogers
  </a>
</div>

              <div className="flex items-center gap-2">
  <Mail className="h-4 w-4 text-primary" />
  <a href="mailto:dogerswalk.in@gmail.com" className="hover:underline">
    dogerswalk.in@gmail.com
  </a>
</div>

              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Your City, State</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © 2025 Dogers. All rights reserved. yateen sharma.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
