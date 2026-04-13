"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface App {
  emoji: string;
  name: string;
  tagline: string;
  url: string;
  status: "Live" | "Coming Soon";
  span?: "large";
}

const apps: App[] = [
  {
    emoji: "🤖",
    name: "FlowAI",
    tagline: "AI Multitask Assistant",
    url: "https://flowai.app",
    status: "Coming Soon",
    span: "large",
  },
  {
    emoji: "🧠",
    name: "BrainVault",
    tagline: "Knowledge Base Organizer",
    url: "https://brainvault.app",
    status: "Coming Soon",
    span: "large",
  },
  {
    emoji: "🛡️",
    name: "FocusGuard",
    tagline: "Mindful Browsing",
    url: "https://focusguard.app",
    status: "Coming Soon",
  },
  {
    emoji: "📔",
    name: "ReflectAI",
    tagline: "Daily AI Journal",
    url: "https://reflectai.app",
    status: "Coming Soon",
  },
  {
    emoji: "📋",
    name: "QueueIQ",
    tagline: "Content Manager",
    url: "https://queueiq.app",
    status: "Coming Soon",
  },
  {
    emoji: "💼",
    name: "WorkspaceAI",
    tagline: "Workspace Organizer",
    url: "https://workspaceai.app",
    status: "Coming Soon",
  },
  {
    emoji: "📄",
    name: "ContractAI",
    tagline: "Smart Contracts",
    url: "https://contractai.app",
    status: "Coming Soon",
  },
  {
    emoji: "💪",
    name: "FitAI",
    tagline: "AI Fitness Coach",
    url: "https://fitai.coach",
    status: "Coming Soon",
  },
  {
    emoji: "📸",
    name: "SnapExpense",
    tagline: "Receipt Scanner",
    url: "https://snapexpense.app",
    status: "Coming Soon",
  },
  {
    emoji: "📍",
    name: "PriceLocal",
    tagline: "Service Comparison",
    url: "https://pricelocal.ai",
    status: "Coming Soon",
  },
];

function AppCard({ app, index }: { app: App; index: number }) {
  const isLarge = app.span === "large";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      whileHover={{ y: -8 }}
      className={`group relative rounded-2xl p-6 bg-dark-card border border-white/8 cursor-pointer
        transition-all duration-300 hover:border-electric-blue/40
        hover:[box-shadow:0_0_30px_rgba(0,102,255,0.4)]
        ${isLarge ? "col-span-1 md:col-span-2 lg:col-span-1" : ""}`}
      style={{ gridColumn: isLarge ? "span 2" : "span 1" }}
    >
      {/* Gradient border on hover */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: "linear-gradient(135deg, rgba(0,102,255,0.1), transparent)",
        }}
      />

      <div className="relative z-10">
        {/* Top row */}
        <div className="flex items-start justify-between mb-4">
          <div
            className={`rounded-2xl bg-white/5 flex items-center justify-center font-bold
              ${isLarge ? "w-16 h-16 text-3xl" : "w-12 h-12 text-2xl"}`}
          >
            {app.emoji}
          </div>
          <span
            className={`text-xs font-semibold px-3 py-1 rounded-full ${
              app.status === "Live"
                ? "bg-green-500/20 text-green-400 border border-green-500/30"
                : "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
            }`}
          >
            {app.status}
          </span>
        </div>

        {/* Info */}
        <h3 className={`font-bold text-white mb-1 ${isLarge ? "text-xl" : "text-lg"}`}>
          {app.name}
        </h3>
        <p className="text-white/50 text-sm mb-4">{app.tagline}</p>

        {/* Link */}
        <a
          href={app.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-electric-blue text-sm font-medium hover:text-blue-300 transition-colors"
          onClick={(e) => e.stopPropagation()}
        >
          {app.url.replace("https://", "")}
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </motion.div>
  );
}

export default function AppsSection() {
  return (
    <section id="apps" className="py-24 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-electric-blue/10 border border-electric-blue/30 text-electric-blue text-sm font-medium mb-6">
            🚀 10 Apps in the Pipeline
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4">
            <span className="gradient-text">Our App Ecosystem</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            A suite of AI-powered tools designed to automate your workflow,
            boost productivity, and create new revenue streams.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div
          className="grid gap-4"
          style={{
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          }}
        >
          {apps.map((app, index) => (
            <AppCard key={app.name} app={app} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
