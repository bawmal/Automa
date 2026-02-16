"use client";

import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Partner",
    description:
      "AUTOMA partners with autonomous vehicle manufacturers to source and certify vehicles for African markets.",
    image: "https://images.pexels.com/photos/9799999/pexels-photo-9799999.jpeg?auto=compress&cs=tinysrgb&w=800&fit=max",
  },
  {
    step: "02",
    title: "Deploy",
    description:
      "Vehicles are deployed at airports, campuses, and controlled facilities with full infrastructure support.",
    image: "https://images.pexels.com/photos/2026324/pexels-photo-2026324.jpeg?auto=compress&cs=tinysrgb&w=800&fit=max",
  },
  {
    step: "03",
    title: "Operate",
    description:
      "AUTOMA operates fleets end-to-end, providing platform infrastructure, maintenance, and payment systems.",
    image: "https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=800&fit=max",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 md:py-28 bg-dark border-t border-border-dark">
      <div className="mx-auto max-w-[1400px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-primary text-base font-semibold tracking-wider uppercase mb-4">
            Process
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            How <span className="text-primary">Self-Driving</span> Deployment Works
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-dark-card rounded-2xl border border-border-dark hover:border-primary/30 transition-colors duration-300 overflow-hidden"
            >
              <div
                className="h-48 bg-cover bg-center"
                style={{ backgroundImage: `url("${item.image}")` }}
              />
              <div className="p-10">
                <span className="text-primary text-lg font-semibold mb-5 block">
                  {item.step}
                </span>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {item.title}
                </h3>
                <p className="text-lg text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
