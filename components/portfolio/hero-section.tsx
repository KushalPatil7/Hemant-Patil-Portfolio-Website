"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowDown, Download, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 pb-16 bg-gradient-to-b from-primary/5 to-background"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Profile Image */}
          <div className="flex justify-center lg:order-2">
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/10 rounded-2xl rotate-3" />
              <div className="relative w-72 h-80 sm:w-80 sm:h-96 rounded-xl overflow-hidden shadow-2xl border-4 border-card">
                <Image
                  src="/images/hemant-patil.png"
                  alt="Hemant Patil - EV Sourcing & Procurement Leader"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="text-center lg:text-left lg:order-1">
            <p className="text-steel-blue font-medium tracking-wide uppercase text-sm mb-4 animate-fade-in-up">
              Strategic Procurement Leader
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary mb-6 animate-fade-in-up animation-delay-100 text-balance">
              Hemant Patil
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-4 animate-fade-in-up animation-delay-200 text-balance">
              EV Sourcing & Development Specialist | Electronics & Electrical Commodity Expert
            </p>
            <p className="text-base sm:text-lg text-steel-blue font-medium mb-8 animate-fade-in-up animation-delay-300 max-w-xl mx-auto lg:mx-0 text-pretty">
              Driving Cost Optimization, Global Sourcing & EV Supply Chain Transformation
            </p>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start animate-fade-in-up animation-delay-400">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="#experience">
                  View Experience
                  <ArrowDown className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/5">
                <Link href="#contact">
                  <Mail className="mr-2 h-4 w-4" />
                  Contact Me
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <a href="/resume.pdf" download>
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
