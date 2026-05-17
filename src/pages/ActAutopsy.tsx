import { useState } from 'react'
import { AlertTriangle, CheckCircle2, ScanLine } from 'lucide-react'
import { actElements, legalReferences } from '../data/legalContent'

export function ActAutopsy() {
  const [failedIds, setFailedIds] = useState<string[]>(['motivacion'])

  function toggleFailure(id: string) {
    setFailedIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))
  }

  return (
    <div className="min-h-[760px] p-5">
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.22em] text-emerald-200/70">Autopsia del acto administrativo</p>
        <h2 className="mt-1 text-2xl font-semibold text-white">Desarma competencia, forma, motivacion y finalidad</h2>
      </div>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
        <section className="relative min-h-[580px] rounded-lg border border-white/10 bg-[#09131a] p-5">
          <div className="absolute left-1/2 top-1/2 grid size-56 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-emerald-300/30 bg-[#071017] text-center">
            <ScanLine className="mb-2 size-10 text-emerald-300" />
            <div className="px-6 text-lg font-semibold text-white">Acto administrativo</div>
            <p className="mt-2 px-8 text-xs text-slate-400">presuncion de legalidad bajo examen</p>
          </div>
          {actElements.map((element, index) => {
            const angle = (index / actElements.length) * Math.PI * 2 - Math.PI / 2
            const x = Math.cos(angle) * 260
            const y = Math.sin(angle) * 210
            const failed = failedIds.includes(element.id)
            return (
              <button
                key={element.id}
                type="button"
                className={`absolute left-1/2 top-1/2 w-44 rounded-lg border p-3 text-left transition ${
                  failed
                    ? 'border-red-300/60 bg-red-300/10 text-red-50 shadow-[0_0_40px_rgba(248,113,113,0.2)]'
                    : 'border-white/10 bg-[#071017] text-slate-200 hover:border-emerald-300/40'
                }`}
                style={{ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }}
                onClick={() => toggleFailure(element.id)}
              >
                <div className="flex items-center gap-2 text-sm font-semibold">
                  {failed ? <AlertTriangle className="size-4" /> : <CheckCircle2 className="size-4 text-emerald-300" />}
                  {element.label}
                </div>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed opacity-80">{element.description}</p>
              </button>
            )
          })}
        </section>

        <aside className="space-y-3">
          {actElements.map((element) => {
            const failed = failedIds.includes(element.id)
            const articles = element.articleIds.map((id) => legalReferences[id]).filter(Boolean)
            return (
              <article
                key={element.id}
                className={`rounded-lg border p-4 ${
                  failed ? 'border-red-300/35 bg-red-300/10' : 'border-white/10 bg-white/[0.03]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-semibold text-white">{element.label}</h3>
                  <span className={failed ? 'badge border-red-300/30 text-red-100' : 'badge'}>{failed ? 'Falla' : 'OK'}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{failed ? element.failure : element.description}</p>
                {failed && <p className="mt-2 text-xs leading-relaxed text-red-100">{element.consequence}</p>}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {articles.map((article) => (
                    <span key={article.id} className="badge">
                      {article.norma} {article.articulo}
                    </span>
                  ))}
                </div>
              </article>
            )
          })}
        </aside>
      </div>
    </div>
  )
}
