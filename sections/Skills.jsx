"use client";

import { LayoutTemplate, Server, Wrench, Layers, Palette, Shield, Component } from "lucide-react";
import { motion } from "framer-motion";
import { SiHtml5, SiCss, SiTailwindcss, SiJavascript, SiReact, SiNextdotjs, SiNodedotjs, SiMongodb, SiMysql, SiGithub, SiPostman, SiFigma, SiFirebase } from "react-icons/si";
import { FaGitAlt } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";

const skillCategories = [
  {
    title: "Frontend",
    icon: <LayoutTemplate className="w-6 h-6" />,
    skills: [
      { name: "HTML", icon: <SiHtml5 className="w-4 h-4 text-[#E34F26]" /> },
      { name: "CSS", icon: <SiCss className="w-4 h-4 text-[#1572B6]" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="w-4 h-4 text-[#06B6D4]" /> },
      { name: "JavaScript", icon: <SiJavascript className="w-4 h-4 text-[#F7DF1E]" /> },
      { name: "React.js", icon: <SiReact className="w-4 h-4 text-[#61DAFB]" /> },
      { name: "Next.js", icon: <SiNextdotjs className="w-4 h-4 text-foreground" /> }
    ],
  },
  {
    title: "Backend",
    icon: <Server className="w-6 h-6" />,
    skills: [
      { name: "Node.js", icon: <SiNodedotjs className="w-4 h-4 text-[#339933]" /> },
      { name: "Express.js", icon: <SiNodedotjs className="w-4 h-4 text-foreground" /> },
      { name: "MongoDB", icon: <SiMongodb className="w-4 h-4 text-[#47A248]" /> },
      { name: "MySQL", icon: <SiMysql className="w-4 h-4 text-[#4479A1]" /> }
    ],
  },
  {
    title: "Tools & Technologies",
    icon: <Wrench className="w-6 h-6" />,
    skills: [
      { name: "Git", icon: <FaGitAlt className="w-4 h-4 text-[#F05032]" /> },
      { name: "GitHub", icon: <SiGithub className="w-4 h-4 text-foreground" /> },
      { name: "VS Code", icon: <VscVscode className="w-4 h-4 text-[#007ACC]" /> },
      { name: "Postman", icon: <SiPostman className="w-4 h-4 text-[#FF6C37]" /> },
      { name: "Figma", icon: <SiFigma className="w-4 h-4 text-[#F24E1E]" /> },
      { name: "Firebase", icon: <SiFirebase className="w-4 h-4 text-[#FFCA28]" /> },
      { name: "Shadcn UI", icon: <Layers className="w-4 h-4 text-foreground" /> },
      { name: "Daisy UI", icon: <Palette className="w-4 h-4 text-[#5A0EF8]" /> },
      { name: "HeroUI", icon: <Component className="w-4 h-4 text-[#006FEE]" /> },
      { name: "BetterAuth", icon: <Shield className="w-4 h-4 text-[#10B981]" /> }
    ],
  },
];

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Skills() {
  return (
    <section id="skills" className="py-32 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Tech <span className="text-gradient">Stack</span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            The technologies and tools I use to build robust and scalable applications.
          </p>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={idx}
              variants={fadeUp}
              className="relative group h-full"
            >
              {/* Premium Background Glow */}
              <div className="absolute -inset-1 bg-gradient-to-br from-primary/30 to-primary/5 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none" />
              
              <div className="relative glass-card p-8 rounded-3xl h-full flex flex-col group/card">
                
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  {category.icon}
                </div>
                
                <h3 className="text-2xl font-bold mb-6 text-foreground">{category.title}</h3>
                
                <div className="flex flex-wrap gap-3 mt-auto">
                  {category.skills.map((skill) => (
                    <div 
                      key={skill.name}
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-background/50 border border-border/50 text-sm font-medium text-foreground/80 hover:text-primary hover:border-primary/50 transition-colors group/skill cursor-default"
                    >
                      <div className="opacity-70 group-hover/skill:opacity-100 transition-opacity">
                        {skill.icon}
                      </div>
                      {skill.name}
                    </div>
                  ))}
                </div>
                
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
