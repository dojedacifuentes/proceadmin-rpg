import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { GitBranch, RotateCcw } from 'lucide-react'
import { decisionSteps } from '../data/legalContent'

export function DecisionFlow() {
  const [currentId, setCurrentId] = useState('acto-terminal')
  const [history, setHistory] = useState<string[]>(['acto-terminal'])
  const current = useMemo(
    () => decisionSteps.find((step) => step.id === currentId) ?? decisionSteps[0],
    [currentId],
  )

  function choose(nextId: string) {
    if (current.id === 'fin') {
      setCurrentId('acto-terminal')
      setHistory(['acto-terminal'])
      return
    }
    setCurrentId(nextId)
    setHistory((items) => [...items, nextId])
  }

  return (
    <div className="grid min-h-[760px] gap-4 p-5 xl:grid-cols-[minmax(0,1fr)_360px]">
      <section className="rounded-lg border border-white/10 bg-[#09131a] p-5">
        <div className="mb-8 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-emerald-200/70">Flujograma vivo</p>
            <h2 className="mt-1 text-2xl font-semibold text-white">Que recurso procede?</h2>
          </div>
          <button
            type="button"
            className="icon-command"
            title="Reiniciar"
            onClick={() => {
              setCurrentId('acto-terminal')
              setHistory(['acto-terminal'])
            }}
          >
            <RotateCcw className="size-4" />
          </button>
        </div>

        <div className="relative mx-auto max-w-2xl">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-lg border border-emerald-300/35 bg-[#071017] p-6 shadow-[0_0_70px_rgba(52,211,153,0.12)]"
          >
            <div className="mb-4 grid size-12 place-items-center rounded-md border border-emerald-300/30 bg-emerald-300/10">
              <GitBranch className="size-6 text-emerald-200" />
            </div>
            <h3 className="text-2xl font-semibold text-white">{current.question}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{current.explanation}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button type="button" className="tactical-button min-h-14" onClick={() => choose(current.yes)}>
                {current.yesLabel}
              </button>
              <button type="button" className="tactical-button min-h-14" onClick={() => choose(current.no)}>
                {current.noLabel}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <aside className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
        <div className="text-sm font-semibold text-white">Ruta tomada</div>
        <div className="mt-4 space-y-3">
          {history.map((item, index) => {
            const step = decisionSteps.find((candidate) => candidate.id === item)
            return (
              <div key={`${item}-${index}`} className="rounded-md border border-white/10 bg-[#081116] p-3">
                <div className="text-[11px] uppercase tracking-[0.18em] text-slate-500">Paso {index + 1}</div>
                <p className="mt-1 text-sm font-semibold text-white">{step?.question}</p>
              </div>
            )
          })}
        </div>
      </aside>
    </div>
  )
}
