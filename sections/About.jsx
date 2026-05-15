"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { User, Award, BookOpen } from "lucide-react";

export function About() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="about" ref={sectionRef} className="py-32 relative overflow-hidden">
      <motion.div style={{ opacity }} className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          <motion.div style={{ y: y1 }} className="w-full md:w-1/2 relative group">
            
            {/* Cinematic Background Glow on Hover */}
            <div className="absolute -inset-6 bg-gradient-to-tr from-primary via-purple-500 to-blue-500 rounded-[3rem] blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-700" />

            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden glass-card p-4 transition-transform duration-700 ease-in-out">
              <div className="w-full h-full bg-primary/10 rounded-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent z-10 mix-blend-overlay pointer-events-none" />
                <Image 
                  src="/portrait.png" 
                  alt="Professional Portrait" 
                  fill 
                  className="object-cover rounded-2xl filter contrast-125 saturate-150 transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>
            
            <div className="absolute -bottom-8 -right-8 glass-card p-6 rounded-2xl shadow-xl hidden md:block z-20 group-hover:-translate-y-2 transition-transform duration-500">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-foreground/60">Experience</p>
                  <p className="font-bold text-xl text-gradient">3+ Years</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="w-full md:w-1/2 space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                About <span className="text-gradient">Me</span>
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-primary to-transparent rounded-full" />
            </div>
            
            <p className="text-lg text-foreground/70 leading-relaxed">
              I am a passionate Full Stack Web Developer with a strong eye for design and a drive to create performant, accessible, and beautiful web applications. 
              My journey in tech started with a curiosity about how things work on the internet, which quickly evolved into a career of building scalable solutions.
            </p>
            
            <p className="text-lg text-foreground/70 leading-relaxed">
              I specialize in bridging the gap between design and engineering—ensuring that the visual aesthetic is matched by underlying code quality and robust architecture.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="glass-card p-6 rounded-2xl flex items-start gap-4 hover:-translate-y-1 transition-transform duration-300">
                <User className="w-8 h-8 text-primary shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg">Clean Code</h3>
                  <p className="text-sm text-foreground/60 mt-1">Writing maintainable, scalable, and readable code.</p>
                </div>
              </div>
              <div className="glass-card p-6 rounded-2xl flex items-start gap-4 hover:-translate-y-1 transition-transform duration-300">
                <BookOpen className="w-8 h-8 text-blue-500 shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg">Fast Learner</h3>
                  <p className="text-sm text-foreground/60 mt-1">Always adapting to new modern technologies.</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </motion.div>
    </section>
  );
}
