import { useState } from 'react'
import { Award, CheckCircle2, Swords } from 'lucide-react'
import { legalReferences, missions } from '../data/legalContent'

interface RPGMissionsProps {
  completedIds: string[]
  onCompleteMission: (missionId: string, xp: number) => void
}

export function RPGMissions({ completedIds, onCompleteMission }: RPGMissionsProps) {
  const [selectedMissionId, setSelectedMissionId] = useState(missions[0].id)
  const [selectedOptionId, setSelectedOptionId] = useState('')
  const mission = missions.find((item) => item.id === selectedMissionId) ?? missions[0]
  const selectedOption = mission.options.find((option) => option.id === selectedOptionId)
  const completed = completedIds.includes(mission.id)

  return (
    <div className="grid min-h-[760px] gap-4 p-5 xl:grid-cols-[320px_minmax(0,1fr)]">
      <aside className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
        <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
          <Swords className="size-4 text-emerald-300" />
          Misiones
        </div>
        <div className="space-y-2">
          {missions.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`w-full rounded-md border p-3 text-left ${
                selectedMissionId === item.id ? 'border-emerald-300/60 bg-emerald-300/10' : 'border-white/10 bg-[#081116]'
              }`}
              onClick={() => {
                setSelectedMissionId(item.id)
                setSelectedOptionId('')
              }}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-white">{item.title}</span>
                {completedIds.includes(item.id) && <CheckCircle2 className="size-4 text-emerald-300" />}
              </div>
              <div className="mt-2 text-xs text-slate-400">Dificultad {item.difficulty} · {item.xp} XP</div>
            </button>
          ))}
        </div>
      </aside>

      <section className="rounded-lg border border-white/10 bg-[#09131a] p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-emerald-200/70">RPG juridico</p>
            <h2 className="mt-1 text-2xl font-semibold text-white">{mission.title}</h2>
          </div>
          <span className="badge border-emerald-300/30 text-emerald-100">{mission.xp} XP</span>
        </div>
        <p className="mt-5 rounded-lg border border-white/10 bg-[#071017] p-4 text-sm leading-relaxed text-slate-300">
          {mission.case}
        </p>
        <div className="mt-5 grid gap-3">
          {mission.options.map((option) => {
            const selected = option.id === selectedOptionId
            const showResult = selectedOptionId.length > 0
            return (
              <button
                key={option.id}
                type="button"
                className={`rounded-lg border p-4 text-left transition ${
                  selected
                    ? option.isCorrect
                      ? 'border-emerald-300/60 bg-emerald-300/10'
                      : 'border-red-300/60 bg-red-300/10'
                    : 'border-white/10 bg-white/[0.03] hover:border-emerald-300/40'
                }`}
                onClick={() => setSelectedOptionId(option.id)}
              >
                <div className="text-sm font-semibold text-white">{option.label}</div>
                {showResult && selected && <p className="mt-2 text-xs leading-relaxed text-slate-300">{option.consequence}</p>}
              </button>
            )
          })}
        </div>
        {selectedOption && (
          <div className="mt-5 rounded-lg border border-emerald-300/20 bg-emerald-300/5 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-100">
              <Award className="size-4" />
              Analisis correcto
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">{mission.correctAnalysis}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {mission.articleIds.map((id) => {
                const article = legalReferences[id]
                return (
                  <span key={id} className="badge">
                    {article?.norma} {article?.articulo}
                  </span>
                )
              })}
            </div>
            <button
              type="button"
              className="tactical-button mt-4"
              disabled={!selectedOption.isCorrect || completed}
              onClick={() => onCompleteMission(mission.id, mission.xp)}
            >
              {completed ? 'Mision completada' : selectedOption.isCorrect ? 'Completar mision' : 'Corrige la estrategia'}
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
