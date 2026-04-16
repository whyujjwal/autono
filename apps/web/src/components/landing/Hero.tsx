"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

function AnimatedGradientOrb({
  className,
  delay = 0,
}: {
  className: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl opacity-30 ${className}`}
      animate={{
        scale: [1, 1.2, 1],
        x: [0, 30, -20, 0],
        y: [0, -20, 30, 0],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    />
  );
}

function FloatingCard({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: delay + 0.8 }}
      className={className}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Animated gradient orbs */}
      <AnimatedGradientOrb className="w-[600px] h-[600px] bg-violet-600 top-[-200px] left-[-100px]" />
      <AnimatedGradientOrb
        className="w-[500px] h-[500px] bg-cyan-500 bottom-[-100px] right-[-100px]"
        delay={2}
      />
      <AnimatedGradientOrb
        className="w-[400px] h-[400px] bg-fuchsia-500 top-[40%] left-[60%]"
        delay={4}
      />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial gradient fade */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,black_70%)]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8"
        >
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span className="text-sm text-zinc-300">
            Autonomous AI Workforce for Enterprise CX
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.05]"
        >
          AI Agents That
          <br />
          <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            Do The Work
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed"
        >
          Not just chatbots. Autonomous AI agents that reason, execute backend
          actions, and resolve customer issues across voice, chat, and email —
          with enterprise-grade governance.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#cta"
            className="group relative px-8 py-4 text-black font-semibold rounded-full bg-gradient-to-r from-cyan-400 to-violet-400 hover:shadow-[0_0_40px_rgba(139,92,246,0.3)] transition-shadow duration-300"
          >
            <span className="flex items-center gap-2">
              Request Demo
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </a>
          <a
            href="#features"
            className="px-8 py-4 text-white font-medium rounded-full border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all duration-300"
          >
            See How It Works
          </a>
        </motion.div>

        {/* Floating social proof cards */}
        <div className="relative mt-20 h-[120px] hidden lg:block">
          <div className="flex items-center justify-center gap-8">
            <FloatingCard className="flex-shrink-0" delay={0}>
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-6 py-4 shadow-2xl">
                <div className="text-3xl font-bold text-cyan-400">70%</div>
                <div className="text-xs text-zinc-500 mt-1">Ticket Deflection</div>
              </div>
            </FloatingCard>

            <FloatingCard className="flex-shrink-0" delay={1}>
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-6 py-4 shadow-2xl">
                <div className="text-3xl font-bold text-violet-400">&lt;2s</div>
                <div className="text-xs text-zinc-500 mt-1">Response Latency</div>
              </div>
            </FloatingCard>

            <FloatingCard className="flex-shrink-0" delay={2}>
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-6 py-4 shadow-2xl">
                <div className="text-3xl font-bold text-fuchsia-400">90%+</div>
                <div className="text-xs text-zinc-500 mt-1">Action Accuracy</div>
              </div>
            </FloatingCard>

            <FloatingCard className="flex-shrink-0" delay={3}>
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-6 py-4 shadow-2xl">
                <div className="text-3xl font-bold text-emerald-400">40%</div>
                <div className="text-xs text-zinc-500 mt-1">Autonomous Resolution</div>
              </div>
            </FloatingCard>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}
