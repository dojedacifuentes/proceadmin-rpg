import { TrainFront } from 'lucide-react'
import { proceduralNodes } from '../data/legalContent'
import type { ProcedureNode } from '../types'

interface MetroMapProps {
  selectedNodeId: string
  onSelectNode: (node: ProcedureNode) => void
}

const metroLines = [
  ['inicio', 'admisibilidad', 'instruccion', 'resolucion', 'notificacion', 'recursos', 'ejecucion'],
  ['admisibilidad', 'subsanacion', 'instruccion'],
  ['instruccion', 'prueba', 'resolucion'],
  ['instruccion', 'informes', 'resolucion'],
  ['resolucion', 'silencio', 'recursos'],
]

export function MetroMap({ selectedNodeId, onSelectNode }: MetroMapProps) {
  return (
    <div className="min-h-[760px] p-5">
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.22em] text-emerald-200/70">Procedimiento como metro</p>
        <h2 className="mt-1 text-2xl font-semibold text-white">Estaciones criticas y desvios</h2>
      </div>
      <div className="space-y-6 overflow-x-auto rounded-lg border border-white/10 bg-[#09131a] p-5">
        {metroLines.map((line, lineIndex) => (
          <div key={line.join('-')} className="min-w-[960px]">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              <TrainFront className="size-4 text-emerald-300" />
              Linea {lineIndex + 1}
            </div>
            <div className="relative flex items-center justify-between">
              <div
                className={`absolute left-5 right-5 top-1/2 h-1 -translate-y-1/2 rounded-full ${
                  lineIndex === 0
                    ? 'bg-emerald-300'
                    : lineIndex === 1
                      ? 'bg-amber-300'
                      : lineIndex === 2
                        ? 'bg-sky-300'
                        : lineIndex === 3
                          ? 'bg-violet-300'
                          : 'bg-red-300'
                }`}
              />
              {line.map((nodeId) => {
                const node = proceduralNodes.find((item) => item.id === nodeId)
                if (!node) return null
                const active = selectedNodeId === node.id
                return (
                  <button
                    key={`${lineIndex}-${node.id}`}
                    type="button"
                    className={`relative z-10 flex w-28 flex-col items-center gap-2 rounded-md border bg-[#071017] p-3 text-center ${
                      active ? 'border-emerald-300 text-white' : 'border-white/10 text-slate-300'
                    }`}
                    onClick={() => onSelectNode(node)}
                  >
                    <span className="grid size-7 place-items-center rounded-full border border-current bg-[#071017]" />
                    <span className="text-xs font-semibold">{node.shortTitle}</span>
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
