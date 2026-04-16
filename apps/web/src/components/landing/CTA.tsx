"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="cta" className="relative py-32 bg-black overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute w-[500px] h-[500px] rounded-full blur-3xl opacity-20 bg-violet-600 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute w-[300px] h-[300px] rounded-full blur-3xl opacity-15 bg-cyan-500 top-[30%] left-[30%]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            Ready to Deploy Your
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              AI Workforce?
            </span>
          </h2>

          <p className="mt-6 text-lg text-zinc-400 max-w-xl mx-auto">
            Join the enterprises transforming customer operations with
            autonomous AI agents.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:hello@autonocx.com"
              className="group relative px-8 py-4 text-black font-semibold rounded-full bg-gradient-to-r from-cyan-400 to-violet-400 hover:shadow-[0_0_50px_rgba(139,92,246,0.4)] transition-shadow duration-300"
            >
              <span className="flex items-center gap-2">
                Request a Demo
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            <a
              href="mailto:hello@autonocx.com"
              className="px-8 py-4 text-white font-medium rounded-full border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all duration-300"
            >
              Talk to Sales
            </a>
          </div>

          <p className="mt-8 text-xs text-zinc-600">
            No credit card required. Enterprise trials available.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
