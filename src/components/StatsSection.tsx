"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, Users, MapPin, Zap } from "lucide-react";

const stats = [
  {
    icon: TrendingUp,
    value: "50+",
    label: "Airports Targeted",
    description: "Strategic deployment locations across Africa",
  },
  {
    icon: Users,
    value: "1M+",
    label: "Riders by 2030",
    description: "Projected users across our network",
  },
  {
    icon: MapPin,
    value: "15",
    label: "Countries",
    description: "Expansion roadmap for African markets",
  },
  {
    icon: Zap,
    value: "100%",
    label: "Electric Fleet",
    description: "Zero-emission autonomous vehicles",
  },
];

export default function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 md:py-28 bg-muted">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold tracking-wider uppercase bg-primary/10 text-primary rounded-full mb-4">
            Impact
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Our Growing Impact
          </h2>
          <p className="text-lg text-gray-text max-w-2xl mx-auto">
            Building the future of autonomous mobility across Africa with measurable results.
          </p>
        </motion.div>

        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center group"
            >
              <div className="w-16 h-16 rounded-2xl bg-white border border-black/5 flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg transition-shadow">
                <stat.icon size={32} className="text-primary" />
              </div>
              
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.5, 
                  delay: i * 0.1 + 0.3,
                  type: "spring",
                  stiffness: 200
                }}
                className="text-4xl sm:text-5xl font-bold text-foreground mb-2"
              >
                {stat.value}
              </motion.div>
              
              <h3 className="text-lg font-semibold mb-2">{stat.label}</h3>
              <p className="text-sm text-gray-text leading-relaxed">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
