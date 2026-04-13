"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink } from "lucide-react";

const appStatuses = [
  { name: "FlowAI", status: "building" },
  { name: "BrainVault", status: "building" },
  { name: "FocusGuard", status: "building" },
  { name: "ReflectAI", status: "building" },
  { name: "QueueIQ", status: "building" },
  { name: "WorkspaceAI", status: "building" },
  { name: "ContractAI", status: "building" },
  { name: "FitAI", status: "building" },
  { name: "SnapExpense", status: "building" },
  { name: "PriceLocal", status: "building" },
];

const pipelines = [
  { label: "App Development", progress: 40, color: "#00FF41" },
  { label: "Directory Listings", progress: 75, color: "#0066FF" },
  { label: "Agency Clients", progress: 20, color: "#FFD700" },
  { label: "Content Pipeline", progress: 60, color: "#00FF41" },
];

function RevenueCounter({ inView }: { inView: boolean }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const target = 10000;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setValue(target);
        clearInterval(timer);
      } else {
        setValue(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView]);

  return (
    <span>
      ${value.toLocaleString()}
    </span>
  );
}

export default function MissionControlSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toUTCString().slice(17, 25) + " UTC");
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="mission-control"
      className="py-24 bg-dark-bg relative overflow-hidden scanline-overlay"
    >
      {/* Neon glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-neon/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-neon/10 border border-neon/30 text-neon text-sm font-mono font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-neon animate-pulse" />
            SYSTEM ONLINE — {time}
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4 font-mono neon-glow text-neon">
            MISSION CONTROL
          </h2>
          <p className="text-white/40 text-lg font-mono max-w-2xl mx-auto">
            &gt; Real-time overview of the EvolveSmarter ecosystem_
          </p>
        </motion.div>

        {/* Dashboard Container */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl border border-neon/20 bg-black/60 backdrop-blur-sm overflow-hidden"
        >
          {/* Terminal Header Bar */}
          <div className="flex items-center gap-2 px-6 py-4 border-b border-neon/10 bg-black/40">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
            </div>
            <span className="text-neon/60 text-xs font-mono ml-4">
              evolvesmarter-dashboard v1.0.0 — SECURE CONNECTION ESTABLISHED
            </span>
            <span className="ml-auto text-neon/40 text-xs font-mono animate-blink">
              ▮
            </span>
          </div>

          <div className="p-6 sm:p-8">
            {/* Top Metrics Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {/* Revenue */}
              <div className="rounded-2xl border border-neon/20 bg-neon/5 p-6">
                <div className="text-neon/50 text-xs font-mono uppercase tracking-widest mb-2">
                  &gt; Revenue Target
                </div>
                <div className="text-3xl font-black font-mono text-neon">
                  <RevenueCounter inView={inView} />
                </div>
                <div className="text-neon/40 text-xs font-mono mt-1">
                  MRR Goal / month
                </div>
              </div>

              {/* Apps */}
              <div className="rounded-2xl border border-electric-blue/20 bg-electric-blue/5 p-6">
                <div className="text-electric-blue/50 text-xs font-mono uppercase tracking-widest mb-2">
                  &gt; Apps in Pipeline
                </div>
                <div className="text-3xl font-black font-mono text-electric-blue">
                  10
                </div>
                <div className="text-electric-blue/40 text-xs font-mono mt-1">
                  Total applications
                </div>
              </div>

              {/* Directories */}
              <div className="rounded-2xl border border-gold/20 bg-gold/5 p-6">
                <div className="text-gold/50 text-xs font-mono uppercase tracking-widest mb-2">
                  &gt; Live Directories
                </div>
                <div className="text-3xl font-black font-mono text-gold">
                  3
                </div>
                <div className="text-gold/40 text-xs font-mono mt-1">
                  Community platforms
                </div>
              </div>
            </div>

            {/* App Status Grid */}
            <div className="mb-8">
              <div className="text-neon/60 text-xs font-mono uppercase tracking-widest mb-4">
                &gt; App Status Matrix_
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {appStatuses.map((app, i) => (
                  <motion.div
                    key={app.name}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-2 bg-white/3 rounded-lg px-3 py-2"
                  >
                    <div
                      className={`w-2 h-2 rounded-full flex-shrink-0 ${
                        app.status === "live"
                          ? "bg-neon animate-pulse"
                          : "bg-yellow-400/70 animate-pulse"
                      }`}
                    />
                    <span className="text-white/50 text-xs font-mono truncate">
                      {app.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Pipeline Progress */}
            <div className="mb-8">
              <div className="text-neon/60 text-xs font-mono uppercase tracking-widest mb-4">
                &gt; Pipeline Progress_
              </div>
              <div className="space-y-4">
                {pipelines.map((pipeline, i) => (
                  <div key={pipeline.label}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-white/60 text-xs font-mono">
                        {pipeline.label}
                      </span>
                      <span
                        className="text-xs font-mono font-bold"
                        style={{ color: pipeline.color }}
                      >
                        {pipeline.progress}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pipeline.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: pipeline.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Terminal Log */}
            <div className="rounded-xl border border-neon/10 bg-black/60 p-4 font-mono text-xs">
              <div className="space-y-1.5 text-neon/60">
                <div>
                  <span className="text-neon/40">[SYS]</span> EvolveSmarter
                  engine initialized...{" "}
                  <span className="text-neon">OK</span>
                </div>
                <div>
                  <span className="text-neon/40">[APP]</span> Loading app
                  manifests (10/10)...{" "}
                  <span className="text-neon">COMPLETE</span>
                </div>
                <div>
                  <span className="text-neon/40">[DIR]</span> Directory sync:
                  recoveryroots.community...{" "}
                  <span className="text-neon">LIVE</span>
                </div>
                <div>
                  <span className="text-neon/40">[DIR]</span> Directory sync:
                  vcshine.org...{" "}
                  <span className="text-neon">LIVE</span>
                </div>
                <div>
                  <span className="text-neon/40">[AGT]</span> Evolve Agency
                  pipeline: accepting clients...{" "}
                  <span className="text-neon">OPEN</span>
                </div>
                <div>
                  <span className="text-neon/40">[MRR]</span> Target:
                  $10,000/mo — Current: $0 — Delta:{" "}
                  <span className="text-yellow-400">BUILDING</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-neon/40">[SYS]</span>
                  <span>Awaiting input</span>
                  <span className="animate-blink">_</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <motion.a
            href="https://evolvesmarter.io"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0,255,65,0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-neon/40 text-neon font-mono font-bold hover:bg-neon/10 transition-all duration-200"
          >
            Access Mission Control
            <ExternalLink className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
