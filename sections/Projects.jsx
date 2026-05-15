"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { ExternalLink, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce application built with Next.js, Node.js, and MongoDB. Features real-time inventory, secure payments, and an admin dashboard.",
    tech: ["Next.js", "Node.js", "MongoDB", "Tailwind CSS"],
    github: "#",
    live: "#",
  },
  {
    title: "Task Management SaaS",
    description: "A collaborative task management tool with real-time updates using WebSockets, drag-and-drop boards, and role-based access control.",
    tech: ["React", "Express", "MySQL", "Socket.io"],
    github: "#",
    live: "#",
  },
  {
    title: "AI Content Generator",
    description: "An AI-powered application that generates marketing copy and blog posts. Integrated with OpenAI API and features a subscription model.",
    tech: ["Next.js", "OpenAI", "Prisma", "Stripe"],
    github: "#",
    live: "#",
  },
];

function ProjectCard({ project }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div className="relative group/card h-full">
      <div className="absolute -inset-2 bg-gradient-to-br from-primary/30 to-transparent rounded-[2.5rem] blur-2xl opacity-0 group-hover/card:opacity-100 transition duration-700 pointer-events-none" />
      <motion.div
        onMouseMove={handleMouseMove}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        whileHover={{ y: -10 }}
        transition={{ duration: 0.5 }}
        className="relative h-full rounded-3xl glass-card p-8 overflow-hidden group"
      >
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
          style={{
            background: useMotionTemplate`
              radial-gradient(
                650px circle at ${mouseX}px ${mouseY}px,
                rgba(156, 163, 175, 0.15),
                transparent 80%
              )
            `,
          }}
        />
        
        <div className="relative z-10 flex flex-col h-full">
          <div className="aspect-video w-full bg-primary/5 rounded-2xl mb-6 overflow-hidden relative border border-border/50">
             <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent flex items-end p-6">
                <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">{project.title}</h3>
             </div>
          </div>
          
          <p className="text-foreground/70 mb-6 flex-grow">
            {project.description}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tech.map((t) => (
              <span key={t} className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary">
                {t}
              </span>
            ))}
          </div>
          
          <div className="flex items-center gap-4 mt-auto">
            <Button variant="outline" size="sm" className="glass gap-2 interactive flex-1 hover:border-primary/50 transition-colors">
              <Code2 className="w-4 h-4" /> Code
            </Button>
            <Button size="sm" className="gap-2 interactive flex-1 relative group/btn overflow-hidden">
              <div className="absolute inset-0 bg-primary/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out" />
              <ExternalLink className="w-4 h-4 relative z-10" /> <span className="relative z-10">Live Demo</span>
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Some of my recent work that showcases my skills in building full-stack applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={i} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
