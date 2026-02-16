"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const benefits = [
  "Predictable routes",
  "Immediate demand",
  "Faster regulatory approval",
  "Ideal deployment conditions",
];

export default function InitialMarket() {
  return (
    <section className="py-20 md:py-28 bg-dark border-t border-border-dark">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-primary text-base font-semibold tracking-wider uppercase mb-4">
              Initial Market
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6">
              Deploying <span className="text-primary">Self-Driving</span> Vehicles at Airports &amp; Campuses
            </h2>
            <p className="text-text-secondary text-xl leading-relaxed mb-8">
              Our initial deployments target controlled environments where
              autonomous vehicles can operate safely and deliver immediate value.
            </p>
            <ul className="space-y-4">
              {benefits.map((benefit, i) => (
                <motion.li
                  key={benefit}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center shrink-0">
                    <Check size={12} className="text-dark" />
                  </div>
                  <span className="text-white text-xl font-medium">{benefit}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right — Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div
              className="aspect-[4/3] rounded-2xl bg-cover bg-center"
              style={{
                backgroundImage: `url("https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=800&q=80&auto=format")`,
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
