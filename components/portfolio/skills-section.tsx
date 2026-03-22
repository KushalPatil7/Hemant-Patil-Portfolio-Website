"use client"

import { useInView } from "@/hooks/use-in-view"

const technicalSkills = [
  "SAP",
  "BaaN ERP",
  "MS Dynamics",
  "Excel (AI Advanced)",
  "PowerPoint",
  "DFMEA",
  "Benchmarking",
  "Cost Teardown",
]

const functionalExpertise = [
  {
    title: "Strategic Sourcing & Cost Reduction",
    items: ["Global Sourcing", "VAVE", "Zero Base Costing", "Negotiations"],
  },
  {
    title: "Stakeholder Collaboration",
    items: ["NPI", "R&D", "Business Development", "Global Vendor Relationship"],
  },
  {
    title: "Supply Chain Integration",
    items: ["NPI/NPD", "Localization", "Make or Buy Strategy", "Inventory & Logistics Management"],
  },
  {
    title: "EV Component Development",
    items: ["On/Off-Board Chargers", "DC-DC Converters", "BMS", "Inverters", "Charging Systems"],
  },
]

const leadershipHighlights = [
  "Managed teams of 10-15+ members",
  "CXO-level stakeholder engagement",
  "Global supplier relationships",
  "Cross-country collaboration",
]

export function SkillsSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section id="skills" className="py-24 bg-card">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
            Skills & Leadership
          </h2>
          <div className="w-20 h-1 bg-steel-blue mx-auto" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Technical Skills */}
          <div className="p-6 rounded-xl bg-background border border-border">
            <h3 className="text-lg font-semibold text-primary mb-6">Technical Skills</h3>
            <div className="flex flex-wrap gap-2">
              {technicalSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm bg-primary/10 text-primary rounded-lg font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Leadership Highlights */}
          <div className="p-6 rounded-xl bg-background border border-border">
            <h3 className="text-lg font-semibold text-primary mb-6">Leadership & Global Impact</h3>
            <ul className="space-y-3">
              {leadershipHighlights.map((highlight) => (
                <li key={highlight} className="flex items-center gap-3 text-muted-foreground">
                  <span className="w-2 h-2 rounded-full bg-steel-blue shrink-0" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          {/* Functional Expertise */}
          <div className="lg:row-span-2 p-6 rounded-xl bg-background border border-border">
            <h3 className="text-lg font-semibold text-primary mb-6">Functional Expertise</h3>
            <div className="space-y-6">
              {functionalExpertise.map((expertise) => (
                <div key={expertise.title}>
                  <h4 className="text-sm font-semibold text-steel-blue mb-3">
                    {expertise.title}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {expertise.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 text-xs bg-steel-blue/10 text-steel-blue rounded-md"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* APQP/PPAP Badge */}
          <div className="lg:col-span-2 p-6 rounded-xl bg-primary text-primary-foreground">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-primary-foreground/10 flex items-center justify-center">
                <span className="text-2xl font-bold">APQP</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">Quality Management Expertise</h3>
                <p className="text-primary-foreground/80 text-sm">
                  Advanced Product Quality Planning (APQP) & Production Part Approval Process (PPAP) certified
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
