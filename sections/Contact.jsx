"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Mail, MapPin, Phone, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedInput, setFocusedInput] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const contactCards = [
    { icon: <Mail className="w-5 h-5" />, title: "Email", value: "hello@example.com", href: "mailto:hello@example.com" },
    { icon: <Phone className="w-5 h-5" />, title: "Phone", value: "+1 (234) 567-890", href: "tel:+1234567890" },
    { icon: <MapPin className="w-5 h-5" />, title: "Location", value: "Dhaka, Bangladesh", href: null },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="contact" className="py-32 relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Ready to start a project or just want to say hi? Let's talk about how I can help you achieve your goals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          
          {/* Left Column: Info Cards */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <motion.h3 variants={itemVariants} className="text-3xl font-bold mb-2">Contact Information</motion.h3>
            <motion.p variants={itemVariants} className="text-foreground/70 mb-4">Fill out the form and I'll get back to you within 24 hours.</motion.p>
            
            {contactCards.map((card, i) => (
              <motion.div 
                key={i}
                variants={itemVariants}
                whileHover={{ x: 10 }}
                className="glass-card p-6 rounded-2xl flex items-center gap-6 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300 shrink-0 relative z-10">
                  {card.icon}
                </div>
                <div className="relative z-10">
                  <p className="text-sm text-foreground/60 mb-1">{card.title}</p>
                  {card.href ? (
                    <a href={card.href} className="text-lg font-medium hover:text-primary transition-colors">{card.value}</a>
                  ) : (
                    <p className="text-lg font-medium">{card.value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative group"
          >
            {/* Cinematic Background Glow */}
            <div className="absolute -inset-6 bg-gradient-to-tr from-primary via-purple-500 to-blue-500 blur-3xl rounded-[3rem] -z-10 opacity-30 group-hover:opacity-50 transition-opacity duration-700" />
            
            <div className="glass-card p-8 md:p-10 rounded-[2.5rem] relative overflow-hidden h-full">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    onSubmit={handleSubmit} 
                    className="space-y-8 h-full flex flex-col justify-center"
                  >
                    <div className="flex flex-col space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-foreground/80 pl-1">Your Name</label>
                      <div className="relative group/input">
                        <div className={`absolute -inset-0.5 bg-primary/30 blur-md rounded-xl transition-opacity duration-300 ${focusedInput === 'name' ? 'opacity-100' : 'opacity-0'}`} />
                        <input 
                          type="text" 
                          id="name" 
                          placeholder="John Doe"
                          required
                          onFocus={() => setFocusedInput('name')}
                          onBlur={() => setFocusedInput(null)}
                          className="relative w-full bg-background/50 border border-border/50 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:bg-background/80 transition-all text-foreground placeholder:text-foreground/30"
                        />
                      </div>
                    </div>
                    
                    <div className="flex flex-col space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-foreground/80 pl-1">Your Email</label>
                      <div className="relative group/input">
                        <div className={`absolute -inset-0.5 bg-primary/30 blur-md rounded-xl transition-opacity duration-300 ${focusedInput === 'email' ? 'opacity-100' : 'opacity-0'}`} />
                        <input 
                          type="email" 
                          id="email" 
                          placeholder="john@example.com"
                          required
                          onFocus={() => setFocusedInput('email')}
                          onBlur={() => setFocusedInput(null)}
                          className="relative w-full bg-background/50 border border-border/50 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:bg-background/80 transition-all text-foreground placeholder:text-foreground/30"
                        />
                      </div>
                    </div>
                    
                    <div className="flex flex-col space-y-2">
                      <label htmlFor="message" className="text-sm font-medium text-foreground/80 pl-1">Message</label>
                      <div className="relative group/input">
                        <div className={`absolute -inset-0.5 bg-primary/30 blur-md rounded-2xl transition-opacity duration-300 ${focusedInput === 'message' ? 'opacity-100' : 'opacity-0'}`} />
                        <textarea 
                          id="message" 
                          required
                          rows="4"
                          placeholder="How can I help you?"
                          onFocus={() => setFocusedInput('message')}
                          onBlur={() => setFocusedInput(null)}
                          className="relative w-full bg-background/50 border border-border/50 rounded-2xl px-4 py-3 focus:outline-none focus:border-primary focus:bg-background/80 transition-all text-foreground placeholder:text-foreground/30 resize-none"
                        />
                      </div>
                    </div>
                    
                    <div className="relative group mt-auto">
                      <div className="absolute -inset-1 bg-gradient-to-r from-primary/80 to-primary/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-60 transition duration-500" />
                      <Button 
                        type="submit" 
                        size="lg" 
                        className="relative w-full gap-2 interactive text-base rounded-2xl h-14 hover:shadow-2xl hover:shadow-primary/30 transition-transform hover:scale-[1.02] duration-300"
                      >
                        Send Message <Send className="w-5 h-5 ml-2" />
                      </Button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 20 }}
                      className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4"
                    >
                      <CheckCircle2 className="w-12 h-12" />
                    </motion.div>
                    <h3 className="text-3xl font-bold">Message Sent!</h3>
                    <p className="text-foreground/70 max-w-sm">
                      Thank you for reaching out. I will get back to you as soon as possible.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
