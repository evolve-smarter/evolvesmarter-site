"use client";

import { motion } from "framer-motion";
import { ExternalLink, MapPin, Heart } from "lucide-react";

const directories = [
  {
    emoji: "🌿",
    name: "Recovery Roots",
    url: "recoveryroots.community",
    href: "https://recoveryroots.community",
    description:
      "The premier directory connecting people in recovery with trusted local treatment centers, sober living, and support services.",
    accent: "#22c55e",
    accentClass: "text-green-400",
    borderClass: "border-green-500/30",
    bgClass: "bg-green-500/10",
    glowClass: "hover:[box-shadow:0_0_40px_rgba(34,197,94,0.3)]",
    icon: Heart,
    stats: ["500+ Listings", "Nationwide", "Free Access"],
  },
  {
    emoji: "✨",
    name: "VC Shine Initiative",
    url: "vcshine.org",
    href: "https://vcshine.org",
    description:
      "Ventura County's go-to directory for local businesses, services, and community resources. Connecting the community.",
    accent: "#0066FF",
    accentClass: "text-electric-blue",
    borderClass: "border-electric-blue/30",
    bgClass: "bg-electric-blue/10",
    glowClass: "hover:[box-shadow:0_0_40px_rgba(0,102,255,0.3)]",
    icon: MapPin,
    stats: ["Local Business", "Ventura County", "Community Driven"],
  },
];

export default function DirectoriesSection() {
  return (
    <section id="directories" className="py-24 bg-dark-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm font-medium mb-6">
            📍 Live Community Directories
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4">
            <span className="gradient-text">Community Directories</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Purpose-built directories connecting people with the resources and
            businesses that matter most.
          </p>
        </motion.div>

        {/* Directory Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {directories.map((dir, index) => {
            const Icon = dir.icon;
            return (
              <motion.div
                key={dir.name}
                initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -6 }}
                className={`group relative rounded-3xl p-8 bg-dark-bg border ${dir.borderClass} transition-all duration-300 ${dir.glowClass}`}
              >
                {/* Gradient corner accent */}
                <div
                  className="absolute top-0 right-0 w-48 h-48 rounded-3xl opacity-10 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at top right, ${dir.accent}, transparent)`,
                  }}
                />

                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <div
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${dir.bgClass} ${dir.borderClass} border text-xs font-semibold ${dir.accentClass} mb-3`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                        Live
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-4xl">{dir.emoji}</span>
                        <div>
                          <h3 className="text-2xl font-bold text-white">
                            {dir.name}
                          </h3>
                          <p className={`text-sm ${dir.accentClass} font-medium`}>
                            {dir.url}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className={`w-12 h-12 rounded-2xl ${dir.bgClass} flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 ${dir.accentClass}`} />
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-white/60 text-base leading-relaxed mb-6">
                    {dir.description}
                  </p>

                  {/* Stats row */}
                  <div className="flex gap-3 mb-8">
                    {dir.stats.map((stat) => (
                      <span
                        key={stat}
                        className={`text-xs font-medium px-3 py-1.5 rounded-lg ${dir.bgClass} ${dir.accentClass}`}
                      >
                        {stat}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <a
                    href={dir.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 font-bold text-base ${dir.accentClass} hover:opacity-80 transition-opacity group`}
                  >
                    Visit Directory
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
