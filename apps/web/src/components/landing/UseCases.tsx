"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  RotateCcw,
  FileSearch,
  XCircle,
  BellRing,
  ArrowRight,
  Bot,
  User,
  CheckCircle2,
} from "lucide-react";

const useCases = [
  {
    id: "refund",
    icon: RotateCcw,
    title: "Refund Automation",
    color: "#06b6d4",
    prompt: 'I want a refund for order #123.',
    steps: [
      { agent: true, text: "Verifying your identity..." },
      { agent: true, text: "Found order #123 — Wireless Headphones, $89.99" },
      { agent: true, text: "Checking refund eligibility... Within 30-day policy." },
      { agent: true, text: "Processing refund of $89.99 to your Visa ending 4242." },
      { agent: false, text: "Refund confirmed. You'll see it in 3-5 business days." },
    ],
  },
  {
    id: "claim",
    icon: FileSearch,
    title: "Claim Status",
    color: "#a855f7",
    prompt: 'What is the status of my insurance claim?',
    steps: [
      { agent: true, text: "Pulling up your account..." },
      { agent: true, text: "Claim #CLM-2024-8891 found — Auto collision, filed Jan 15." },
      { agent: false, text: "Status: Under review. Adjuster assigned: Sarah M. Expected decision by Feb 10." },
      { agent: false, text: "Next step: Upload repair estimates via your portal. Need help?" },
    ],
  },
  {
    id: "cancel",
    icon: XCircle,
    title: "Subscription Cancel",
    color: "#f97316",
    prompt: 'Cancel my subscription please.',
    steps: [
      { agent: true, text: "Verifying your Pro Plan account..." },
      { agent: true, text: "Before canceling — we have a 30% discount offer for 3 months." },
      { agent: true, text: "Understood. Processing cancellation..." },
      { agent: false, text: "Subscription cancelled. Access continues until March 1. Confirmation email sent." },
    ],
  },
  {
    id: "payment",
    icon: BellRing,
    title: "Payment Reminder",
    color: "#22c55e",
    prompt: null,
    steps: [
      { agent: true, text: "Detected overdue EMI payment of $450 for Loan #LN-5521." },
      { agent: true, text: "Sending WhatsApp reminder to registered number..." },
      { agent: false, text: "Payment link generated and sent. Awaiting customer action." },
      { agent: false, text: "Payment received! Ledger updated automatically." },
    ],
  },
];

function ChatBubble({
  isAgent,
  text,
  index,
}: {
  isAgent: boolean;
  text: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.15 }}
      className={`flex items-start gap-3 ${isAgent ? "" : ""}`}
    >
      <div
        className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
          isAgent
            ? "bg-violet-500/20 text-violet-400"
            : "bg-emerald-500/20 text-emerald-400"
        }`}
      >
        {isAgent ? <Bot className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
      </div>
      <div
        className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed max-w-[85%] ${
          isAgent
            ? "bg-white/5 text-zinc-300 border border-white/5"
            : "bg-gradient-to-r from-violet-500/10 to-cyan-500/10 text-white border border-white/10"
        }`}
      >
        {text}
      </div>
    </motion.div>
  );
}

export default function UseCases() {
  const [active, setActive] = useState("refund");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const activeCase = useCases.find((u) => u.id === active)!;

  return (
    <section id="usecases" className="relative py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-emerald-400 uppercase tracking-widest">
            In Action
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
            Watch It Work
          </h2>
          <p className="mt-4 text-lg text-zinc-400 max-w-2xl mx-auto">
            Real enterprise workflows, fully automated.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[300px_1fr] gap-8">
          {/* Use case selector */}
          <div className="flex lg:flex-col gap-3">
            {useCases.map((uc) => {
              const Icon = uc.icon;
              return (
                <button
                  key={uc.id}
                  onClick={() => setActive(uc.id)}
                  className={`flex items-center gap-3 px-5 py-4 rounded-2xl text-left transition-all duration-300 ${
                    active === uc.id
                      ? "bg-white/5 border border-white/10"
                      : "border border-transparent hover:bg-white/[0.02]"
                  }`}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `${uc.color}15`,
                      color: uc.color,
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">
                      {uc.title}
                    </div>
                  </div>
                  {active === uc.id && (
                    <ArrowRight className="w-4 h-4 text-zinc-500 ml-auto hidden lg:block" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Chat simulation */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-zinc-900/50 border border-white/5 rounded-3xl p-6 min-h-[400px]"
            >
              {/* User prompt */}
              {activeCase.prompt && (
                <div className="flex items-start gap-3 mb-6">
                  <div className="w-7 h-7 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                  <div className="px-4 py-2.5 rounded-2xl text-sm bg-blue-500/10 text-blue-200 border border-blue-500/20">
                    {activeCase.prompt}
                  </div>
                </div>
              )}

              {/* Agent steps */}
              <div className="flex flex-col gap-3">
                {activeCase.steps.map((step, i) => (
                  <ChatBubble
                    key={`${active}-${i}`}
                    isAgent={step.agent}
                    text={step.text}
                    index={i}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
