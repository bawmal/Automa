"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Send } from "lucide-react";

export default function CTASection() {
  const [formType, setFormType] = useState<"partner" | "deck">("partner");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-dark border-t border-border-dark">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-primary text-base font-semibold tracking-wider uppercase mb-4">
              Get Started
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6">
              Ready to Deploy{" "}
              <span className="text-primary">Self-Driving</span> Vehicles in
              Africa?
            </h2>
            <p className="text-text-secondary text-xl leading-relaxed mb-8">
              Whether you&apos;re an AV manufacturer, airport operator, campus
              manager, or investor — we&apos;d love to hear from you.
            </p>

            {/* Toggle buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setFormType("partner")}
                className={`h-12 px-6 rounded-full text-base font-semibold transition-all duration-200 ${
                  formType === "partner"
                    ? "bg-primary text-dark"
                    : "border border-border-dark text-text-secondary hover:text-white"
                }`}
              >
                Partner With AUTOMA
              </button>
              <button
                onClick={() => setFormType("deck")}
                className={`h-12 px-6 rounded-full text-base font-semibold transition-all duration-200 ${
                  formType === "deck"
                    ? "bg-primary text-dark"
                    : "border border-border-dark text-text-secondary hover:text-white"
                }`}
              >
                Request Investor Deck
              </button>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-dark-card rounded-2xl border border-border-dark p-10">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Send size={28} className="text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Thank you!
                  </h3>
                  <p className="text-text-secondary text-lg">
                    We&apos;ll be in touch shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {formType === "partner"
                      ? "Partner With AUTOMA"
                      : "Request Investor Deck"}
                  </h3>
                  <p className="text-text-secondary text-base mb-6">
                    {formType === "partner"
                      ? "Tell us about your organization and how we can work together."
                      : "Get our latest investor deck with market data and projections."}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="First Name"
                      required
                      className="w-full h-12 px-4 rounded-xl bg-dark border border-border-dark text-white text-base placeholder:text-text-secondary focus:border-primary focus:outline-none transition-colors"
                    />
                    <input
                      type="text"
                      placeholder="Last Name"
                      required
                      className="w-full h-12 px-4 rounded-xl bg-dark border border-border-dark text-white text-base placeholder:text-text-secondary focus:border-primary focus:outline-none transition-colors"
                    />
                  </div>

                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    className="w-full h-12 px-4 rounded-xl bg-dark border border-border-dark text-white text-base placeholder:text-text-secondary focus:border-primary focus:outline-none transition-colors"
                  />

                  <input
                    type="text"
                    placeholder="Company / Organization"
                    required
                    className="w-full h-12 px-4 rounded-xl bg-dark border border-border-dark text-white text-base placeholder:text-text-secondary focus:border-primary focus:outline-none transition-colors"
                  />

                  {formType === "partner" && (
                    <select
                      required
                      className="w-full h-12 px-4 rounded-xl bg-dark border border-border-dark text-text-secondary text-base focus:border-primary focus:outline-none transition-colors appearance-none"
                    >
                      <option value="">Select Partner Type</option>
                      <option value="manufacturer">AV Manufacturer</option>
                      <option value="airport">Airport Operator</option>
                      <option value="campus">Campus / Facility</option>
                      <option value="investor">Investor</option>
                      <option value="government">Government / Regulator</option>
                      <option value="other">Other</option>
                    </select>
                  )}

                  {formType === "partner" && (
                    <textarea
                      placeholder="Tell us about your interest..."
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl bg-dark border border-border-dark text-white text-base placeholder:text-text-secondary focus:border-primary focus:outline-none transition-colors resize-none"
                    />
                  )}

                  <button
                    type="submit"
                    className="group w-full h-14 rounded-xl bg-primary text-dark text-base font-bold flex items-center justify-center gap-2 hover:brightness-110 transition-all duration-200"
                  >
                    {formType === "partner" ? "Submit Partnership Inquiry" : "Request Deck"}
                    <ArrowRight
                      size={18}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
