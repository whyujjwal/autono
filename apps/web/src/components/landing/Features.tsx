"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Brain,
  Zap,
  Globe,
  Settings,
  Shield,
  TrendingUp,
} from "lucide-react";

const modules = [
  {
    icon: Brain,
    title: "Agent Intelligence Engine",
    description:
      "Multi-LLM routing with cost optimization, context memory, intent recognition, and RAG-powered knowledge retrieval.",
    gradient: "from-violet-500 to-purple-600",
    features: ["Multi-LLM Routing", "Context Memory", "Intent Recognition", "RAG Knowledge"],
  },
  {
    icon: Zap,
    title: "Action Execution Engine",
    description:
      "AI agents that execute real business actions — refunds, cancellations, updates — with risk scoring and human-in-the-loop.",
    gradient: "from-cyan-500 to-blue-600",
    features: ["API Connectors", "Risk Scoring", "Approval Workflows", "Audit Logs"],
  },
  {
    icon: Globe,
    title: "Omnichannel Layer",
    description:
      "Same AI brain across web chat, WhatsApp, email, voice, and SMS with unified conversation persistence.",
    gradient: "from-emerald-500 to-teal-600",
    features: ["Web Chat", "WhatsApp", "Voice (SIP/Twilio)", "Email"],
  },
  {
    icon: Settings,
    title: "Admin Dashboard",
    description:
      "Enterprise control center for workflows, knowledge base, prompt management, and real-time analytics.",
    gradient: "from-orange-500 to-red-500",
    features: ["Workflow Builder", "KB Manager", "Prompt Editor", "Analytics"],
  },
  {
    icon: Shield,
    title: "Enterprise Governance",
    description:
      "SOC2-ready with RBAC, encryption, PII detection, hallucination guardrails, and compliance exports.",
    gradient: "from-rose-500 to-pink-600",
    features: ["RBAC", "Data Masking", "SOC2/GDPR", "Guardrails"],
  },
  {
    icon: TrendingUp,
    title: "Performance Optimization",
    description:
      "Continuous learning from human overrides, automatic prompt refinement, and escalation pattern detection.",
    gradient: "from-amber-500 to-yellow-500",
    features: ["Auto-Refinement", "Error Classification", "Escalation Detection", "RLHF"],
  },
];

function FeatureCard({
  module,
  index,
}: {
  module: (typeof modules)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const Icon = module.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="relative h-full bg-zinc-900/50 border border-white/5 rounded-3xl p-8 hover:border-white/10 transition-all duration-500 overflow-hidden">
        {/* Hover glow */}
        <div
          className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br ${module.gradient}`}
        />

        {/* Icon */}
        <div
          className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${module.gradient} flex items-center justify-center mb-6`}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>

        <h3 className="text-xl font-semibold text-white mb-3">
          {module.title}
        </h3>
        <p className="text-zinc-400 text-sm leading-relaxed mb-6">
          {module.description}
        </p>

        {/* Feature chips */}
        <div className="flex flex-wrap gap-2">
          {module.features.map((f) => (
            <span
              key={f}
              className="px-3 py-1 text-xs text-zinc-400 border border-white/5 rounded-full bg-white/[0.02]"
            >
              {f}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Features() {
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true });

  return (
    <section id="features" className="relative py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 40 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-medium text-cyan-400 uppercase tracking-widest">
            Platform Modules
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
            Six Engines, One Platform
          </h2>
          <p className="mt-4 text-lg text-zinc-400 max-w-2xl mx-auto">
            A complete autonomous support platform built from the ground up for
            enterprise operations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module, i) => (
            <FeatureCard key={module.title} module={module} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
