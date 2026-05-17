import { Printer } from 'lucide-react'

const checklistItems = [
  'Identificar organo competente y norma habilitante.',
  'Distinguir acto tramite, terminal o tramite cualificado.',
  'Verificar expediente, interesados y derecho a aportar antecedentes.',
  'Controlar computo de plazos desde notificacion o publicacion.',
  'Revisar motivacion, congruencia y recursos indicados.',
  'Separar invalidacion, revocacion, reposicion, jerarquico y revision.',
  'En expropiacion, separar legalidad del acto y monto indemnizatorio.',
]

export function Checklist() {
  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-emerald-200/70">Imprimible</p>
          <h2 className="mt-1 text-xl font-semibold text-white">Checklist de examen oral</h2>
        </div>
        <button type="button" className="icon-command no-print" onClick={() => window.print()} title="Imprimir">
          <Printer className="size-4" />
        </button>
      </div>
      <div className="mt-4 space-y-3">
        {checklistItems.map((item, index) => (
          <label key={item} className="flex items-start gap-3 rounded-md border border-white/10 bg-[#081116] p-3">
            <input className="mt-1 accent-emerald-300" type="checkbox" />
            <span className="text-sm leading-relaxed text-slate-300">
              <strong className="text-white">{index + 1}.</strong> {item}
            </span>
          </label>
        ))}
      </div>
    </section>
  )
}
