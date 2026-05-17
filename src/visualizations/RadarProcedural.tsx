import { motion } from 'framer-motion'
import { BookOpen, Clock3, Gavel, Landmark, Scale, ShieldAlert, Sparkles, UserCheck } from 'lucide-react'
import { legalReferences } from '../data/legalContent'
import type { ProcedureNode, VisualizationLayer } from '../types'

interface RadarProceduralProps {
  node: ProcedureNode
  layer: VisualizationLayer
}

const orbitIcons = [BookOpen, Clock3, UserCheck, ShieldAlert, Scale, Gavel, Landmark, Sparkles]

export function RadarProcedural({ node, layer }: RadarProceduralProps) {
  const orbitItems = [
    { label: 'Articulos', value: node.articleIds.map((id) => legalReferences[id]?.articulo).filter(Boolean).join(', ') },
    { label: 'Plazo', value: node.plazo },
    { label: 'Derechos', value: `${node.rights.length} activos` },
    { label: 'Vicios', value: `${node.vices.length} riesgos` },
    { label: 'Recursos', value: node.remedies[0] ?? 'Analizar' },
    { label: 'Principios', value: node.principles.slice(0, 2).join(' + ') },
    { label: 'Entidades', value: node.entities.slice(0, 2).join(', ') },
    { label: 'Capa', value: layer },
  ]

  return (
    <div className="relative h-[360px] overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_center,rgba(52,211,153,0.14),transparent_62%)]">
      <div className="absolute inset-8 rounded-full border border-emerald-300/20" />
      <div className="absolute inset-16 rounded-full border border-sky-300/10" />
      <motion.div
        className="absolute left-1/2 top-1/2 grid size-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-emerald-300/40 bg-[#071017] text-center shadow-[0_0_50px_rgba(52,211,153,0.22)]"
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-emerald-200/70">Nodo</p>
          <p className="mt-1 px-3 text-sm font-semibold leading-tight text-white">{node.shortTitle}</p>
        </div>
      </motion.div>
      {orbitItems.map((item, index) => {
        const angle = (index / orbitItems.length) * Math.PI * 2 - Math.PI / 2
        const radius = 128
        const x = Math.cos(angle) * radius
        const y = Math.sin(angle) * radius
        const Icon = orbitIcons[index]
        return (
          <motion.div
            key={item.label}
            className="absolute left-1/2 top-1/2 w-[112px] rounded-md border border-white/10 bg-[#09131a]/90 p-2 text-left backdrop-blur"
            style={{ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.04 }}
          >
            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-slate-500">
              <Icon className="size-3 text-emerald-300" />
              {item.label}
            </div>
            <p className="mt-1 line-clamp-2 text-[11px] font-semibold leading-tight text-slate-200">{item.value}</p>
          </motion.div>
        )
      })}
    </div>
  )
}
