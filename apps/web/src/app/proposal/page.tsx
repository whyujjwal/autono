"use client";

import { useState } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  Handle,
  Position,
  type Node,
  type Edge,
  MarkerType,
  useNodesState,
  useEdgesState,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { motion } from "framer-motion";
import {
  Brain,
  Zap,
  Globe,
  Shield,
  Settings,
  TrendingUp,
  Server,
  Database,
  Cloud,
  Lock,
  Check,
  ArrowRight,
  Calendar,
  Code2,
  Layers,
  MonitorSmartphone,
  Cpu,
  GitBranch,
  Rocket,
  CheckCircle2,
  Circle,
  Clock,
} from "lucide-react";

// ─── Architecture Diagram ───────────────────────────────────────────────────

const archHandleStyle = { background: "transparent", border: "none", width: 6, height: 6 };

function ArchNode({ data }: { data: { label: string; icon: string; color: string; items?: string[]; subtitle?: string } }) {
  const icons: Record<string, React.ReactNode> = {
    cloud: <Cloud className="w-5 h-5" />,
    server: <Server className="w-5 h-5" />,
    database: <Database className="w-5 h-5" />,
    brain: <Brain className="w-5 h-5" />,
    lock: <Lock className="w-5 h-5" />,
    globe: <Globe className="w-5 h-5" />,
    cpu: <Cpu className="w-5 h-5" />,
    layers: <Layers className="w-5 h-5" />,
    monitor: <MonitorSmartphone className="w-5 h-5" />,
  };

  return (
    <div className="cursor-grab active:cursor-grabbing">
      <Handle type="target" position={Position.Left} style={archHandleStyle} />
      <Handle type="source" position={Position.Right} style={archHandleStyle} />
      <Handle type="target" position={Position.Top} id="top" style={archHandleStyle} />
      <Handle type="source" position={Position.Bottom} id="bottom" style={archHandleStyle} />
      <div
        className="rounded-xl border border-white/10 bg-zinc-900/95 backdrop-blur-sm px-5 py-4 min-w-[160px] shadow-xl"
        style={{ boxShadow: `0 0 30px ${data.color}12` }}
      >
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${data.color}20`, color: data.color }}>
            {icons[data.icon] || <Server className="w-5 h-5" />}
          </div>
          <div>
            <div className="text-sm font-semibold text-white">{data.label}</div>
            {data.subtitle && <div className="text-[10px] text-zinc-500">{data.subtitle}</div>}
          </div>
        </div>
        {data.items && (
          <div className="flex flex-wrap gap-1 mt-2">
            {data.items.map((item) => (
              <span key={item} className="px-2 py-0.5 text-[10px] rounded-full border border-white/5 text-zinc-400 bg-white/[0.02]">
                {item}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const archNodeTypes = { arch: ArchNode };

const archNodes: Node[] = [
  {
    id: "client",
    type: "arch",
    position: { x: 0, y: 160 },
    data: { label: "Client Apps", icon: "monitor", color: "#06b6d4", items: ["Web Widget", "WhatsApp", "Email", "Voice"], subtitle: "Omnichannel" },
  },
  {
    id: "cdn",
    type: "arch",
    position: { x: 260, y: 50 },
    data: { label: "CDN / Edge", icon: "globe", color: "#22c55e", items: ["Cloudflare", "Static Assets"], subtitle: "Global Edge" },
  },
  {
    id: "lb",
    type: "arch",
    position: { x: 260, y: 270 },
    data: { label: "Load Balancer", icon: "layers", color: "#f59e0b", items: ["SSL Termination", "Rate Limiting"], subtitle: "GCP Cloud LB" },
  },
  {
    id: "frontend",
    type: "arch",
    position: { x: 520, y: 50 },
    data: { label: "Next.js Frontend", icon: "monitor", color: "#8b5cf6", items: ["React 19", "Tailwind", "SSR"], subtitle: "Cloud Run" },
  },
  {
    id: "api",
    type: "arch",
    position: { x: 520, y: 200 },
    data: { label: "FastAPI Backend", icon: "server", color: "#f97316", items: ["REST + SSE", "Auth", "Orchestrator"], subtitle: "Cloud Run (Auto-scale)" },
  },
  {
    id: "ai",
    type: "arch",
    position: { x: 520, y: 370 },
    data: { label: "AI Engine", icon: "brain", color: "#ec4899", items: ["LLM Router", "Intent", "RAG", "Memory"], subtitle: "Core Intelligence" },
  },
  {
    id: "postgres",
    type: "arch",
    position: { x: 820, y: 80 },
    data: { label: "PostgreSQL", icon: "database", color: "#3b82f6", items: ["Users", "Conversations", "Tickets"], subtitle: "Cloud SQL" },
  },
  {
    id: "chromadb",
    type: "arch",
    position: { x: 820, y: 240 },
    data: { label: "ChromaDB", icon: "cpu", color: "#a855f7", items: ["Embeddings", "Knowledge Base", "Memory"], subtitle: "Vector Store" },
  },
  {
    id: "redis",
    type: "arch",
    position: { x: 820, y: 400 },
    data: { label: "Redis Cache", icon: "database", color: "#ef4444", items: ["Sessions", "Rate Limits", "Queue"], subtitle: "Memorystore" },
  },
  {
    id: "llm",
    type: "arch",
    position: { x: 1080, y: 140 },
    data: { label: "LLM Providers", icon: "cloud", color: "#06b6d4", items: ["OpenAI", "Anthropic", "Ollama", "Together"], subtitle: "Multi-Provider" },
  },
  {
    id: "secrets",
    type: "arch",
    position: { x: 1080, y: 320 },
    data: { label: "Security", icon: "lock", color: "#22c55e", items: ["Secret Manager", "IAM", "WIF"], subtitle: "GCP Security" },
  },
];

function dottedEdge(id: string, source: string, target: string, color: string, label?: string, sourceHandle?: string, targetHandle?: string): Edge {
  return {
    id,
    source,
    target,
    sourceHandle,
    targetHandle,
    animated: true,
    style: { stroke: color, strokeWidth: 1.5, strokeDasharray: "6 4" },
    markerEnd: { type: MarkerType.ArrowClosed, color, width: 14, height: 14 },
    ...(label ? { label, labelStyle: { fill: "#a1a1aa", fontSize: 10, fontWeight: 500 }, labelBgStyle: { fill: "#09090b", fillOpacity: 0.9 }, labelBgPadding: [5, 3] as [number, number], labelBgBorderRadius: 4 } : {}),
  };
}

const archEdges: Edge[] = [
  dottedEdge("a1", "client", "cdn", "rgba(6,182,212,0.5)", "Static"),
  dottedEdge("a2", "client", "lb", "rgba(245,158,11,0.5)", "API Calls"),
  dottedEdge("a3", "cdn", "frontend", "rgba(34,197,94,0.5)"),
  dottedEdge("a4", "lb", "api", "rgba(245,158,11,0.5)"),
  dottedEdge("a5", "api", "ai", "rgba(236,72,153,0.5)", "Orchestrate", "bottom", "top"),
  dottedEdge("a6", "frontend", "api", "rgba(139,92,246,0.4)", "HTTP/SSE", "bottom", "top"),
  dottedEdge("a7", "api", "postgres", "rgba(59,130,246,0.5)", "SQL"),
  dottedEdge("a8", "ai", "chromadb", "rgba(168,85,247,0.5)", "Vectors"),
  dottedEdge("a9", "ai", "redis", "rgba(239,68,68,0.4)", "Cache"),
  dottedEdge("a10", "ai", "llm", "rgba(6,182,212,0.5)", "LLM Calls"),
  dottedEdge("a11", "api", "secrets", "rgba(34,197,94,0.3)"),
];

// ─── Timeline Diagram ───────────────────────────────────────────────────────

function TimelineNode({ data }: { data: { week: string; title: string; color: string; tasks: string[]; status: string } }) {
  return (
    <div className="cursor-grab active:cursor-grabbing">
      <Handle type="target" position={Position.Left} style={archHandleStyle} />
      <Handle type="source" position={Position.Right} style={archHandleStyle} />
      <div className="rounded-xl border border-white/10 bg-zinc-900/95 backdrop-blur-sm p-4 w-[200px] shadow-xl" style={{ boxShadow: `0 0 25px ${data.color}10` }}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: data.color }}>{data.week}</span>
          <span className={`text-[9px] px-2 py-0.5 rounded-full border ${data.status === "done" ? "border-emerald-500/30 text-emerald-400 bg-emerald-500/10" : data.status === "current" ? "border-cyan-500/30 text-cyan-400 bg-cyan-500/10" : "border-white/10 text-zinc-500"}`}>
            {data.status === "done" ? "Complete" : data.status === "current" ? "In Progress" : "Upcoming"}
          </span>
        </div>
        <div className="text-sm font-semibold text-white mb-2">{data.title}</div>
        <div className="space-y-1">
          {data.tasks.map((task) => (
            <div key={task} className="flex items-start gap-1.5">
              {data.status === "done" ? <CheckCircle2 className="w-3 h-3 mt-0.5 text-emerald-400 flex-shrink-0" /> : <Circle className="w-3 h-3 mt-0.5 text-zinc-600 flex-shrink-0" />}
              <span className="text-[11px] text-zinc-400 leading-tight">{task}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const timelineNodeTypes = { timeline: TimelineNode };

const timelineNodes: Node[] = [
  {
    id: "w1",
    type: "timeline",
    position: { x: 0, y: 0 },
    data: {
      week: "Week 1",
      title: "Foundation",
      color: "#22c55e",
      status: "done",
      tasks: ["Database models & migrations", "LLM Router (4 providers)", "Chat API (REST + SSE)", "Basic orchestrator"],
    },
  },
  {
    id: "w2",
    type: "timeline",
    position: { x: 260, y: 0 },
    data: {
      week: "Week 2",
      title: "Intelligence Layer",
      color: "#06b6d4",
      status: "current",
      tasks: ["Intent classifier (LLM-based)", "Streaming responses", "RAG engine + PDF ingestion", "Knowledge base API"],
    },
  },
  {
    id: "w3",
    type: "timeline",
    position: { x: 520, y: 0 },
    data: {
      week: "Week 3",
      title: "Memory + Admin",
      color: "#8b5cf6",
      status: "upcoming",
      tasks: ["Long-term user memory", "Ticket recall system", "Admin analytics dashboard", "Usage tracking & cost reports"],
    },
  },
  {
    id: "w4",
    type: "timeline",
    position: { x: 780, y: 0 },
    data: {
      week: "Week 4",
      title: "Frontend + Polish",
      color: "#f97316",
      status: "upcoming",
      tasks: ["Chat widget component", "Admin UI (KB, analytics)", "Action execution engine", "E2E testing + deploy"],
    },
  },
];

const timelineEdges: Edge[] = [
  dottedEdge("t1", "w1", "w2", "rgba(34,197,94,0.5)", ""),
  dottedEdge("t2", "w2", "w3", "rgba(6,182,212,0.5)", ""),
  dottedEdge("t3", "w3", "w4", "rgba(139,92,246,0.5)", ""),
];

// ─── Data Flow Diagram ──────────────────────────────────────────────────────

function FlowNode({ data }: { data: { label: string; color: string; step: number } }) {
  return (
    <div className="cursor-grab active:cursor-grabbing">
      <Handle type="target" position={Position.Left} style={archHandleStyle} />
      <Handle type="source" position={Position.Right} style={archHandleStyle} />
      <div className="rounded-xl border border-white/10 bg-zinc-900/95 px-4 py-3 min-w-[130px] text-center shadow-xl">
        <div className="w-7 h-7 rounded-full mx-auto mb-1.5 flex items-center justify-center text-xs font-bold" style={{ background: `${data.color}20`, color: data.color }}>
          {data.step}
        </div>
        <div className="text-xs font-medium text-white">{data.label}</div>
      </div>
    </div>
  );
}

const flowNodeTypes = { flow: FlowNode };

const flowNodes: Node[] = [
  { id: "f1", type: "flow", position: { x: 0, y: 0 }, data: { label: "User Message", color: "#06b6d4", step: 1 } },
  { id: "f2", type: "flow", position: { x: 180, y: -50 }, data: { label: "Intent Classify", color: "#a855f7", step: 2 } },
  { id: "f3", type: "flow", position: { x: 180, y: 50 }, data: { label: "Build Context", color: "#22c55e", step: 2 } },
  { id: "f4", type: "flow", position: { x: 370, y: 0 }, data: { label: "RAG Retrieve", color: "#f59e0b", step: 3 } },
  { id: "f5", type: "flow", position: { x: 530, y: 0 }, data: { label: "LLM Generate", color: "#ec4899", step: 4 } },
  { id: "f6", type: "flow", position: { x: 700, y: 0 }, data: { label: "Stream Response", color: "#8b5cf6", step: 5 } },
];

const flowEdges: Edge[] = [
  dottedEdge("fl1", "f1", "f2", "rgba(168,85,247,0.5)", "Parallel"),
  dottedEdge("fl2", "f1", "f3", "rgba(34,197,94,0.5)", "Parallel"),
  dottedEdge("fl3", "f2", "f4", "rgba(245,158,11,0.5)"),
  dottedEdge("fl4", "f3", "f4", "rgba(245,158,11,0.5)"),
  dottedEdge("fl5", "f4", "f5", "rgba(236,72,153,0.5)"),
  dottedEdge("fl6", "f5", "f6", "rgba(139,92,246,0.5)", "SSE"),
];

// ─── Features Data ──────────────────────────────────────────────────────────

const features = [
  { icon: Brain, title: "Multi-LLM Intelligence", desc: "OpenAI, Anthropic, Ollama, Together AI with cost-based routing and automatic fallback", color: "#8b5cf6" },
  { icon: Zap, title: "Backend Action Engine", desc: "Execute refunds, cancellations, CRM updates with risk scoring and human-in-the-loop", color: "#f97316" },
  { icon: Globe, title: "Omnichannel Support", desc: "Web chat, WhatsApp, email, voice — one AI brain across all channels", color: "#06b6d4" },
  { icon: Database, title: "RAG Knowledge Base", desc: "PDF/policy ingestion, vector search, enterprise KB sync with <2s retrieval", color: "#22c55e" },
  { icon: Shield, title: "Enterprise Governance", desc: "SOC2 ready, RBAC, PII detection, hallucination guardrails, audit logs", color: "#ef4444" },
  { icon: TrendingUp, title: "Analytics & Learning", desc: "Real-time dashboards, cost tracking, intent analytics, continuous improvement", color: "#f59e0b" },
];

const deliverables = [
  { phase: "POC (Week 1-2)", items: ["Working chat API with LLM routing", "Intent classification", "RAG document ingestion + retrieval", "SSE streaming responses", "Swagger API docs"] },
  { phase: "MVP (Week 3-4)", items: ["Admin dashboard with analytics", "Long-term memory across sessions", "Chat widget (embeddable)", "Knowledge base management UI", "Action execution framework", "GCP Cloud Run deployment"] },
];

// ─── Page Component ─────────────────────────────────────────────────────────

function DiagramContainer({ title, subtitle, height, children }: { title: string; subtitle?: string; height: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
      {subtitle && <p className="text-sm text-zinc-500 mb-4">{subtitle}</p>}
      <div className={`${height} rounded-2xl border border-white/5 bg-zinc-950/50 overflow-hidden`}>
        {children}
      </div>
      <p className="text-[10px] text-zinc-600 mt-2">Drag nodes to explore &middot; Scroll to zoom &middot; Pan to navigate</p>
    </div>
  );
}

export default function ProposalPage() {
  const [archN, , onArchNC] = useNodesState(archNodes);
  const [archE, , onArchEC] = useEdgesState(archEdges);
  const [tlN, , onTlNC] = useNodesState(timelineNodes);
  const [tlE, , onTlEC] = useEdgesState(timelineEdges);
  const [flN, , onFlNC] = useNodesState(flowNodes);
  const [flE, , onFlEC] = useEdgesState(flowEdges);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <div>
              <div className="font-semibold text-lg">AutonoCX <span className="text-zinc-500 font-normal text-sm">Technical Proposal</span></div>
              <div className="text-xs text-zinc-600">Autonomous Enterprise Support Agent Platform</div>
            </div>
          </div>
          <div className="text-xs text-zinc-600">March 2026</div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-12 space-y-20">

        {/* ── Executive Summary ─────────────────────────────── */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="text-xs font-medium text-cyan-400 uppercase tracking-widest">Executive Summary</span>
          <h1 className="mt-3 text-3xl md:text-4xl font-bold leading-tight">
            AI Agents That <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">Do The Work</span>, Not Just Reply
          </h1>
          <p className="mt-4 text-zinc-400 max-w-3xl leading-relaxed">
            AutonoCX is an autonomous AI agent platform that handles customer support conversations <strong className="text-white">and</strong> executes
            backend business actions — refunds, cancellations, CRM updates — across voice, chat, and email with enterprise-grade governance.
            Unlike traditional chatbots, AutonoCX reasons, remembers, retrieves knowledge, and takes action.
          </p>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "<2s", label: "Response Latency", color: "#06b6d4" },
              { value: "70%", label: "Ticket Deflection", color: "#8b5cf6" },
              { value: "90%+", label: "Action Accuracy", color: "#22c55e" },
              { value: "4 wks", label: "To MVP", color: "#f97316" },
            ].map((m) => (
              <div key={m.label} className="bg-zinc-900/50 border border-white/5 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold" style={{ color: m.color }}>{m.value}</div>
                <div className="text-xs text-zinc-500 mt-1">{m.label}</div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* ── Key Features ─────────────────────────────────── */}
        <section>
          <span className="text-xs font-medium text-violet-400 uppercase tracking-widest">Key Features</span>
          <h2 className="mt-3 text-2xl font-bold">Six Core Modules</h2>
          <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="bg-zinc-900/40 border border-white/5 rounded-xl p-5 hover:border-white/10 transition-colors">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: `${f.color}15`, color: f.color }}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-sm font-semibold text-white mb-1">{f.title}</div>
                  <div className="text-xs text-zinc-500 leading-relaxed">{f.desc}</div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── Architecture Diagram ─────────────────────────── */}
        <section>
          <span className="text-xs font-medium text-emerald-400 uppercase tracking-widest">Infrastructure</span>
          <h2 className="mt-3 text-2xl font-bold mb-6">Hosting & Architecture</h2>
          <DiagramContainer title="Cloud Architecture (GCP)" subtitle="Auto-scaling containers on Google Cloud Run with managed databases" height="h-[550px]">
            <ReactFlow
              nodes={archN} edges={archE} onNodesChange={onArchNC} onEdgesChange={onArchEC}
              nodeTypes={archNodeTypes} fitView fitViewOptions={{ padding: 0.15 }}
              proOptions={{ hideAttribution: true }} nodesDraggable panOnDrag zoomOnScroll={false} zoomOnPinch minZoom={0.3} maxZoom={2}
              className="!bg-transparent"
            >
              <Background color="rgba(255,255,255,0.02)" gap={30} size={1} />
              <Controls showInteractive={false} className="!bg-zinc-900/80 !border-white/10 !rounded-xl [&>button]:!bg-transparent [&>button]:!border-white/5 [&>button]:!text-zinc-400 [&>button:hover]:!bg-white/5" />
            </ReactFlow>
          </DiagramContainer>
        </section>

        {/* ── Request Flow Diagram ─────────────────────────── */}
        <section>
          <span className="text-xs font-medium text-pink-400 uppercase tracking-widest">How It Works</span>
          <h2 className="mt-3 text-2xl font-bold mb-6">Chat Request Flow</h2>
          <p className="text-sm text-zinc-400 mb-4">Every user message goes through this pipeline. Steps 2a and 2b run in parallel for &lt;2s latency.</p>
          <DiagramContainer title="" height="h-[250px]">
            <ReactFlow
              nodes={flN} edges={flE} onNodesChange={onFlNC} onEdgesChange={onFlEC}
              nodeTypes={flowNodeTypes} fitView fitViewOptions={{ padding: 0.2 }}
              proOptions={{ hideAttribution: true }} nodesDraggable panOnDrag zoomOnScroll={false} zoomOnPinch minZoom={0.5} maxZoom={2}
              className="!bg-transparent"
            >
              <Background color="rgba(255,255,255,0.02)" gap={30} size={1} />
            </ReactFlow>
          </DiagramContainer>
        </section>

        {/* ── Timeline ─────────────────────────────────────── */}
        <section>
          <span className="text-xs font-medium text-orange-400 uppercase tracking-widest">Timeline</span>
          <h2 className="mt-3 text-2xl font-bold mb-6">4-Week Delivery Plan</h2>
          <DiagramContainer title="" subtitle="Each week builds on the previous — continuous integration and testing throughout" height="h-[300px]">
            <ReactFlow
              nodes={tlN} edges={tlE} onNodesChange={onTlNC} onEdgesChange={onTlEC}
              nodeTypes={timelineNodeTypes} fitView fitViewOptions={{ padding: 0.2 }}
              proOptions={{ hideAttribution: true }} nodesDraggable panOnDrag zoomOnScroll={false} zoomOnPinch minZoom={0.5} maxZoom={2}
              className="!bg-transparent"
            >
              <Background color="rgba(255,255,255,0.02)" gap={30} size={1} />
            </ReactFlow>
          </DiagramContainer>
        </section>

        {/* ── Milestones & Deliverables ────────────────────── */}
        <section>
          <span className="text-xs font-medium text-cyan-400 uppercase tracking-widest">Deliverables</span>
          <h2 className="mt-3 text-2xl font-bold mb-6">What You Get</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {deliverables.map((d) => (
              <div key={d.phase} className="bg-zinc-900/40 border border-white/5 rounded-xl p-6">
                <div className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                  <Rocket className="w-4 h-4 text-violet-400" />
                  {d.phase}
                </div>
                <div className="space-y-2">
                  {d.items.map((item) => (
                    <div key={item} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 mt-0.5 text-emerald-400 flex-shrink-0" />
                      <span className="text-sm text-zinc-400">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Tech Stack ───────────────────────────────────── */}
        <section>
          <span className="text-xs font-medium text-fuchsia-400 uppercase tracking-widest">Technology</span>
          <h2 className="mt-3 text-2xl font-bold mb-6">Tech Stack</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { cat: "Frontend", items: ["Next.js 16", "React 19", "Tailwind CSS 4", "Framer Motion"], color: "#8b5cf6" },
              { cat: "Backend", items: ["FastAPI", "Python 3.11+", "SQLAlchemy 2.0", "Pydantic v2"], color: "#f97316" },
              { cat: "AI / ML", items: ["LiteLLM", "ChromaDB", "Tiktoken", "PyMuPDF"], color: "#ec4899" },
              { cat: "Infrastructure", items: ["GCP Cloud Run", "Cloud SQL (PG)", "Secret Manager", "GitHub Actions CI"], color: "#22c55e" },
            ].map((s) => (
              <div key={s.cat} className="bg-zinc-900/40 border border-white/5 rounded-xl p-5">
                <div className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: s.color }}>{s.cat}</div>
                <div className="space-y-1.5">
                  {s.items.map((item) => (
                    <div key={item} className="text-sm text-zinc-400">{item}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Budget ───────────────────────────────────────── */}
        <section>
          <span className="text-xs font-medium text-amber-400 uppercase tracking-widest">Investment</span>
          <h2 className="mt-3 text-2xl font-bold mb-6">Engagement Options</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-zinc-900/40 border border-cyan-500/20 rounded-xl p-6">
              <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2">Option A — POC First</div>
              <div className="text-2xl font-bold text-white mb-1">2-Week Proof of Concept</div>
              <p className="text-sm text-zinc-400 mb-4">Working chat API with multi-LLM routing, intent classification, RAG retrieval, and streaming. Demonstrates core intelligence before committing to full build.</p>
              <div className="space-y-2">
                {["Fully functional API (Swagger docs)", "LLM routing with 4 providers", "RAG knowledge base ingestion", "SSE streaming chat", "Intent + sentiment detection"].map((i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-zinc-300">
                    <Check className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" /> {i}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-zinc-900/40 border border-violet-500/20 rounded-xl p-6">
              <div className="text-xs font-bold text-violet-400 uppercase tracking-wider mb-2">Option B — Full MVP</div>
              <div className="text-2xl font-bold text-white mb-1">4-Week Complete Build</div>
              <p className="text-sm text-zinc-400 mb-4">End-to-end platform with admin dashboard, chat widget, analytics, action execution, and GCP deployment. Production-ready MVP.</p>
              <div className="space-y-2">
                {["Everything in POC", "Admin dashboard + analytics", "Chat widget (embeddable)", "Action execution engine", "Long-term memory system", "Cloud Run deployment", "CI/CD pipeline"].map((i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-zinc-300">
                    <Check className="w-3.5 h-3.5 text-violet-400 flex-shrink-0" /> {i}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Progress ─────────────────────────────────────── */}
        <section className="bg-zinc-900/30 border border-white/5 rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
              <GitBranch className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Work Already Completed</div>
              <div className="text-xs text-zinc-500">Phase 1 foundation is built and functional</div>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { title: "Database Layer", items: ["7 SQLAlchemy models", "Alembic migrations", "PostgreSQL + SQLite dev"] },
              { title: "LLM Router", items: ["4 providers (OpenAI, Anthropic, Ollama, Together)", "Cost-based routing", "Automatic fallback chain"] },
              { title: "Chat API", items: ["Conversation CRUD", "Message send + history", "SSE streaming endpoint", "FastAPI + Pydantic schemas"] },
            ].map((g) => (
              <div key={g.title} className="bg-black/30 rounded-xl p-4 border border-white/5">
                <div className="text-xs font-semibold text-emerald-400 mb-2">{g.title}</div>
                <div className="space-y-1">
                  {g.items.map((i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-zinc-400">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500 flex-shrink-0" /> {i}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Footer ───────────────────────────────────────── */}
        <footer className="text-center py-8 border-t border-white/5">
          <p className="text-sm text-zinc-500">
            Ready to proceed? Let&apos;s start with the POC and prove the value.
          </p>
          <p className="text-xs text-zinc-700 mt-2">AutonoCX Technical Proposal &middot; March 2026</p>
        </footer>
      </div>
    </div>
  );
}
