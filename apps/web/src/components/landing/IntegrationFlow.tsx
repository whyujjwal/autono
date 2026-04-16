"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Handle,
  type Node,
  type Edge,
  Position,
  MarkerType,
  useNodesState,
  useEdgesState,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import {
  MessageSquare,
  Phone,
  Mail,
  Brain,
  Database,
  Workflow,
  ShieldCheck,
  Users,
} from "lucide-react";

const handleStyle = {
  background: "transparent",
  border: "none",
  width: 8,
  height: 8,
};

function CustomNode({
  data,
}: {
  data: {
    label: string;
    icon: string;
    color: string;
    subtitle?: string;
    hasSource?: boolean;
    hasTarget?: boolean;
  };
}) {
  const iconMap: Record<string, React.ReactNode> = {
    chat: <MessageSquare className="w-5 h-5" />,
    phone: <Phone className="w-5 h-5" />,
    mail: <Mail className="w-5 h-5" />,
    brain: <Brain className="w-6 h-6" />,
    database: <Database className="w-5 h-5" />,
    workflow: <Workflow className="w-5 h-5" />,
    shield: <ShieldCheck className="w-5 h-5" />,
    users: <Users className="w-5 h-5" />,
  };

  return (
    <div className="relative group cursor-grab active:cursor-grabbing">
      {/* Invisible handles for edge connections */}
      {data.hasTarget !== false && (
        <Handle
          type="target"
          position={Position.Left}
          style={handleStyle}
        />
      )}
      {data.hasSource !== false && (
        <Handle
          type="source"
          position={Position.Right}
          style={handleStyle}
        />
      )}

      <div
        className="px-5 py-4 rounded-2xl border border-white/10 bg-zinc-900/90 backdrop-blur-sm shadow-xl hover:border-white/20 hover:shadow-[0_0_40px_var(--glow)] transition-all duration-300 min-w-[140px] text-center"
        style={
          {
            boxShadow: `0 0 25px ${data.color}10`,
            "--glow": `${data.color}20`,
          } as React.CSSProperties
        }
      >
        <div
          className="w-10 h-10 rounded-xl mx-auto mb-2 flex items-center justify-center"
          style={{ background: `${data.color}20`, color: data.color }}
        >
          {iconMap[data.icon] || <Brain className="w-5 h-5" />}
        </div>
        <div className="text-sm font-medium text-white">{data.label}</div>
        {data.subtitle && (
          <div className="text-xs text-zinc-500 mt-1">{data.subtitle}</div>
        )}
      </div>
    </div>
  );
}

const nodeTypes = { custom: CustomNode };

const initialNodes: Node[] = [
  // Input channels (left) — source only
  {
    id: "web",
    type: "custom",
    position: { x: 0, y: 0 },
    data: { label: "Web Chat", icon: "chat", color: "#06b6d4", hasTarget: false },
  },
  {
    id: "whatsapp",
    type: "custom",
    position: { x: 0, y: 130 },
    data: { label: "WhatsApp", icon: "chat", color: "#22c55e", hasTarget: false },
  },
  {
    id: "voice",
    type: "custom",
    position: { x: 0, y: 260 },
    data: { label: "Voice", icon: "phone", color: "#a855f7", hasTarget: false },
  },
  {
    id: "email",
    type: "custom",
    position: { x: 0, y: 390 },
    data: { label: "Email", icon: "mail", color: "#f59e0b", hasTarget: false },
  },

  // Core engine (center) — both handles
  {
    id: "agent",
    type: "custom",
    position: { x: 300, y: 150 },
    data: {
      label: "AutonoCX Agent",
      icon: "brain",
      color: "#8b5cf6",
      subtitle: "Reasoning + Memory",
    },
  },

  // Processing layer (right-center) — both handles
  {
    id: "rag",
    type: "custom",
    position: { x: 600, y: 30 },
    data: { label: "Knowledge (RAG)", icon: "database", color: "#06b6d4" },
  },
  {
    id: "actions",
    type: "custom",
    position: { x: 600, y: 180 },
    data: {
      label: "Action Engine",
      icon: "workflow",
      color: "#f97316",
      subtitle: "Refunds, Updates...",
    },
  },
  {
    id: "governance",
    type: "custom",
    position: { x: 600, y: 330 },
    data: { label: "Governance", icon: "shield", color: "#ef4444" },
  },

  // Output (far right) — target only
  {
    id: "crm",
    type: "custom",
    position: { x: 900, y: 30 },
    data: { label: "CRM / ERP", icon: "database", color: "#3b82f6", hasSource: false },
  },
  {
    id: "human",
    type: "custom",
    position: { x: 900, y: 180 },
    data: { label: "Human Agent", icon: "users", color: "#ec4899", hasSource: false },
  },
  {
    id: "payment",
    type: "custom",
    position: { x: 900, y: 330 },
    data: { label: "Payment APIs", icon: "workflow", color: "#10b981", hasSource: false },
  },
];

function makeDottedEdge(
  id: string,
  source: string,
  target: string,
  color: string,
  label?: string
): Edge {
  return {
    id,
    source,
    target,
    animated: true,
    style: {
      stroke: color,
      strokeWidth: 2,
      strokeDasharray: "6 4",
    },
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color,
      width: 16,
      height: 16,
    },
    ...(label
      ? {
          label,
          labelStyle: {
            fill: "#a1a1aa",
            fontSize: 11,
            fontWeight: 500,
          },
          labelBgStyle: {
            fill: "#09090b",
            fillOpacity: 0.8,
          },
          labelBgPadding: [6, 4] as [number, number],
          labelBgBorderRadius: 6,
        }
      : {}),
  };
}

const initialEdges: Edge[] = [
  // Channels → Agent
  makeDottedEdge("e1", "web", "agent", "rgba(6,182,212,0.6)"),
  makeDottedEdge("e2", "whatsapp", "agent", "rgba(34,197,94,0.6)"),
  makeDottedEdge("e3", "voice", "agent", "rgba(168,85,247,0.6)"),
  makeDottedEdge("e4", "email", "agent", "rgba(245,158,11,0.6)"),
  // Agent → Processing
  makeDottedEdge("e5", "agent", "rag", "rgba(6,182,212,0.5)", "Retrieval"),
  makeDottedEdge("e6", "agent", "actions", "rgba(249,115,22,0.5)", "Execute"),
  makeDottedEdge(
    "e7",
    "agent",
    "governance",
    "rgba(239,68,68,0.5)",
    "Validate"
  ),
  // Processing → Output
  makeDottedEdge("e8", "rag", "crm", "rgba(59,130,246,0.5)", "Sync"),
  makeDottedEdge(
    "e9",
    "actions",
    "human",
    "rgba(236,72,153,0.5)",
    "Escalation"
  ),
  makeDottedEdge("e10", "actions", "payment", "rgba(16,185,129,0.5)", "Pay"),
  // Governance feedback loop
  makeDottedEdge("e11", "governance", "agent", "rgba(239,68,68,0.3)"),
];

export default function IntegrationFlow() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  return (
    <section id="integration" className="relative py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-violet-400 uppercase tracking-widest">
            Architecture
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
            How It All Connects
          </h2>
          <p className="mt-4 text-lg text-zinc-400 max-w-2xl mx-auto">
            From any channel to any backend system — one intelligent agent
            orchestrates the entire flow.
          </p>
          <p className="mt-2 text-sm text-zinc-600">
            Drag nodes to explore · Scroll to zoom · Pan to navigate
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full h-[600px] rounded-3xl border border-white/5 bg-zinc-950/50 overflow-hidden"
        >
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            nodeTypes={nodeTypes}
            fitView
            fitViewOptions={{ padding: 0.2 }}
            proOptions={{ hideAttribution: true }}
            nodesDraggable={true}
            nodesConnectable={false}
            zoomOnScroll={true}
            panOnDrag={true}
            minZoom={0.3}
            maxZoom={2}
            className="!bg-transparent"
            defaultEdgeOptions={{
              type: "default",
            }}
          >
            <Background color="rgba(255,255,255,0.03)" gap={30} size={1} />
            <Controls
              showInteractive={false}
              className="!bg-zinc-900/80 !border-white/10 !rounded-xl !shadow-2xl [&>button]:!bg-transparent [&>button]:!border-white/5 [&>button]:!text-zinc-400 [&>button:hover]:!bg-white/5 [&>button:hover]:!text-white"
            />
            <MiniMap
              nodeColor={(n) => {
                const color = (n.data as { color?: string })?.color;
                return color || "#8b5cf6";
              }}
              maskColor="rgba(0,0,0,0.85)"
              className="!bg-zinc-900/80 !border-white/10 !rounded-xl"
              pannable
              zoomable
            />
          </ReactFlow>
        </motion.div>
      </div>
    </section>
  );
}
