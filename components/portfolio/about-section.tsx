"use client"

import { useInView } from "@/hooks/use-in-view"
import { Briefcase, Globe, TrendingUp, Users } from "lucide-react"

const stats = [
  { icon: Briefcase, label: "Years Experience", value: "20+" },
  { icon: TrendingUp, label: "Annual Savings", value: "₹40 Cr" },
  { icon: Globe, label: "Global Suppliers", value: "100+" },
  { icon: Users, label: "Teams Led", value: "15+" },
]

export function AboutSection() {
  const { ref, isInView } = useInView({ threshold: 0.2 })

  return (
    <section id="about" className="py-24 bg-card">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-steel-blue mx-auto" />
        </div>

        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-muted-foreground leading-relaxed mb-8 text-pretty">
            Results-driven Electronics & Electrical Commodity Expert with over 20 years of 
            experience in strategic procurement and supply chain management across automotive 
            and EV sectors. I specialize in global sourcing, cost optimization, vendor development, 
            and leading cross-functional teams to achieve operational efficiency.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8 text-pretty">
            My expertise in vendor development and negotiation has led to significant savings 
            and successful project execution. A Techno-Commercial professional with strong 
            understanding of the technological landscape and latest trends in the automotive sector.
          </p>
          <p className="text-lg text-steel-blue font-medium text-center text-pretty">
            CXO-level relationship and engagement with all Global Semiconductor and Tier-1 Suppliers.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-xl bg-background border border-border hover:border-steel-blue/50 transition-colors"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary mb-4">
                <stat.icon className="h-6 w-6" />
              </div>
              <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
