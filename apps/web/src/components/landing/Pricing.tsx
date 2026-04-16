"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check, Zap, Building2, Rocket } from "lucide-react";

const tiers = [
  {
    name: "Per Resolution",
    icon: Zap,
    description: "Pay only when AI resolves a ticket",
    price: "$0.50",
    unit: "per resolution",
    color: "from-cyan-500 to-blue-500",
    features: [
      "Chat + Email channels",
      "RAG knowledge base",
      "Basic analytics",
      "5 custom workflows",
      "Community support",
    ],
  },
  {
    name: "Per Agent",
    icon: Rocket,
    description: "Unlimited resolutions per active AI agent",
    price: "$499",
    unit: "per agent/month",
    popular: true,
    color: "from-violet-500 to-fuchsia-500",
    features: [
      "All channels incl. WhatsApp",
      "Backend action engine",
      "Advanced analytics",
      "Unlimited workflows",
      "Human-in-the-loop",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    icon: Building2,
    description: "Custom deployment with full governance",
    price: "Custom",
    unit: "annual contract",
    color: "from-emerald-500 to-teal-500",
    features: [
      "Everything in Per Agent",
      "Voice agent (SIP/Twilio)",
      "SOC2 + GDPR compliance",
      "Dedicated instance",
      "Custom integrations",
      "24/7 enterprise support",
      "SLA guarantees",
    ],
  },
];

export default function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="pricing" className="relative py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-amber-400 uppercase tracking-widest">
            Pricing
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
            Simple, Scalable Pricing
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            Start small. Scale as you automate.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {tiers.map((tier, i) => {
            const Icon = tier.icon;
            return (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`relative rounded-3xl border p-8 ${
                  tier.popular
                    ? "border-violet-500/30 bg-violet-500/[0.03]"
                    : "border-white/5 bg-zinc-900/30"
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-xs font-medium bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white rounded-full">
                    Most Popular
                  </div>
                )}

                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tier.color} flex items-center justify-center mb-4`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-xl font-semibold text-white">
                  {tier.name}
                </h3>
                <p className="text-sm text-zinc-500 mt-1">{tier.description}</p>

                <div className="mt-6 mb-8">
                  <span className="text-4xl font-bold text-white">
                    {tier.price}
                  </span>
                  <span className="text-sm text-zinc-500 ml-2">
                    {tier.unit}
                  </span>
                </div>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-3 text-sm text-zinc-400"
                    >
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#cta"
                  className={`block text-center px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 ${
                    tier.popular
                      ? "bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]"
                      : "border border-white/10 text-white hover:bg-white/5"
                  }`}
                >
                  Get Started
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
