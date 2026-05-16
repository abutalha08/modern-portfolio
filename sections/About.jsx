"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { User, BookOpen, Terminal, Code2, Database, Layout } from "lucide-react";
import { SiReact, SiNodedotjs, SiMongodb, SiNextdotjs } from "react-icons/si";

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
      <motion.div style={{ opacity }} className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* LEFT SIDE: Developer Workspace UI */}
          <motion.div style={{ y: y1 }} className="w-full lg:w-1/2 relative group perspective-1000">
            
            {/* Background cinematic glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-primary/20 via-purple-500/20 to-blue-500/20 rounded-full blur-[100px] opacity-50 group-hover:opacity-80 transition-opacity duration-700 pointer-events-none" />

            {/* VS Code Style Window */}
            <div className="relative rounded-2xl overflow-hidden glass-card border border-white/10 shadow-2xl bg-[#0d1117]/80 backdrop-blur-xl transform-gpu transition-all duration-700 hover:rotate-y-[-2deg] hover:rotate-x-[2deg]">
              
              {/* Window Header */}
              <div className="flex items-center px-4 py-3 bg-white/5 border-b border-white/10">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="mx-auto flex items-center space-x-2 text-xs text-white/40 font-mono">
                  <Code2 className="w-3 h-3" />
                  <span>Developer.jsx</span>
                </div>
              </div>

              {/* Code Area */}
              <div className="p-4 sm:p-6 font-mono text-xs sm:text-sm text-white/80 overflow-x-auto">
                <div className="flex">
                  <div className="flex flex-col text-white/20 pr-4 select-none text-right">
                    {[...Array(11)].map((_, i) => <span key={i}>{i + 1}</span>)}
                  </div>
                  <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="flex-1"
                  >
                    <pre className="text-left whitespace-pre">
                      <span className="text-blue-400">const</span> <span className="text-yellow-200">Developer</span> = () <span className="text-purple-400">=&gt;</span> {"{\n"}
                      {"  "}<span className="text-blue-400">const</span> skills = [
                      {"    "}<span className="text-green-300">"React"</span>, <span className="text-green-300">"Next.js"</span>,
                      {"    "}<span className="text-green-300">"Node.js"</span>, <span className="text-green-300">"MongoDB"</span>
                      {"  "}];
                      {"\n"}
                      {"  "}<span className="text-pink-400">return</span> (
                      {"    "}&lt;<span className="text-red-400">div</span> <span className="text-blue-300">className</span>=<span className="text-green-300">"passion"</span>&gt;
                      {"      "}&lt;<span className="text-red-400">h1</span>&gt;Building scalable apps&lt;/<span className="text-red-400">h1</span>&gt;
                      {"      "}&lt;<span className="text-red-400">p</span>&gt;Clean code &amp; intuitive UI&lt;/<span className="text-red-400">p</span>&gt;
                      {"    "}&lt;/<span className="text-red-400">div</span>&gt;
                      {"  "});
                      {"\n"}
                    {"};"}
                    </pre>
                  </motion.div>
                </div>
              </div>

              {/* Terminal Panel */}
              <div className="border-t border-white/10 bg-black/60 p-4 font-mono text-xs text-white/60 relative overflow-hidden">
                <div className="flex items-center space-x-2 mb-2">
                  <Terminal className="w-4 h-4 text-white/40" />
                  <span className="text-white/40">Terminal</span>
                </div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <p><span className="text-green-400">➜</span>  <span className="text-blue-400">modern-portfolio</span> <span className="text-purple-400">git:(</span><span className="text-red-400">main</span><span className="text-purple-400">)</span> ✗ npm run dev</p>
                  <p className="mt-1">ready - started server on 0.0.0.0:3000</p>
                  <p className="text-green-400">event - compiled client and server successfully in 1250 ms</p>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="inline-block mt-1 w-2 h-4 bg-white/60 align-middle"
                  />
                </motion.div>
              </div>

            </div>

            {/* Floating Tech Badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }} 
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 md:-top-10 md:-right-10 w-16 h-16 md:w-20 md:h-20 rounded-2xl glass-card flex items-center justify-center border border-white/10 shadow-2xl backdrop-blur-md z-20"
            >
              <SiReact className="w-8 h-8 md:w-10 md:h-10 text-[#61DAFB]" />
            </motion.div>

            <motion.div 
              animate={{ y: [0, 15, 0] }} 
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-1/4 -left-8 md:-left-12 w-14 h-14 md:w-16 md:h-16 rounded-2xl glass-card flex items-center justify-center border border-white/10 shadow-2xl backdrop-blur-md z-20"
            >
              <SiNodedotjs className="w-8 h-8 text-[#339933]" />
            </motion.div>

            <motion.div 
              animate={{ y: [0, -12, 0] }} 
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -bottom-8 -left-4 md:-bottom-12 md:-left-6 w-16 h-16 md:w-20 md:h-20 rounded-2xl glass-card flex items-center justify-center border border-white/10 shadow-2xl backdrop-blur-md z-20"
            >
              <SiNextdotjs className="w-8 h-8 md:w-10 md:h-10 text-white" />
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }} 
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute bottom-1/4 -right-10 md:-right-14 w-14 h-14 md:w-16 md:h-16 rounded-2xl glass-card flex items-center justify-center border border-white/10 shadow-2xl backdrop-blur-md z-20"
            >
              <SiMongodb className="w-8 h-8 text-[#47A248]" />
            </motion.div>

            {/* Optional Mini Stats - Projects */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="absolute -bottom-10 right-4 md:-bottom-6 md:right-10 glass-card px-4 py-3 rounded-xl shadow-xl z-20 border border-white/10 backdrop-blur-md flex items-center gap-3"
            >
               <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                 <Layout className="w-5 h-5" />
               </div>
               <div>
                 <p className="text-xs text-white/50">Projects</p>
                 <p className="font-bold text-white">50+ Completed</p>
               </div>
            </motion.div>

          </motion.div>

          {/* RIGHT SIDE: Content */}
          <div className="w-full lg:w-1/2 space-y-8 z-10 mt-12 lg:mt-0">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                About <span className="text-gradient">Me</span>
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-primary to-transparent rounded-full" />
            </div>
            
            <p className="text-lg text-foreground/70 leading-relaxed font-light">
              I am a passionate Full Stack Web Developer with a strong eye for design and a drive to create performant, accessible, and beautiful web applications. 
              My journey in tech started with a curiosity about how things work on the internet, which quickly evolved into a career of building scalable solutions.
            </p>
            
            <p className="text-lg text-foreground/70 leading-relaxed font-light">
              I specialize in bridging the gap between design and engineering&mdash;ensuring that the visual aesthetic is matched by underlying code quality and robust architecture.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
              <div className="glass-card p-6 rounded-2xl flex items-start gap-4 group hover:bg-white/[0.02] transition-colors duration-300 border border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <User className="w-8 h-8 text-primary shrink-0 relative z-10" />
                <div className="relative z-10">
                  <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">Clean Code</h3>
                  <p className="text-sm text-foreground/60 mt-1">Writing maintainable, scalable, and readable architecture.</p>
                </div>
              </div>
              
              <div className="glass-card p-6 rounded-2xl flex items-start gap-4 group hover:bg-white/[0.02] transition-colors duration-300 border border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <BookOpen className="w-8 h-8 text-blue-400 shrink-0 relative z-10" />
                <div className="relative z-10">
                  <h3 className="font-semibold text-lg group-hover:text-blue-400 transition-colors">Fast Learner</h3>
                  <p className="text-sm text-foreground/60 mt-1">Always adapting to new modern web technologies.</p>
                </div>
              </div>
            </div>
            
            {/* Added Mini Stats inline for mobile/right side balance */}
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="px-4 py-2 rounded-full glass-card border border-white/5 text-sm text-foreground/70 flex items-center gap-2">
                <Database className="w-4 h-4 text-purple-400" /> Full Stack Focus
              </div>
              <div className="px-4 py-2 rounded-full glass-card border border-white/5 text-sm text-foreground/70 flex items-center gap-2">
                 <Layout className="w-4 h-4 text-pink-400" /> UI/UX Enthusiast
              </div>
            </div>

          </div>
          
        </div>
      </motion.div>
    </section>
  );
}
