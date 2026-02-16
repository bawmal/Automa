"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What types of autonomous vehicles does AUTOMA support?",
    answer: "AUTOMA supports a wide range of autonomous vehicles including shuttles, cargo vehicles, and specialized transport solutions. We partner with leading manufacturers to ensure compatibility and safety standards are met.",
  },
  {
    question: "How long does deployment take?",
    answer: "Deployment timelines vary based on the scale and complexity of your operation. Typical pilot programs can be launched within 4-6 weeks, while full-scale deployments usually take 2-3 months including infrastructure setup and staff training.",
  },
  {
    question: "What infrastructure is required?",
    answer: "AUTOMA's platform is designed to work with existing infrastructure. Basic requirements include charging stations, 4G/5G connectivity, and designated vehicle routes. Our team assesses your site and provides a comprehensive infrastructure plan.",
  },
  {
    question: "Is the platform compliant with local regulations?",
    answer: "Yes, AUTOMA ensures full compliance with local transportation and autonomous vehicle regulations. We work closely with regulatory authorities and maintain all necessary certifications for each market we operate in.",
  },
  {
    question: "What kind of support do you provide?",
    answer: "We offer 24/7 technical support, regular maintenance, software updates, and comprehensive training for your team. Enterprise clients also get dedicated account managers and priority support.",
  },
  {
    question: "Can the platform be customized?",
    answer: "Absolutely. AUTOMA's platform is highly customizable to meet your specific needs. We can tailor features, branding, integrations, and workflows to align with your operational requirements.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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
            FAQ
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Everything you need to know
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="border-b border-border-dark"
            >
              <button
                onClick={() => toggleFAQ(i)}
                className="w-full text-left py-6 flex items-center justify-between gap-4"
              >
                <h3 className="text-xl font-semibold text-white">{faq.question}</h3>
                <motion.div
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="shrink-0"
                >
                  <ChevronDown size={20} className="text-text-secondary" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="text-text-secondary text-lg leading-relaxed pb-6">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
