"use client"

import { useInView } from "@/hooks/use-in-view"
import { MapPin, Calendar } from "lucide-react"

const experiences = [
  {
    title: "General Manager - Sourcing",
    company: "Iljin Electronics Pvt Ltd",
    location: "Gr. Noida",
    period: "2025 - Present",
    description: "EMS Services: PCB Assemblies for Consumer, Industrial, Automotive, Telecom.",
    highlights: [
      "Leading sourcing for EMS and PCB assemblies",
      "Driving supply chain strategy",
    ],
    current: true,
  },
  {
    title: "4W EV Sourcing Head",
    company: "Uno Minda Ltd",
    location: "Pune",
    period: "2021 - 2025",
    description: "Leading company in automotive components manufacturing",
    highlights: [
      "Led EV sourcing for On/Off-Board chargers, DC/DC Converters, BMS, E-Drive, Inverters, Motors",
      "Partnered with China JV Company (Inovance Automotive)",
      "Delivered successful EV product launches with deep localization planning",
      "Built EV supply chain and developed 10 EV powertrain products",
    ],
    current: false,
  },
  {
    title: "Electronics & Electrical Category Head",
    company: "Uno Minda Group",
    location: "Pune",
    period: "2021 - 2024",
    description: "Centralized sourcing leadership across the entire group",
    highlights: [
      "Improved cost & supply chain efficiencies by 10-15%",
      "NPI/NPD for ECUs, Wireless-chargers, Lighting, HVAC, Sensors, Infotainment",
      "Established relationships with top semiconductor manufacturers",
      "Implemented centralized sourcing and negotiation strategy",
    ],
    current: false,
  },
  {
    title: "Sourcing & Procurement Head",
    company: "Napino Auto & Electronics Ltd",
    location: "Manesar",
    period: "2018 - 2021",
    description: "Automotive electronics and components manufacturer",
    highlights: [
      "Led team of 15+ for strategic sourcing and vendor development",
      "Achieved $5 million synergy impact through JV partnership",
      "Centralized sourcing handling ₹700 Cr annual spend",
      "Delivered 6% cost savings and improved Days of Payable",
    ],
    current: false,
  },
  {
    title: "Sr. Manager - Strategic Purchase Head",
    company: "Siemens India Ltd",
    location: "Goa",
    period: "2015 - 2018",
    description: "Global engineering and technology company",
    highlights: [
      "Delivered 11% cost reduction leading $100M global sourcing",
      "Facilitated collaboration across 3 countries",
      "Saved $300K/year by reducing power supply costs by 20%",
      "Achieved 25% cost savings in PCB commodity",
    ],
    current: false,
  },
  {
    title: "Manager Purchase",
    company: "Varroc Engineering Pvt. Ltd",
    location: "Chakan, Pune",
    period: "2010 - 2015",
    description: "Automotive components manufacturer",
    highlights: [],
    current: false,
  },
  {
    title: "Purchase Manager",
    company: "Celetronix India (Jabil Circuits)",
    location: "Mumbai",
    period: "2004 - 2010",
    description: "Electronics manufacturing company",
    highlights: [],
    current: false,
  },
  {
    title: "Materials Engineer",
    company: "Penguin Electronics",
    location: "Daman",
    period: "2001 - 2004",
    description: "Philips Co-Maker for Audio Systems",
    highlights: [],
    current: false,
  },
  {
    title: "Trainee Engineer",
    company: "Videocon International Ltd",
    location: "Aurangabad",
    period: "2000 - 2001",
    description: "Consumer electronics manufacturer",
    highlights: [],
    current: false,
  },
]

export function ExperienceSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section id="experience" className="py-24 bg-card">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
            Professional Experience
          </h2>
          <div className="w-20 h-1 bg-steel-blue mx-auto" />
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-0.5" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={`${exp.company}-${exp.period}`}
                className={`relative flex flex-col md:flex-row gap-4 md:gap-8 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-steel-blue -translate-x-1/2 mt-6 md:mt-8 ring-4 ring-card z-10">
                  {exp.current && (
                    <span className="absolute inset-0 rounded-full bg-steel-blue animate-ping opacity-75" />
                  )}
                </div>

                {/* Content card */}
                <div className={`ml-10 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <div className="p-6 rounded-xl bg-background border border-border hover:border-steel-blue/50 hover:shadow-md transition-all">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      {exp.current && (
                        <span className="px-2 py-0.5 text-xs font-medium bg-steel-blue/10 text-steel-blue rounded-full">
                          Current
                        </span>
                      )}
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5" />
                        {exp.period}
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {exp.title}
                    </h3>
                    <p className="text-steel-blue font-medium mb-1">{exp.company}</p>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                      <MapPin className="h-3.5 w-3.5" />
                      {exp.location}
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{exp.description}</p>
                    {exp.highlights.length > 0 && (
                      <ul className="space-y-1.5">
                        {exp.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="text-sm text-muted-foreground flex items-start gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-steel-blue mt-1.5 shrink-0" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
