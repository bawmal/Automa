"use client";

import { motion } from "framer-motion";
import { Gauge, Users, CreditCard, Building2 } from "lucide-react";

const features = [
  {
    icon: Gauge,
    title: "Fleet Operations",
    description:
      "Real-time fleet monitoring, route optimization, and predictive maintenance for autonomous vehicle fleets.",
  },
  {
    icon: Users,
    title: "Owner Platform",
    description:
      "Transparent dashboard for vehicle owners to track performance, earnings, and fleet utilization metrics.",
  },
  {
    icon: CreditCard,
    title: "Payment Infrastructure",
    description:
      "Integrated payment systems supporting mobile money, cards, and digital wallets across African markets.",
  },
  {
    icon: Building2,
    title: "Deployment Infrastructure",
    description:
      "End-to-end deployment support including charging stations, maintenance hubs, and regulatory compliance.",
  },
];

export default function PlatformSection() {
  return (
    <section id="platform" className="py-20 md:py-28 bg-dark border-t border-border-dark">
      <div className="mx-auto max-w-[1400px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-primary text-base font-semibold tracking-wider uppercase mb-4">
            Platform
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4">
            The <span className="text-primary">Self-Driving</span> Fleet Platform
          </h2>
          <p className="text-text-secondary text-xl max-w-2xl mx-auto">
            A comprehensive technology stack purpose-built for autonomous
            vehicle operations in Africa.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-dark-card rounded-2xl p-10 border border-border-dark hover:border-primary/30 transition-colors duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <feature.icon size={24} className="text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                {feature.title}
              </h3>
              <p className="text-lg text-text-secondary leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
