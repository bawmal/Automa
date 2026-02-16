"use client";

import { motion } from "framer-motion";

export default function VisionSection() {
  return (
    <section id="vision" className="relative overflow-hidden">
      {/* Full-width background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url("https://images.pexels.com/photos/3862130/pexels-photo-3862130.jpeg?auto=compress&cs=tinysrgb&w=1920&fit=max")`,
        }}
      />
      <div className="absolute inset-0 bg-dark/80" />

      <div className="relative z-10 py-24 md:py-36">
        <div className="mx-auto max-w-[1400px] px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-[900px] mx-auto"
          >
            <p className="text-primary text-base font-semibold tracking-wider uppercase mb-4">
              Our Vision
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white tracking-tight mb-8 leading-tight">
              Building the Operational Platform for{" "}
              <span className="text-primary">Self-Driving</span> Mobility
              Across Africa
            </h2>
            <p className="text-white/70 text-xl leading-relaxed mb-6">
              AUTOMA envisions a future where autonomous vehicles are seamlessly
              integrated into Africa&apos;s transportation fabric — making
              mobility safer, more accessible, and sustainable for everyone.
            </p>
            <p className="text-white/70 text-xl leading-relaxed">
              Together, we&apos;ll break barriers and unlock Africa&apos;s
              potential, turning every milestone into a victory through
              technology and partnership.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
