import { useMemo } from 'react'
import {
  Background,
  Controls,
  Handle,
  MiniMap,
  Position,
  ReactFlow,
  type Edge,
  type Node,
  type NodeProps,
  type NodeTypes,
} from '@xyflow/react'
import { AlertTriangle, BookOpen, Clock3, Scale, ShieldCheck } from 'lucide-react'
import { legalReferences, procedureEdges, proceduralNodes } from '../data/legalContent'
import type { ProcedureNode, VisualizationLayer } from '../types'

type ProcedureFlowData = ProcedureNode & Record<string, unknown>
type ProcedureFlowNode = Node<ProcedureFlowData, 'procedure'>

interface ProceduralMapProps {
  layer: VisualizationLayer
  selectedNodeId: string
  onSelectNode: (node: ProcedureNode) => void
}

const nodeTypes: NodeTypes = {
  procedure: ProcedureNodeCard,
}

export function ProceduralMap({ layer, selectedNodeId, onSelectNode }: ProceduralMapProps) {
  const flowNodes = useMemo<ProcedureFlowNode[]>(
    () =>
      proceduralNodes.map((node) => ({
        id: node.id,
        type: 'procedure',
        position: node.position,
        data: node as ProcedureFlowData,
        selected: node.id === selectedNodeId,
      })),
    [selectedNodeId],
  )

  const flowEdges = useMemo<Edge[]>(
    () =>
      procedureEdges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        label: edge.label,
        animated: edge.kind === 'risk' || edge.kind === 'remedy',
        type: 'smoothstep',
        style: {
          stroke:
            edge.kind === 'risk'
              ? '#f59e0b'
              : edge.kind === 'remedy'
                ? '#34d399'
                : edge.kind === 'branch'
                  ? '#38bdf8'
                  : '#64748b',
          strokeWidth: edge.kind === 'normal' ? 1.8 : 2.4,
        },
        labelStyle: { fill: '#cbd5e1', fontSize: 11, fontWeight: 700 },
        labelBgStyle: { fill: '#071017', fillOpacity: 0.85 },
      })),
    [],
  )

  return (
    <div className="relative h-[760px] min-h-[70vh] map-grid">
      <div className="absolute left-4 top-4 z-10 rounded-md border border-white/10 bg-[#071017]/90 px-3 py-2 text-xs text-slate-300 backdrop-blur">
        <span className="font-semibold text-white">Capa activa:</span> {layer}
      </div>
      <ReactFlow
        nodes={flowNodes}
        edges={flowEdges}
        nodeTypes={nodeTypes}
        fitView
        minZoom={0.22}
        maxZoom={1.4}
        onNodeClick={(_, node) => onSelectNode(node.data)}
        proOptions={{ hideAttribution: true }}
      >
        <Background color="rgba(148,163,184,0.18)" gap={28} />
        <MiniMap
          pannable
          zoomable
          nodeColor={(node) => {
            const data = node.data as unknown as ProcedureNode
            if (data.severity === 'critical') return '#f87171'
            if (data.severity === 'remedy') return '#34d399'
            if (data.severity === 'risk') return '#fbbf24'
            return '#38bdf8'
          }}
        />
        <Controls />
      </ReactFlow>
    </div>
  )
}

function ProcedureNodeCard({ data, selected }: NodeProps<ProcedureFlowNode>) {
  const node = data as unknown as ProcedureNode
  const articles = node.articleIds.map((id) => legalReferences[id]).filter(Boolean)
  const severityClass =
    node.severity === 'critical'
      ? 'border-red-300/45 shadow-[0_0_35px_rgba(248,113,113,0.16)]'
      : node.severity === 'risk'
        ? 'border-amber-300/45 shadow-[0_0_35px_rgba(251,191,36,0.14)]'
        : node.severity === 'remedy'
          ? 'border-emerald-300/45 shadow-[0_0_35px_rgba(52,211,153,0.14)]'
          : 'border-sky-300/30'

  return (
    <article
      className={`rounded-lg border bg-[#09131a]/95 p-3 text-left backdrop-blur ${severityClass} ${
        selected ? 'ring-2 ring-emerald-300/70' : ''
      }`}
    >
      <Handle type="target" position={Position.Left} className="!border-slate-900 !bg-emerald-300" />
      <Handle type="source" position={Position.Right} className="!border-slate-900 !bg-sky-300" />
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">{node.phase}</p>
          <h3 className="mt-1 text-base font-semibold leading-tight text-white">{node.shortTitle}</h3>
        </div>
        <NodeIcon severity={node.severity} />
      </div>
      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-300">{node.summary}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {articles.slice(0, 3).map((article) => (
          <span key={article.id} className="badge">
            {article.norma.replace('Ley ', 'L.')} {article.articulo}
          </span>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
        <div className="rounded border border-white/10 bg-white/[0.03] p-2 text-slate-400">
          <Clock3 className="mb-1 size-3 text-emerald-300" />
          <span className="line-clamp-2">{node.plazo}</span>
        </div>
        <div className="rounded border border-white/10 bg-white/[0.03] p-2 text-slate-400">
          <BookOpen className="mb-1 size-3 text-sky-300" />
          {node.articleIds.length} normas
        </div>
      </div>
    </article>
  )
}

function NodeIcon({ severity }: { severity: ProcedureNode['severity'] }) {
  if (severity === 'critical') return <AlertTriangle className="size-5 text-red-300" />
  if (severity === 'remedy') return <ShieldCheck className="size-5 text-emerald-300" />
  if (severity === 'risk') return <AlertTriangle className="size-5 text-amber-300" />
  return <Scale className="size-5 text-sky-300" />
}
