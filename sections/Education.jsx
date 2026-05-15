"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

const education = [
  {
    degree: "Master of Science in Computer Science",
    university: "Stanford University",
    period: "2021 - 2023",
    location: "Stanford, CA",
    cgpa: "3.9/4.0",
    description: "Specialized in Artificial Intelligence and Human-Computer Interaction. Completed master's thesis on predictive UI patterns.",
  },
  {
    degree: "Bachelor of Science in Software Engineering",
    university: "University of California, Berkeley",
    period: "2017 - 2021",
    location: "Berkeley, CA",
    cgpa: "3.8/4.0",
    description: "Core coursework in data structures, algorithms, and web architecture. Led the university web development club.",
  },
];

export function Education() {
  return (
    <section id="education" className="py-32 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            My <span className="text-gradient">Education</span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Academic background and qualifications.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative border-l border-border/50 pl-8 ml-4 md:ml-0 md:pl-0 md:border-l-0">
            {/* Desktop Timeline Line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-border/50 -translate-x-1/2" />

            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className={`mb-12 relative flex flex-col md:flex-row items-start ${
                  i % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[41px] md:left-1/2 md:-translate-x-1/2 top-1 w-6 h-6 rounded-full bg-background border-[3px] border-primary z-10 flex items-center justify-center shadow-sm">
                   <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                </div>

                <div className={`w-full md:w-1/2 ${i % 2 === 0 ? "md:pl-12" : "md:pr-12"}`}>
                  <div className="glass-card p-8 rounded-3xl group">
                    <div className="flex items-center gap-3 text-primary mb-4">
                      <GraduationCap className="w-6 h-6" />
                      <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">{edu.degree}</h3>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-foreground/70 mb-6 text-sm font-medium">
                      <span className="text-foreground font-semibold text-base">{edu.university}</span>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        <span>{edu.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" />
                        <span>{edu.location}</span>
                      </div>
                    </div>
                    
                    <p className="text-foreground/70 leading-relaxed mb-6">
                      {edu.description}
                    </p>
                    
                    <div className="inline-flex items-center rounded-full border border-border/50 bg-background/50 px-4 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-muted">
                      CGPA: <span className="ml-1.5 text-primary font-semibold">{edu.cgpa}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
