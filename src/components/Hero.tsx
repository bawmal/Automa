"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative bg-dark pt-[72px]">
      {/* Full-screen hero with image background and text inside */}
      <div className="relative w-full min-h-[100vh] flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1920&q=80&auto=format")`,
          }}
        />
        <div className="absolute inset-0 bg-dark/60" />

        {/* Text content inside the image */}
        <div className="relative z-10 mx-auto max-w-[1100px] px-6 text-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-6"
          >
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-primary text-base font-semibold tracking-wider uppercase">
              Self-Driving Technology
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-[80px] font-bold text-white leading-[1.05] tracking-tight mb-8"
          >
            The Future of{" "}
            <span className="text-primary">Self-Driving</span>{" "}
            Mobility in Africa
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white/70 text-xl max-w-[650px] mx-auto mb-12 leading-relaxed"
          >
            We deploy and operate autonomous, self-driving electric vehicles across airports, campuses, and logistics hubs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 h-14 px-10 text-base font-semibold text-dark bg-primary rounded-full hover:brightness-110 transition-all duration-200"
            >
              Partner With AUTOMA
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 h-14 px-10 text-base font-semibold text-white border border-white/20 rounded-full hover:bg-white/10 transition-all duration-200"
            >
              Request Investor Deck
            </a>
          </motion.div>

          {/* Self-driving feature badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            {["L4 Autonomous", "Zero Emissions", "24/7 Operation", "AI-Powered"].map((badge) => (
              <span
                key={badge}
                className="px-4 py-2 text-sm font-medium text-white/80 bg-white/10 border border-white/20 rounded-full"
              >
                {badge}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
