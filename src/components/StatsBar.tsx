"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 10, suffix: "+", label: "Apps Built" },
  { value: 3, suffix: "", label: "Live Directories" },
  { value: 100, suffix: "%", label: "AI Content" },
  { value: 10, prefix: "$", suffix: "K", label: "MRR Target" },
];

const appNames = [
  "FlowAI",
  "BrainVault",
  "FocusGuard",
  "ReflectAI",
  "QueueIQ",
  "WorkspaceAI",
  "ContractAI",
  "FitAI",
  "SnapExpense",
  "PriceLocal",
  "Recovery Roots",
  "VC Shine",
  "Evolve Agency",
  "Higgsfield AI",
];

function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  inView,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const increment = value / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const tickerItems = [...appNames, ...appNames];

  return (
    <section className="bg-dark-card border-y border-white/5">
      {/* Stats Row */}
      <div
        ref={ref}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl sm:text-5xl font-black text-electric-blue mb-2">
                <AnimatedCounter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  inView={inView}
                />
              </div>
              <div className="text-white/50 text-sm font-medium uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Ticker */}
      <div className="border-t border-white/5 py-4 overflow-hidden relative">
        <div className="flex gap-12 animate-ticker whitespace-nowrap">
          {tickerItems.map((name, i) => (
            <span
              key={i}
              className="text-white/30 text-sm font-medium uppercase tracking-widest flex-shrink-0"
            >
              ⚡ {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
