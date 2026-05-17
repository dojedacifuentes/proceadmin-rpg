import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Mountain, Scale } from 'lucide-react'
import { expropriationStages, legalReferences } from '../data/legalContent'

export function ExpropriationCinematic() {
  const [selectedId, setSelectedId] = useState(expropriationStages[0].id)
  const selected = expropriationStages.find((stage) => stage.id === selectedId) ?? expropriationStages[0]

  return (
    <div className="min-h-[760px] p-5">
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.22em] text-emerald-200/70">Expropiacion cinematica</p>
        <h2 className="mt-1 text-2xl font-semibold text-white">Territorio, acto, indemnizacion y reclamos</h2>
      </div>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_380px]">
        <section className="relative h-[620px] overflow-hidden rounded-lg border border-white/10 bg-[#0b1519]">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(52,211,153,0.12),transparent_35%),linear-gradient(45deg,rgba(56,189,248,0.12),transparent_45%)]" />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M5 65 C20 42 35 70 48 42 C61 15 77 39 94 24" fill="none" stroke="rgba(52,211,153,0.35)" strokeWidth="0.8" />
            <path d="M8 84 C26 72 38 82 54 70 C70 56 78 78 96 58" fill="none" stroke="rgba(56,189,248,0.24)" strokeWidth="0.8" />
            <path d="M24 22 L72 18 L82 62 L34 76 Z" fill="rgba(251,191,36,0.08)" stroke="rgba(251,191,36,0.45)" strokeWidth="0.7" />
            <path d="M48 18 L56 74" stroke="rgba(248,113,113,0.55)" strokeWidth="1.2" strokeDasharray="2 2" />
          </svg>
          <div className="absolute left-[34%] top-[35%] rounded-md border border-amber-300/40 bg-amber-300/10 px-3 py-2 text-xs font-semibold text-amber-100">
            Predio afectado
          </div>
          <div className="absolute left-[55%] top-[55%] rounded-md border border-red-300/40 bg-red-300/10 px-3 py-2 text-xs font-semibold text-red-100">
            Franja expropiada
          </div>
          <Mountain className="absolute bottom-6 left-6 size-12 text-emerald-200/30" />
          {expropriationStages.map((stage, index) => (
            <motion.button
              key={stage.id}
              type="button"
              className={`absolute z-10 w-36 rounded-md border p-2 text-left ${
                selectedId === stage.id
                  ? 'border-emerald-300 bg-emerald-300/15 text-white'
                  : 'border-white/10 bg-[#071017]/90 text-slate-300 hover:border-emerald-300/40'
              }`}
              style={{ left: `${stage.coordinates.x}%`, top: `${stage.coordinates.y}%`, transform: 'translate(-50%, -50%)' }}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              onClick={() => setSelectedId(stage.id)}
            >
              <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                <MapPin className="size-3.5 text-emerald-300" />
                {stage.title}
              </div>
            </motion.button>
          ))}
        </section>

        <aside className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Scale className="size-4 text-emerald-300" />
            {selected.title}
          </div>
          <div className="mt-4 space-y-3">
            <Info label="Organo" value={selected.organ} />
            <Info label="Plazo / regla" value={selected.deadline} />
            <Info label="Conflicto destacable" value={selected.conflict} tone="amber" />
            <div className="rounded-md border border-white/10 bg-[#081116] p-3">
              <div className="mb-2 text-[11px] uppercase tracking-[0.18em] text-slate-500">Derechos</div>
              <ul className="space-y-2 text-sm text-slate-300">
                {selected.rights.map((right) => (
                  <li key={right}>- {right}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-2">
              {selected.articleIds.map((id) => {
                const article = legalReferences[id]
                return (
                  <a key={id} className="badge hover:border-emerald-300/40" href={article?.sourceUrl} target="_blank" rel="noreferrer">
                    {article?.norma} {article?.articulo}
                  </a>
                )
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

function Info({ label, value, tone = 'slate' }: { label: string; value: string; tone?: 'slate' | 'amber' }) {
  return (
    <div className={`rounded-md border p-3 ${tone === 'amber' ? 'border-amber-300/20 bg-amber-300/5' : 'border-white/10 bg-[#081116]'}`}>
      <div className="text-[11px] uppercase tracking-[0.18em] text-slate-500">{label}</div>
      <p className="mt-1 text-sm leading-relaxed text-slate-300">{value}</p>
    </div>
  )
}
