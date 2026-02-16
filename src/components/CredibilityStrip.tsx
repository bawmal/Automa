"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "L4", label: "Self-Driving Autonomy" },
  { value: "50+", label: "Airports Targeted" },
  { value: "15", label: "Countries" },
  { value: "100%", label: "Electric & Autonomous" },
];

export default function CredibilityStrip() {
  return (
    <section className="bg-dark py-16 border-t border-border-dark">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-5xl sm:text-6xl font-bold text-primary mb-3">
                {stat.value}
              </div>
              <div className="text-lg text-text-secondary">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
