"use client";

import { motion } from "framer-motion";

const problems = [
  {
    number: "01",
    title: "Massive Unmet Mobility Demand",
    description:
      "Millions of people across Africa lack access to safe, reliable, and affordable transportation options for daily commutes.",
  },
  {
    number: "02",
    title: "Limited Scalable Transport Infrastructure",
    description:
      "Existing transport systems are fragmented, aging, and unable to keep pace with rapid urbanization and population growth.",
  },
  {
    number: "03",
    title: "Autonomous Vehicle Deployment Gap",
    description:
      "While autonomous technology matures globally, Africa lacks the operational platforms needed to deploy and manage AV fleets.",
  },
];

export default function ProblemSection() {
  return (
    <section className="bg-dark">
      {/* Full-width image banner */}
      <div className="relative w-full h-[40vh] min-h-[300px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url("https://images.pexels.com/photos/8608890/pexels-photo-8608890.jpeg?auto=compress&cs=tinysrgb&w=1920&fit=max")`,
          }}
        />
        <div className="absolute inset-0 bg-dark/60" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center px-6"
          >
            <p className="text-primary text-base font-semibold tracking-wider uppercase mb-4">
              The Challenge
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight max-w-[800px]">
              Africa faces a convergence of mobility challenges
            </h2>
          </motion.div>
        </div>
      </div>

      {/* Cards */}
      <div className="py-16 md:py-20">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {problems.map((problem, i) => (
              <motion.div
                key={problem.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-dark-card rounded-2xl p-10 border border-border-dark hover:border-primary/30 transition-colors duration-300"
              >
                <span className="text-primary text-lg font-semibold mb-5 block">
                  {problem.number}
                </span>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {problem.title}
                </h3>
                <p className="text-lg text-text-secondary leading-relaxed">
                  {problem.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
