"use client"

import { useInView } from "@/hooks/use-in-view"
import { GraduationCap, Award } from "lucide-react"

const education = [
  {
    degree: "MBA in Materials Management",
    institution: "North Maharashtra University, Jalgaon",
    period: "1998 - 2000",
    achievement: "Distinction",
  },
  {
    degree: "B.E. in Electronics",
    institution: "North Maharashtra University, Jalgaon",
    period: "1993 - 1997",
    achievement: "First Class",
  },
]

export function EducationSection() {
  const { ref, isInView } = useInView({ threshold: 0.2 })

  return (
    <section id="education" className="py-24 bg-background">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
            Education
          </h2>
          <div className="w-20 h-1 bg-steel-blue mx-auto" />
        </div>

        <div className="max-w-3xl mx-auto grid sm:grid-cols-2 gap-6">
          {education.map((edu, index) => (
            <div
              key={edu.degree}
              className="p-6 rounded-xl bg-card border border-border hover:border-steel-blue/50 hover:shadow-md transition-all"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-1">
                    {edu.degree}
                  </h3>
                  <p className="text-steel-blue font-medium text-sm mb-2">
                    {edu.institution}
                  </p>
                  <p className="text-sm text-muted-foreground mb-3">{edu.period}</p>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-steel-blue/10 rounded-full">
                    <Award className="h-3.5 w-3.5 text-steel-blue" />
                    <span className="text-xs font-medium text-steel-blue">
                      {edu.achievement}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
