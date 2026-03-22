"use client"

import { useInView } from "@/hooks/use-in-view"
import {
  Zap,
  Globe,
  TrendingDown,
  Rocket,
  Users,
  MapPin,
  Scale,
  Wallet,
  Search,
  Lightbulb,
  Battery,
  Cpu,
  CircuitBoard,
  Building2,
} from "lucide-react"

const coreCompetencies = [
  { icon: Zap, label: "Strategic Procurement" },
  { icon: Globe, label: "Global Sourcing" },
  { icon: TrendingDown, label: "VAVE / Cost Optimization" },
  { icon: Rocket, label: "NPI / NPD" },
  { icon: Users, label: "Supplier Relationship Mgmt" },
  { icon: MapPin, label: "Localization Strategy" },
  { icon: Scale, label: "Make-or-Buy Strategy" },
  { icon: Wallet, label: "Budgeting & Cost Control" },
  { icon: Search, label: "Technology Scouting" },
  { icon: Lightbulb, label: "Problem Solving" },
]

const evExpertise = [
  {
    icon: Battery,
    title: "EV Powertrain Components",
    items: ["On/Off-Board Chargers", "BMS", "DC-DC Converters", "Inverters", "E-Drive Parts"],
  },
  {
    icon: Cpu,
    title: "Automotive Electronics",
    items: ["ECU", "Sensors", "Lighting Systems", "Infotainment", "Camera Systems"],
  },
  {
    icon: CircuitBoard,
    title: "Semiconductor Sourcing",
    items: ["Passive Components", "ICs", "Power Electronics", "Microcontrollers"],
  },
  {
    icon: Building2,
    title: "Tier-1 Supplier Ecosystem",
    items: ["Global Partnerships", "JV Collaboration", "Supply Chain Setup"],
  },
]

export function ExpertiseSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section id="expertise" className="py-24 bg-background">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
            Expertise & Competencies
          </h2>
          <div className="w-20 h-1 bg-steel-blue mx-auto" />
        </div>

        {/* Core Competencies Grid */}
        <div className="mb-20">
          <h3 className="text-xl font-semibold text-primary mb-8 text-center">
            Core Competencies
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {coreCompetencies.map((item, index) => (
              <div
                key={item.label}
                className="flex flex-col items-center p-5 rounded-xl bg-card border border-border hover:border-steel-blue/50 hover:shadow-md transition-all"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground text-center">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* EV & Domain Expertise */}
        <div>
          <h3 className="text-xl font-semibold text-primary mb-8 text-center">
            EV & Domain Expertise
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {evExpertise.map((category, index) => (
              <div
                key={category.title}
                className="p-6 rounded-xl bg-card border border-border hover:border-steel-blue/50 hover:shadow-md transition-all"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-steel-blue/10 flex items-center justify-center mb-4">
                  <category.icon className="h-6 w-6 text-steel-blue" />
                </div>
                <h4 className="font-semibold text-foreground mb-3">{category.title}</h4>
                <ul className="space-y-2">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-muted-foreground flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-steel-blue" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
