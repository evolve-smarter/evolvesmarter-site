"use client";

import { motion } from "framer-motion";
import { ChevronDown, Rocket, TrendingUp, MapPin } from "lucide-react";

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  delay: Math.random() * 5,
  duration: 3 + Math.random() * 4,
  size: 2 + Math.random() * 4,
}));

const statCards = [
  {
    icon: Rocket,
    value: "10 Apps",
    label: "Launching",
    delay: 0.2,
    className: "animate-float",
  },
  {
    icon: TrendingUp,
    value: "$10K MRR",
    label: "Goal",
    delay: 0.4,
    className: "animate-float-delay",
  },
  {
    icon: MapPin,
    value: "3 Directories",
    label: "Live",
    delay: 0.6,
    className: "animate-float-delay2",
  },
];

export default function Hero() {
  const handleScroll = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Animated Gradient Mesh Background */}
      <div
        className="absolute inset-0 animate-gradient-mesh"
        style={{
          background:
            "linear-gradient(135deg, #0A0A0A 0%, #001133 25%, #0A0A0A 50%, #1a0066 75%, #0A0A0A 100%)",
          backgroundSize: "300% 300%",
        }}
      />

      {/* Radial glow overlays */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-electric-blue/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-purple-900/20 blur-[80px] pointer-events-none" />

      {/* Floating particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-electric-blue/40"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,102,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,102,255,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-electric-blue/10 border border-electric-blue/30 text-electric-blue text-sm font-medium mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-electric-blue animate-pulse" />
          AI-Powered Ecosystem — Live Now
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-6xl lg:text-8xl font-black tracking-tight mb-6 leading-[1.05]"
        >
          <span className="gradient-text">The Future of</span>
          <br />
          <span className="text-white">Business is AI.</span>
          <br />
          <span
            style={{
              background: "linear-gradient(135deg, #0066FF 0%, #00ccff 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            We Build It.
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-lg sm:text-xl lg:text-2xl text-white/60 max-w-2xl mx-auto mb-10 font-light"
        >
          AI Agents. Smart Apps. Automated Revenue.{" "}
          <span className="text-white/90">All in one ecosystem.</span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0,102,255,0.5)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleScroll("apps")}
            className="px-8 py-4 rounded-xl bg-electric-blue text-white font-bold text-lg hover:bg-blue-500 transition-colors duration-200 w-full sm:w-auto"
          >
            Explore Our Apps
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleScroll("agency")}
            className="px-8 py-4 rounded-xl border border-white/30 text-white font-bold text-lg hover:border-white/60 transition-all duration-200 w-full sm:w-auto"
          >
            Work With Us
          </motion.button>
        </motion.div>

        {/* Floating Stat Cards */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.value}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: card.delay }}
                className={`glass rounded-2xl px-6 py-4 flex items-center gap-3 min-w-[180px] ${card.className}`}
              >
                <div className="w-10 h-10 rounded-xl bg-electric-blue/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-electric-blue" />
                </div>
                <div className="text-left">
                  <div className="text-white font-bold text-lg leading-tight">
                    {card.value}
                  </div>
                  <div className="text-white/50 text-sm">{card.label}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Scroll chevron */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        onClick={() => handleScroll("apps")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 hover:text-white/80 transition-colors"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </motion.button>
    </section>
  );
}
