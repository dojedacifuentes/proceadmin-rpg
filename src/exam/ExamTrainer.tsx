import { useState } from 'react'
import { Eye, EyeOff, Mic2 } from 'lucide-react'
import { examQuestions, legalReferences } from '../data/legalContent'

export function ExamTrainer() {
  const [questionId, setQuestionId] = useState(examQuestions[0].id)
  const [mode, setMode] = useState<'hidden' | 'structure' | 'answer'>('hidden')
  const question = examQuestions.find((item) => item.id === questionId) ?? examQuestions[0]

  return (
    <div className="grid min-h-[760px] gap-4 p-5 xl:grid-cols-[320px_minmax(0,1fr)]">
      <aside className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
        <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
          <Mic2 className="size-4 text-emerald-300" />
          Preguntas de grado
        </div>
        <div className="space-y-2">
          {examQuestions.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`w-full rounded-md border p-3 text-left ${
                questionId === item.id ? 'border-emerald-300/60 bg-emerald-300/10' : 'border-white/10 bg-[#081116]'
              }`}
              onClick={() => {
                setQuestionId(item.id)
                setMode('hidden')
              }}
            >
              <span className="text-sm font-semibold text-white">{item.title}</span>
            </button>
          ))}
        </div>
      </aside>

      <section className="rounded-lg border border-white/10 bg-[#09131a] p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-emerald-200/70">Simulador oral</p>
            <h2 className="mt-1 text-2xl font-semibold text-white">{question.title}</h2>
          </div>
          <div className="flex gap-2">
            <button type="button" className="icon-command" onClick={() => setMode('hidden')} title="Ocultar">
              <EyeOff className="size-4" />
            </button>
            <button type="button" className="icon-command" onClick={() => setMode('structure')} title="Ver estructura">
              <Eye className="size-4" />
            </button>
          </div>
        </div>
        <div className="mt-5 rounded-lg border border-white/10 bg-[#071017] p-5">
          <div className="text-[11px] uppercase tracking-[0.2em] text-slate-500">Pregunta</div>
          <p className="mt-2 text-xl font-semibold leading-relaxed text-white">{question.prompt}</p>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
            <div className="mb-3 text-sm font-semibold text-white">Estructura minima</div>
            {mode === 'hidden' ? (
              <HiddenBox />
            ) : (
              <ol className="space-y-2 text-sm text-slate-300">
                {question.minimumStructure.map((item, index) => (
                  <li key={item}>
                    <span className="font-semibold text-emerald-200">{index + 1}.</span> {item}
                  </li>
                ))}
              </ol>
            )}
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
            <div className="mb-3 text-sm font-semibold text-white">Trampas frecuentes</div>
            {mode === 'hidden' ? (
              <HiddenBox />
            ) : (
              <div className="space-y-2 text-sm text-amber-100/85">
                {question.traps.map((trap) => (
                  <p key={trap}>- {trap}</p>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 rounded-lg border border-emerald-300/20 bg-emerald-300/5 p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="text-sm font-semibold text-emerald-100">Respuesta sobresaliente</div>
            <button type="button" className="tactical-button" onClick={() => setMode('answer')}>
              Mostrar
            </button>
          </div>
          {mode === 'answer' ? <p className="text-sm leading-relaxed text-slate-200">{question.outstandingAnswer}</p> : <HiddenBox />}
          <div className="mt-4 flex flex-wrap gap-2">
            {question.articleIds.map((id) => {
              const article = legalReferences[id]
              return (
                <span key={id} className="badge">
                  {article?.norma} {article?.articulo}
                </span>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

function HiddenBox() {
  return (
    <div className="grid min-h-24 place-items-center rounded-md border border-dashed border-white/15 bg-[#071017] text-sm text-slate-500">
      Respuesta oculta para entrenamiento oral
    </div>
  )
}
