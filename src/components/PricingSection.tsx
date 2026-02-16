"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight, Star } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "Contact us",
    description: "Perfect for small facilities and pilot programs",
    features: [
      "Up to 5 autonomous vehicles",
      "Basic fleet monitoring",
      "Standard maintenance support",
      "Monthly performance reports",
      "Email support",
    ],
    highlighted: false,
  },
  {
    name: "Professional",
    price: "Custom pricing",
    description: "Ideal for airports and medium-sized operations",
    features: [
      "Up to 50 autonomous vehicles",
      "Advanced fleet analytics",
      "Priority maintenance support",
      "Real-time route optimization",
      "Dedicated account manager",
      "API access",
      "Custom branding options",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Enterprise pricing",
    description: "For large-scale operations and multiple locations",
    features: [
      "Unlimited autonomous vehicles",
      "Full platform customization",
      "White-label solutions",
      "On-premise deployment option",
      "24/7 premium support",
      "Advanced analytics & insights",
      "Custom integrations",
      "Training & onboarding",
    ],
    highlighted: false,
  },
];

export default function PricingSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold tracking-wider uppercase bg-primary/10 text-primary rounded-full mb-4">
            Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Flexible Solutions for Every Scale
          </h2>
          <p className="text-lg text-gray-text max-w-2xl mx-auto">
            Choose the perfect plan for your autonomous vehicle deployment needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl p-8 transition-all duration-300 ${
                plan.highlighted
                  ? "bg-primary text-white shadow-2xl scale-105"
                  : "bg-white border border-black/5 hover:shadow-xl"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="flex items-center gap-1 px-3 py-1 bg-accent text-dark rounded-full text-xs font-semibold">
                    <Star size={12} />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className={`text-xl font-bold mb-2 ${plan.highlighted ? "text-white" : "text-foreground"}`}>
                  {plan.name}
                </h3>
                <div className={`text-3xl font-bold mb-2 ${plan.highlighted ? "text-white" : "text-primary"}`}>
                  {plan.price}
                </div>
                <p className={`text-sm ${plan.highlighted ? "text-white/80" : "text-gray-text"}`}>
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <Check
                      size={20}
                      className={`mt-0.5 shrink-0 ${
                        plan.highlighted ? "text-accent" : "text-primary"
                      }`}
                    />
                    <span className={`text-sm ${plan.highlighted ? "text-white/90" : "text-gray-text"}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <motion.a
                href="#contact"
                className={`w-full inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full font-medium transition-all duration-300 ${
                  plan.highlighted
                    ? "bg-white text-primary hover:bg-white/90"
                    : "bg-primary text-white hover:bg-primary-dark"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Get Started
                <ArrowRight size={16} />
              </motion.a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-gray-text mb-4">
            Need a custom solution? We can tailor our platform to your specific requirements.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
          >
            Contact our sales team
            <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
