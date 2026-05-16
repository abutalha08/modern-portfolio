"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ArrowRight, Download, Code2, Database, Layout } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Typewriter } from "@/components/Typewriter";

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
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50, damping: 10 } },
};

const floatingAnimation = {
  y: ["-10px", "10px"],
  transition: {
    y: {
      duration: 2,
      repeat: Infinity,
      repeatType: "reverse",
      ease: "easeInOut",
    },
  },
};

export function Hero() {
  const bgRef = useRef(null);

  useEffect(() => {
    // Parallax background effect with GSAP
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 20;
      const y = (clientY / window.innerHeight - 0.5) * 20;
      
      gsap.to(bgRef.current, {
        x: x,
        y: y,
        ease: "power2.out",
        duration: 1,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Gradient Background */}
      <div 
        ref={bgRef}
        className="absolute inset-[-10%] z-0 opacity-30 dark:opacity-20 pointer-events-none"
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full mix-blend-multiply filter blur-[128px] animate-gradient" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-[128px] animate-gradient" style={{ animationDelay: "2s" }} />
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-[128px] animate-gradient" style={{ animationDelay: "4s" }} />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-6"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-block py-1 px-3 rounded-full glass text-sm font-medium text-primary mb-4">
                Available for new opportunities
              </span>
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]">
              Hi, I&apos;m <span className="text-gradient">Md. Abu Talha Taufique</span>
            </motion.h1>
            
            <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl text-foreground/80 font-medium min-h-[40px] flex items-center">
              <Typewriter texts={[
                "MERN Stack Developer", 
                "Full Stack Engineer", 
                "UI/UX Enthusiast", 
                "Frontend Focused Developer"
              ]} />
            </motion.h2>
            
            <motion.p variants={fadeUp} className="text-lg text-foreground/60 max-w-lg">
              I craft premium, cinematic, and robust web experiences using modern technologies like Next.js, React, Node.js, and MongoDB. Let&apos;s build something extraordinary together.
            </motion.p>
            
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mt-4">
              <div className="relative group inline-block">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-primary/50 rounded-full blur-xl opacity-0 group-hover:opacity-60 transition duration-500" />
                <Button size="lg" className="relative rounded-full gap-2 interactive text-base px-8 hover:scale-105 transition-transform duration-300">
                  View Work <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
              <div className="relative group inline-block">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-primary/20 rounded-full blur-xl opacity-0 group-hover:opacity-40 transition duration-500" />
                <a 
                href="/resume.pdf" 
                download="Md_Abu_Talha_Taufique_CV.pdf"
                className={`relative ${buttonVariants({ variant: "outline", size: "lg" })} rounded-full glass gap-2 interactive text-base px-8 hover:scale-105 transition-all duration-300`}
              >
                Download CV <Download className="w-4 h-4" />
              </a>
              </div>
            </motion.div>
            
            {/* Mobile Social Links */}
            <motion.div variants={fadeUp} className="flex gap-4 mt-6 xl:hidden">
               <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors text-foreground/60"><svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></a>
               <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors text-foreground/60"><svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg></a>
               <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors text-foreground/60"><svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg></a>
            </motion.div>
          </motion.div>

          {/* Visual Elements */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: "spring", delay: 0.2 }}
            className="relative lg:ml-auto w-full max-w-md aspect-square"
          >
            {/* Glowing Profile Card */}
            <div className="absolute inset-0 glass rounded-3xl overflow-hidden shadow-2xl border border-white/20 group interactive cursor-none">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent z-10 opacity-50 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none mix-blend-overlay" />
              <div className="w-full h-full relative bg-card/50">
                <Image 
                  src="/Formal_image.png"
                  alt="Md. Abu Talha Taufique"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>

            {/* Floating Tech Icons */}
            <motion.div 
              animate={floatingAnimation}
              className="absolute -top-6 -left-6 w-16 h-16 glass rounded-2xl flex items-center justify-center text-blue-500 shadow-xl"
            >
              <Layout className="w-8 h-8" />
            </motion.div>
            
            <motion.div 
              animate={floatingAnimation}
              style={{ animationDelay: "1s" }}
              className="absolute top-1/4 -right-8 w-20 h-20 glass rounded-2xl flex items-center justify-center text-yellow-500 shadow-xl"
            >
              <Code2 className="w-10 h-10" />
            </motion.div>
            
            <motion.div 
              animate={floatingAnimation}
              style={{ animationDelay: "2s" }}
              className="absolute -bottom-4 left-1/4 w-14 h-14 glass rounded-xl flex items-center justify-center text-green-500 shadow-xl"
            >
              <Database className="w-7 h-7" />
            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
