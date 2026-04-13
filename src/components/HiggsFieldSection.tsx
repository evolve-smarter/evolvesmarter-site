"use client";

import { motion } from "framer-motion";
import { Play, Sparkles, ExternalLink } from "lucide-react";

export default function HiggsFieldSection() {
  return (
    <section className="py-24 bg-black relative overflow-hidden film-grain">
      {/* Film grain noise */}
      <div className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23grain)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "256px 256px",
        }}
      />

      {/* Gold glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/30 text-gold text-sm font-medium mb-8">
              <Sparkles className="w-4 h-4" />
              AI-Generated Content
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 leading-tight">
              <span className="text-white">Powered by </span>
              <span className="gradient-text-gold">Higgsfield</span>
              <br />
              <span className="gradient-text-gold">Seedance 2.0</span>
            </h2>

            <p className="text-white/50 text-lg leading-relaxed mb-4">
              Viral reels and cinematic content created by AI, not humans.
            </p>
            <p className="text-white/40 text-base leading-relaxed mb-8">
              We leverage the world&apos;s most advanced AI video generation to
              create compelling marketing content, product demos, and brand
              stories at a fraction of traditional production costs.
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-3 mb-10">
              {[
                "Cinematic Quality",
                "Viral-Optimized",
                "24hr Turnaround",
                "No Film Crew Needed",
                "Consistent Brand",
              ].map((pill) => (
                <span
                  key={pill}
                  className="px-3 py-1.5 rounded-lg bg-gold/10 text-gold/80 text-sm font-medium border border-gold/20"
                >
                  {pill}
                </span>
              ))}
            </div>

            <motion.a
              href="https://higgsfield.ai"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255,215,0,0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gold text-black font-black text-lg hover:bg-yellow-400 transition-colors duration-200"
            >
              <Play className="w-5 h-5 fill-black" />
              See Our Content
              <ExternalLink className="w-4 h-4" />
            </motion.a>
          </motion.div>

          {/* Right — Video Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            {/* Phone mockup frame */}
            <div className="relative mx-auto w-full max-w-sm">
              {/* Outer glow */}
              <div className="absolute inset-0 rounded-[2.5rem] bg-gold/20 blur-2xl" />

              {/* Phone shell */}
              <div className="relative rounded-[2.5rem] border-2 border-gold/30 bg-black overflow-hidden shadow-2xl">
                {/* Status bar */}
                <div className="flex justify-between items-center px-6 py-3 bg-black/80">
                  <span className="text-white/40 text-xs font-mono">9:41</span>
                  <div className="flex gap-1">
                    <div className="w-1 h-1 rounded-full bg-white/30" />
                    <div className="w-1 h-1 rounded-full bg-white/30" />
                    <div className="w-1 h-1 rounded-full bg-white/30" />
                  </div>
                </div>

                {/* Animated video placeholder */}
                <div
                  className="relative h-[480px] overflow-hidden animate-gradient-mesh"
                  style={{
                    background:
                      "linear-gradient(135deg, #1a0033 0%, #000d33 25%, #330066 50%, #001a66 75%, #0a0a0a 100%)",
                    backgroundSize: "300% 300%",
                  }}
                >
                  {/* Cinematic bars */}
                  <div className="absolute top-0 left-0 right-0 h-8 bg-black z-10" />
                  <div className="absolute bottom-0 left-0 right-0 h-8 bg-black z-10" />

                  {/* Particle field */}
                  {Array.from({ length: 15 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 rounded-full bg-gold/60"
                      style={{
                        left: `${10 + (i * 6.5) % 90}%`,
                        top: `${15 + (i * 7.3) % 70}%`,
                      }}
                      animate={{
                        opacity: [0.3, 1, 0.3],
                        scale: [0.5, 1.5, 0.5],
                      }}
                      transition={{
                        duration: 2 + (i % 3),
                        delay: (i * 0.2) % 2,
                        repeat: Infinity,
                      }}
                    />
                  ))}

                  {/* Center play overlay */}
                  <div className="absolute inset-8 flex flex-col items-center justify-center z-20">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-16 h-16 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center mb-4"
                    >
                      <Play className="w-7 h-7 text-gold fill-gold ml-1" />
                    </motion.div>
                    <span className="text-gold/70 text-xs font-medium text-center">
                      AI-Generated Content
                    </span>
                    <span className="text-white/30 text-xs text-center mt-1">
                      Higgsfield Seedance 2.0
                    </span>
                  </div>

                  {/* Bottom overlay */}
                  <div className="absolute bottom-8 left-0 right-0 px-4 z-20">
                    <div className="bg-black/60 rounded-xl p-3 backdrop-blur-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center">
                          <Sparkles className="w-3 h-3 text-gold" />
                        </div>
                        <span className="text-white text-xs font-bold">
                          @evolvesmarter
                        </span>
                      </div>
                      <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gold rounded-full"
                          animate={{ width: ["0%", "70%"] }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom bar */}
                <div className="flex justify-center py-3 bg-black/80">
                  <div className="w-28 h-1 rounded-full bg-white/20" />
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-gold text-black text-xs font-black px-3 py-1.5 rounded-full shadow-lg"
            >
              ✨ AI-Made
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
