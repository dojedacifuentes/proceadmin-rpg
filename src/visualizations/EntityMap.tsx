import { motion } from 'framer-motion'
import { Building2, ShieldCheck } from 'lucide-react'
import { entityNodes } from '../data/legalContent'

export function EntityMap() {
  return (
    <div className="min-h-[760px] p-5">
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.22em] text-emerald-200/70">Mapa de entidades</p>
        <h2 className="mt-1 text-2xl font-semibold text-white">Competencias, controles y relaciones</h2>
      </div>
      <div className="relative h-[620px] overflow-hidden rounded-lg border border-white/10 bg-[#09131a] map-grid">
        <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
          <line x1="44%" y1="52%" x2="70%" y2="32%" stroke="rgba(52,211,153,0.35)" strokeWidth="2" />
          <line x1="44%" y1="52%" x2="76%" y2="72%" stroke="rgba(56,189,248,0.35)" strokeWidth="2" />
          <line x1="20%" y1="72%" x2="76%" y2="72%" stroke="rgba(248,113,113,0.3)" strokeWidth="2" />
          <line x1="18%" y1="24%" x2="44%" y2="52%" stroke="rgba(148,163,184,0.35)" strokeWidth="2" />
          <line x1="48%" y1="18%" x2="44%" y2="52%" stroke="rgba(251,191,36,0.35)" strokeWidth="2" />
        </svg>
        {entityNodes.map((entity, index) => (
          <motion.article
            key={entity.id}
            className="absolute w-64 rounded-lg border border-white/10 bg-[#071017]/94 p-4 shadow-xl"
            style={{ left: `${entity.x}%`, top: `${entity.y}%`, transform: 'translate(-50%, -50%)' }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Building2 className="size-4 text-emerald-300" />
              {entity.label}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">{entity.role}</p>
            <div className="mt-3 grid gap-2">
              <EntityList label="Potestades" items={entity.powers} />
              <EntityList label="Controles" items={entity.controls} />
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  )
}

function EntityList({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="rounded-md border border-white/10 bg-white/[0.03] p-2">
      <div className="mb-1 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-slate-500">
        <ShieldCheck className="size-3 text-sky-300" />
        {label}
      </div>
      <p className="text-[11px] leading-relaxed text-slate-300">{items.join(' · ')}</p>
    </div>
  )
}
