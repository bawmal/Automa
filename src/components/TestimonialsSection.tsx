"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Airport Operations Director",
    company: "Nairobi International Airport",
    content: "AUTOMA's autonomous shuttle fleet has transformed our ground transportation. Passenger satisfaction has increased by 40%, and operational costs have decreased significantly.",
    rating: 5,
  },
  {
    name: "Michael Okonkwo",
    role: "Campus Facilities Manager",
    company: "University of Lagos",
    content: "The integration was seamless, and the platform provides incredible insights. Our students love the convenience, and we've reduced traffic congestion on campus.",
    rating: 5,
  },
  {
    name: "Fatima Al-Jamil",
    role: "Logistics Director",
    company: "Cairo Logistics Hub",
    content: "AUTOMA's platform has revolutionized our cargo handling. The autonomous vehicles work 24/7, improving efficiency and safety across our operations.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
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
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Trusted by Leading Organizations
          </h2>
          <p className="text-lg text-gray-text max-w-2xl mx-auto">
            Hear from our partners about how AUTOMA is transforming mobility across Africa.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <Star key={j} size={16} className="text-accent fill-current" />
                ))}
              </div>

              <blockquote className="text-gray-text leading-relaxed mb-6">
                "{testimonial.content}"
              </blockquote>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-gray-text">{testimonial.role}</div>
                  <div className="text-sm text-primary">{testimonial.company}</div>
                </div>
              </div>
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
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-lg border border-black/5">
            <Quote size={20} className="text-primary" />
            <span className="font-medium text-foreground">
              Join 50+ organizations already using AUTOMA
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
