"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

interface MetricProps {
  value: number;
  suffix: string;
  label: string;
  color: string;
  delay: number;
}

function AnimatedCounter({ value, suffix, label, color, delay }: MetricProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const timeout = setTimeout(() => {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;
      const interval = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(interval);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(interval);
    }, delay * 1000);
    return () => clearTimeout(timeout);
  }, [isInView, value, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="text-center"
    >
      <div className="text-5xl md:text-6xl font-bold" style={{ color }}>
        {count}
        {suffix}
      </div>
      <div className="text-zinc-500 mt-2 text-sm">{label}</div>
    </motion.div>
  );
}

export default function Metrics() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-32 bg-black">
      {/* Divider gradient line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />

      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-medium text-fuchsia-400 uppercase tracking-widest">
            Impact
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
            Built for Results
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          <AnimatedCounter
            value={70}
            suffix="%"
            label="Ticket Deflection"
            color="#06b6d4"
            delay={0}
          />
          <AnimatedCounter
            value={40}
            suffix="%"
            label="Autonomous Resolution"
            color="#8b5cf6"
            delay={0.15}
          />
          <AnimatedCounter
            value={90}
            suffix="%+"
            label="Action Accuracy"
            color="#22c55e"
            delay={0.3}
          />
          <AnimatedCounter
            value={5}
            suffix="%"
            label="Hallucination Rate"
            color="#f59e0b"
            delay={0.45}
          />
        </div>
      </div>
    </section>
  );
}
