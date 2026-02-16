"use client";

import { motion } from "framer-motion";
import { Factory, Building, TrendingUp } from "lucide-react";

const partners = [
  {
    icon: Factory,
    title: "Autonomous Vehicle Manufacturers",
    description:
      "We partner with leading AV manufacturers to bring certified, road-ready autonomous vehicles to African markets.",
  },
  {
    icon: Building,
    title: "Infrastructure Operators",
    description:
      "Airports, campuses, and logistics hubs that provide the controlled environments for initial AV deployments.",
  },
  {
    icon: TrendingUp,
    title: "Investors",
    description:
      "Strategic and financial investors who share our vision of transforming mobility across the African continent.",
  },
];

export default function PartnersSection() {
  return (
    <section id="partners" className="py-20 md:py-28 bg-dark border-t border-border-dark">
      <div className="mx-auto max-w-[1400px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-primary text-base font-semibold tracking-wider uppercase mb-4">
            Ecosystem
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4">
            Our Partners
          </h2>
          <p className="text-text-secondary text-xl max-w-2xl mx-auto">
            Building the autonomous mobility ecosystem requires collaboration
            across the value chain.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {partners.map((partner, i) => (
            <motion.div
              key={partner.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-dark-card rounded-2xl p-10 text-center border border-border-dark hover:border-primary/30 transition-colors duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <partner.icon size={28} className="text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                {partner.title}
              </h3>
              <p className="text-lg text-text-secondary leading-relaxed">
                {partner.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
