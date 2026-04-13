"use client";

import { motion } from "framer-motion";
import { Check, Zap, Bot, Globe, Settings } from "lucide-react";

const services = [
  {
    icon: Bot,
    emoji: "🤖",
    title: "AI Voice & Chat Agents",
    description:
      "24/7 AI agents that qualify leads and book appointments automatically — no human required.",
    features: [
      "Inbound & outbound calling",
      "Lead qualification AI",
      "Appointment booking automation",
      "CRM integration",
      "Multi-channel support",
    ],
  },
  {
    icon: Globe,
    emoji: "🌐",
    title: "Smart Websites",
    description:
      "AI-powered websites that convert visitors into customers for local businesses — designed to perform.",
    features: [
      "Conversion-optimized design",
      "AI chatbot integration",
      "SEO-optimized content",
      "Mobile-first responsive",
      "Analytics & reporting",
    ],
  },
  {
    icon: Settings,
    emoji: "⚙️",
    title: "Automation & Workflows",
    description:
      "End-to-end automation that replaces entire teams and runs 24/7 so you can focus on growth.",
    features: [
      "Custom workflow design",
      "Tool & API integration",
      "Automated follow-up sequences",
      "Report generation",
      "Process documentation",
    ],
  },
];

export default function AgencySection() {
  return (
    <section id="agency" className="py-24 bg-dark-bg dot-pattern relative">
      {/* Gradient overlay on dot pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/80 via-transparent to-dark-bg/80 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-electric-blue/10 border border-electric-blue/30 text-electric-blue text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            Done-For-You AI Services
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4">
            <span className="gradient-text">Evolve Agency</span>
            <span className="text-white"> ⚡</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            We build, deploy, and manage AI systems for local businesses —
            turning manual operations into automated revenue machines.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -6 }}
                className="group rounded-3xl p-8 bg-dark-card border border-white/8 hover:border-electric-blue/30 transition-all duration-300 hover:[box-shadow:0_0_30px_rgba(0,102,255,0.2)]"
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-electric-blue/20 flex items-center justify-center mb-6 group-hover:bg-electric-blue/30 transition-colors">
                  <Icon className="w-7 h-7 text-electric-blue" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3">
                  {service.emoji} {service.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Feature list */}
                <ul className="space-y-2.5">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-electric-blue/20 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-electric-blue" />
                      </div>
                      <span className="text-white/60 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-block rounded-3xl bg-dark-card border border-white/8 p-8 sm:p-12 max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-black text-white mb-3">
              Ready to Automate Your Business?
            </h3>
            <p className="text-white/50 mb-8">
              Book a free strategy call and we&apos;ll map out exactly how AI
              can transform your operations within 30 days.
            </p>
            <motion.a
              href="mailto:hello@evolvesmarter.io"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255,215,0,0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-10 py-4 rounded-xl bg-gold text-black font-black text-lg hover:bg-yellow-400 transition-colors duration-200"
            >
              <Zap className="w-5 h-5" />
              Book a Free Strategy Call
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
