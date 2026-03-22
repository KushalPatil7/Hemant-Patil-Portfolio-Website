"use client"

import { useInView } from "@/hooks/use-in-view"
import { Award, TrendingDown, Rocket, Settings, Trophy, Handshake } from "lucide-react"

const achievements = [
  {
    icon: TrendingDown,
    title: "VAVE Cost Reduction",
    value: "₹40 Cr",
    subtitle: "Annual Savings",
    description:
      "Delivered double-digit % reduction in BOM Cost through negotiations and VAVE, ensuring business sustainability.",
  },
  {
    icon: Handshake,
    title: "Synergy Impact",
    value: "$5M",
    subtitle: "JV Partnership",
    description:
      "Created JV product SCM setup by partnering with Continental India and Germany, achieving significant synergy impact.",
  },
  {
    icon: Settings,
    title: "Process Efficiency",
    value: "10-15%",
    subtitle: "Cost Improvement",
    description:
      "Implemented standardization for component specifications and SAP codification, improving operational efficiency.",
  },
  {
    icon: Rocket,
    title: "EV Product Launch",
    value: "10+",
    subtitle: "Products Launched",
    description:
      "Spearheaded EV sourcing projects with China JV, ensuring seamless NPI executions and deep localization planning.",
  },
  {
    icon: Trophy,
    title: "Global Recognition",
    value: "Excellence",
    subtitle: "Siemens Award",
    description:
      "Recognized for 'Excellence in Factory Procurement' under leadership at Siemens Global level assessment.",
  },
  {
    icon: Award,
    title: "PCB Sourcing",
    value: "25%",
    subtitle: "Cost Savings",
    description:
      "Achieved significant cost savings in PCB commodity by strategic sourcing from low-cost countries.",
  },
]

export function AchievementsSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section id="achievements" className="py-24 bg-background">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
            Key Achievements
          </h2>
          <div className="w-20 h-1 bg-steel-blue mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.title}
              className="group p-6 rounded-xl bg-card border border-border hover:border-steel-blue/50 hover:shadow-lg transition-all"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <achievement.icon className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary mb-0.5">
                    {achievement.value}
                  </div>
                  <div className="text-sm text-steel-blue font-medium">
                    {achievement.subtitle}
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-foreground mt-4 mb-2">
                {achievement.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {achievement.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
