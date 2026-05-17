import { ExternalLink, FileDown, ShieldAlert } from 'lucide-react'
import { legalReferences } from '../data/legalContent'
import type { ProcedureNode, VisualizationLayer } from '../types'
import { exportElementToPdf } from '../utils/exportFichaPdf'

interface InsightPanelProps {
  node: ProcedureNode
  layer: VisualizationLayer
}

export function InsightPanel({ node, layer }: InsightPanelProps) {
  const articles = node.articleIds.map((id) => legalReferences[id]).filter(Boolean)
  const strategic = layer === 'estrategico' || layer === 'litigacion'
  const doctrinal = layer === 'doctrinal'

  return (
    <div id="selected-node-card" className="space-y-4 p-4">
      <div>
        <p className="text-xs uppercase tracking-[0.22em] text-emerald-200/70">{node.phase}</p>
        <h2 className="mt-1 text-xl font-semibold text-white">{node.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">{node.summary}</p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Metric label="Plazo" value={node.plazo} />
        <Metric label="XP" value={`${node.xp}`} />
      </div>

      <Section title="Efectos" items={node.effects} />
      <Section title="Derechos del interesado" items={node.rights} />

      {strategic && (
        <>
          <Section title="Riesgos" items={node.risks} tone="amber" />
          <Section title="Vicios atacables" items={node.vices} tone="red" />
          <Section title="Remedios" items={node.remedies} tone="emerald" />
          <Section title="Litigacion" items={node.litigationAngles} tone="sky" />
        </>
      )}

      {doctrinal && (
        <>
          <Section title="Principios" items={node.principles} tone="sky" />
          <Section title="Notas doctrinales" items={node.doctrinalNotes} tone="emerald" />
        </>
      )}

      <div className="rounded-md border border-white/10 bg-white/[0.03] p-3">
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-white">
          <ShieldAlert className="size-4 text-amber-300" />
          Jurisprudencia
        </div>
        <p className="text-xs leading-relaxed text-slate-400">
          Pendiente de carga con fuente oficial. No se muestran fallos o dictamenes sin verificacion.
        </p>
      </div>

      <div className="space-y-2">
        <div className="text-sm font-semibold text-white">Articulos conectados</div>
        {articles.map((article) => (
          <a
            key={article.id}
            href={article.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="block rounded-md border border-white/10 bg-white/[0.03] p-3 transition hover:border-emerald-300/40"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-white">
                {article.norma} art. {article.articulo}
              </span>
              <ExternalLink className="size-3.5 text-slate-500" />
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">{article.simple}</p>
          </a>
        ))}
      </div>

      <button
        type="button"
        className="tactical-button w-full"
        onClick={() => void exportElementToPdf('selected-node-card', `ficha-${node.id}.pdf`)}
      >
        <FileDown className="size-4" />
        Exportar ficha PDF
      </button>
    </div>
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-white/10 bg-white/[0.03] p-3">
      <div className="text-[11px] uppercase tracking-[0.18em] text-slate-500">{label}</div>
      <div className="mt-1 line-clamp-3 text-xs font-semibold text-white">{value}</div>
    </div>
  )
}

function Section({ title, items, tone = 'slate' }: { title: string; items: string[]; tone?: 'slate' | 'amber' | 'red' | 'emerald' | 'sky' }) {
  const toneClass =
    tone === 'amber'
      ? 'border-amber-300/20 bg-amber-300/5 text-amber-100'
      : tone === 'red'
        ? 'border-red-300/20 bg-red-300/5 text-red-100'
        : tone === 'emerald'
          ? 'border-emerald-300/20 bg-emerald-300/5 text-emerald-100'
          : tone === 'sky'
            ? 'border-sky-300/20 bg-sky-300/5 text-sky-100'
            : 'border-white/10 bg-white/[0.03] text-slate-300'

  return (
    <div>
      <div className="mb-2 text-sm font-semibold text-white">{title}</div>
      <div className="grid gap-2">
        {items.map((item) => (
          <div key={item} className={`rounded-md border px-3 py-2 text-xs leading-relaxed ${toneClass}`}>
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}
