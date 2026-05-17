import { motion } from 'framer-motion'
import { AlertCircle, Clock3 } from 'lucide-react'
import { timelineEvents, proceduralNodes } from '../data/legalContent'
import type { ProcedureNode } from '../types'

interface TimelineViewProps {
  selectedNodeId: string
  onSelectNode: (node: ProcedureNode) => void
}

export function TimelineView({ selectedNodeId, onSelectNode }: TimelineViewProps) {
  return (
    <div className="min-h-[760px] p-5">
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.22em] text-emerald-200/70">Cronologia interactiva</p>
        <h2 className="mt-1 text-2xl font-semibold text-white">Plazos, suspensiones y consecuencias</h2>
      </div>
      <div className="relative overflow-x-auto pb-4">
        <div className="absolute left-6 right-6 top-[74px] h-px bg-gradient-to-r from-emerald-300/60 via-sky-300/40 to-amber-300/50" />
        <div className="grid min-w-[980px] grid-cols-7 gap-3">
          {timelineEvents.map((event, index) => {
            const node = proceduralNodes.find((item) => item.id === event.nodeId)
            const active = event.nodeId === selectedNodeId
            return (
              <motion.article
                key={event.id}
                className={`relative rounded-lg border bg-[#09131a] p-4 ${
                  active ? 'border-emerald-300/60' : 'border-white/10'
                }`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <button
                  type="button"
                  className="absolute left-1/2 top-[58px] z-10 grid size-8 -translate-x-1/2 place-items-center rounded-full border border-emerald-300/40 bg-[#071017] text-emerald-200"
                  onClick={() => node && onSelectNode(node)}
                  title="Abrir etapa"
                >
                  <Clock3 className="size-4" />
                </button>
                <div className="mb-14">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200/70">{event.day}</div>
                  <h3 className="mt-2 min-h-[44px] text-sm font-semibold text-white">{event.title}</h3>
                </div>
                <div className="space-y-3 text-xs leading-relaxed text-slate-300">
                  <Info label="Regla" value={event.rule} />
                  <Info label="Plazo" value={event.deadline} />
                  <Info label="Si falla" value={event.ifMissed} danger />
                  <Info label="Suspende/interrumpe" value={event.suspendsOrInterrupts} />
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function Info({ label, value, danger = false }: { label: string; value: string; danger?: boolean }) {
  return (
    <div className="rounded-md border border-white/10 bg-white/[0.03] p-2">
      <div className="mb-1 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-slate-500">
        {danger && <AlertCircle className="size-3 text-amber-300" />}
        {label}
      </div>
      <p>{value}</p>
    </div>
  )
}
