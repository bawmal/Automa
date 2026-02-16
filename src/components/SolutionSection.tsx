"use client";

import { motion } from "framer-motion";
import { Factory, Car, Building2, Users, ArrowDown } from "lucide-react";

const players = [
  { icon: Factory, label: "AV Manufacturers", sub: "Global OEMs & Tech Partners" },
  { icon: Car, label: "AUTOMA Platform", sub: "Fleet Ops · Payments · Maintenance", highlight: true },
  { icon: Building2, label: "Facilities", sub: "Airports · Campuses · Logistics Hubs" },
  { icon: Users, label: "Vehicle Owners", sub: "Operators · Investors · Partners" },
];

export default function SolutionSection() {
  return (
    <section className="py-20 md:py-28 bg-dark border-t border-border-dark">
      <div className="mx-auto max-w-[1400px] px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-primary text-base font-semibold tracking-wider uppercase mb-4">
            The Solution
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6 max-w-[900px] mx-auto">
            We bridge the gap between <span className="text-primary">self-driving</span> vehicle manufacturers and African markets.
          </h2>
          <p className="text-text-secondary text-xl leading-relaxed max-w-[700px] mx-auto">
            AUTOMA provides an end-to-end operational platform that connects
            autonomous vehicle manufacturers with facilities, infrastructure
            operators, and vehicle owners across Africa.
          </p>
        </motion.div>

        {/* Architecture diagram */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-0"
        >
          {players.map((player, i) => (
            <div key={player.label} className="flex flex-col items-center">
              {/* Node */}
              <div
                className={`relative w-full max-w-[500px] rounded-2xl p-8 border text-center transition-colors duration-300 ${
                  player.highlight
                    ? "bg-primary/10 border-primary"
                    : "bg-dark-card border-border-dark hover:border-primary/30"
                }`}
              >
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4 ${
                    player.highlight ? "bg-primary" : "bg-primary/10"
                  }`}
                >
                  <player.icon
                    size={28}
                    className={player.highlight ? "text-dark" : "text-primary"}
                  />
                </div>
                <h3
                  className={`text-2xl font-bold mb-2 ${
                    player.highlight ? "text-primary" : "text-white"
                  }`}
                >
                  {player.label}
                </h3>
                <p className="text-text-secondary text-lg">{player.sub}</p>
              </div>

              {/* Connector arrow */}
              {i < players.length - 1 && (
                <div className="flex flex-col items-center py-3">
                  <div className="w-px h-6 bg-border-dark" />
                  <ArrowDown size={20} className="text-primary" />
                  <div className="w-px h-6 bg-border-dark" />
                </div>
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
