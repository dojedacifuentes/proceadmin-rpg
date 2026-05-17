import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BadgeCheck,
  Brain,
  FileText,
  GitBranch,
  Layers3,
  Map,
  Moon,
  Network,
  Radar,
  Route,
  Scale,
  Search,
  ShieldAlert,
  Sparkles,
  Sun,
  Swords,
  Train,
} from 'lucide-react'
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { Checklist } from './components/Checklist'
import { Flashcards } from './components/Flashcards'
import { GlobalSearch } from './components/GlobalSearch'
import { InsightPanel } from './components/InsightPanel'
import { legalReferences, proceduralNodes } from './data/legalContent'
import { ExamTrainer } from './exam/ExamTrainer'
import { useLocalStorage } from './hooks/useLocalStorage'
import { ActAutopsy } from './pages/ActAutopsy'
import { ExpropriationCinematic } from './pages/ExpropriationCinematic'
import { RPGMissions } from './rpg/RPGMissions'
import type { AppProgress, ProcedureNode, VisualizationLayer, ViewId } from './types'
import { DecisionFlow } from './visualizations/DecisionFlow'
import { EntityMap } from './visualizations/EntityMap'
import { KnowledgeGraph } from './visualizations/KnowledgeGraph'
import { MetroMap } from './visualizations/MetroMap'
import { ProceduralMap } from './visualizations/ProceduralMap'
import { RadarProcedural } from './visualizations/RadarProcedural'
import { TimelineView } from './visualizations/TimelineView'

const views: Array<{
  id: ViewId
  label: string
  icon: typeof Map
}> = [
  { id: 'mapa', label: 'Mapa', icon: Map },
  { id: 'timeline', label: 'Timeline', icon: Route },
  { id: 'decision', label: 'Flujos', icon: GitBranch },
  { id: 'autopsy', label: 'Autopsia', icon: ShieldAlert },
  { id: 'expropiacion', label: 'Expropiacion', icon: Scale },
  { id: 'metro', label: 'Metro', icon: Train },
  { id: 'entidades', label: 'Entidades', icon: Network },
  { id: 'rpg', label: 'Misiones', icon: Swords },
  { id: 'examen', label: 'Examen', icon: Brain },
  { id: 'fichas', label: 'Fichas', icon: FileText },
]

const layers: Array<{ id: VisualizationLayer; label: string; hint: string }> = [
  { id: 'simple', label: 'Simple', hint: 'Solo etapas' },
  { id: 'examen', label: 'Examen', hint: 'Articulos y plazos' },
  { id: 'estrategico', label: 'Estrategico', hint: 'Riesgos y vicios' },
  { id: 'doctrinal', label: 'Doctrinal', hint: 'Principios y distinciones' },
  { id: 'litigacion', label: 'Litigacion', hint: 'Ataques y remedios' },
]

const initialProgress: AppProgress = {
  visitedNodeIds: ['inicio'],
  completedMissionIds: [],
  masteredFlashcardIds: [],
  xp: 120,
  level: 1,
}

function App() {
  const [view, setView] = useState<ViewId>('mapa')
  const [layer, setLayer] = useState<VisualizationLayer>('examen')
  const [selectedNodeId, setSelectedNodeId] = useState('inicio')
  const [darkMode, setDarkMode] = useLocalStorage('pa-dark-mode', true)
  const [progress, setProgress] = useLocalStorage<AppProgress>('pa-progress', initialProgress)

  const selectedNode = useMemo(
    () => proceduralNodes.find((node) => node.id === selectedNodeId) ?? proceduralNodes[0],
    [selectedNodeId],
  )

  const progressChart = useMemo(
    () => [
      { label: 'Mapa', value: progress.visitedNodeIds.length },
      { label: 'Misiones', value: progress.completedMissionIds.length },
      { label: 'Fichas', value: progress.masteredFlashcardIds.length },
    ],
    [progress.completedMissionIds.length, progress.masteredFlashcardIds.length, progress.visitedNodeIds.length],
  )

  function selectNode(node: ProcedureNode) {
    setSelectedNodeId(node.id)
    setProgress((current) => ({
      ...current,
      visitedNodeIds: current.visitedNodeIds.includes(node.id)
        ? current.visitedNodeIds
        : [...current.visitedNodeIds, node.id],
      xp: current.visitedNodeIds.includes(node.id) ? current.xp : current.xp + node.xp,
      level: Math.max(1, Math.floor((current.xp + node.xp) / 450) + 1),
    }))
  }

  function completeMission(missionId: string, xp: number) {
    setProgress((current) => {
      if (current.completedMissionIds.includes(missionId)) return current
      const nextXp = current.xp + xp
      return {
        ...current,
        xp: nextXp,
        level: Math.max(1, Math.floor(nextXp / 450) + 1),
        completedMissionIds: [...current.completedMissionIds, missionId],
      }
    })
  }

  function toggleFlashcard(cardId: string) {
    setProgress((current) => ({
      ...current,
      masteredFlashcardIds: current.masteredFlashcardIds.includes(cardId)
        ? current.masteredFlashcardIds.filter((id) => id !== cardId)
        : [...current.masteredFlashcardIds, cardId],
    }))
  }

  return (
    <main className={darkMode ? 'app-shell dark' : 'app-shell'}>
      <div className="fixed inset-0 -z-10 overflow-hidden bg-[radial-gradient(circle_at_20%_0%,rgba(52,211,153,0.16),transparent_32%),radial-gradient(circle_at_80%_10%,rgba(56,189,248,0.12),transparent_30%),linear-gradient(135deg,#071017_0%,#0d161b_45%,#131b1d_100%)]" />
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#071017]/88 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-4 px-4 py-4 lg:px-6">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <div className="grid size-12 shrink-0 place-items-center rounded-md border border-emerald-300/30 bg-emerald-300/10 text-emerald-200 shadow-[0_0_40px_rgba(52,211,153,0.18)]">
                <Scale className="size-6" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.24em] text-emerald-200/70">
                  <span>Lex Procedural</span>
                  <span className="rounded-sm border border-white/10 px-2 py-0.5 tracking-normal text-slate-300">
                    MVP verificado 17-05-2026
                  </span>
                </div>
                <h1 className="mt-1 text-2xl font-semibold text-white md:text-3xl">
                  Procedimiento Administrativo Chileno
                </h1>
              </div>
            </div>
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <GlobalSearch
                articles={legalReferences}
                nodes={proceduralNodes}
                onSelectNode={selectNode}
              />
              <button
                type="button"
                className="icon-command"
                onClick={() => setDarkMode((value) => !value)}
                title="Alternar modo oscuro"
              >
                {darkMode ? <Sun className="size-4" /> : <Moon className="size-4" />}
              </button>
            </div>
          </div>

          <nav className="scrollbar-thin flex gap-2 overflow-x-auto pb-1">
            {views.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  type="button"
                  className={view === item.id ? 'nav-chip active' : 'nav-chip'}
                  onClick={() => setView(item.id)}
                >
                  <Icon className="size-4" />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </nav>
        </div>
      </header>

      <section className="mx-auto grid max-w-[1600px] gap-4 px-4 py-4 lg:grid-cols-[280px_minmax(0,1fr)_360px] lg:px-6">
        <aside className="panel-glass order-2 space-y-4 p-4 lg:order-1">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Layers3 className="size-4 text-sky-300" />
            Capas de visualizacion
          </div>
          <div className="grid gap-2">
            {layers.map((item) => (
              <button
                key={item.id}
                type="button"
                className={layer === item.id ? 'layer-button active' : 'layer-button'}
                onClick={() => setLayer(item.id)}
              >
                <span>{item.label}</span>
                <small>{item.hint}</small>
              </button>
            ))}
          </div>

          <div className="rounded-md border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Nivel</p>
                <p className="mt-1 text-2xl font-semibold text-white">{progress.level}</p>
              </div>
              <BadgeCheck className="size-8 text-emerald-300" />
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-emerald-300"
                style={{ width: `${Math.min(100, (progress.xp % 450) / 4.5)}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-slate-400">{progress.xp} XP acumulados</p>
          </div>

          <div className="h-40 rounded-md border border-white/10 bg-[#081116] p-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={progressChart}>
                <XAxis dataKey="label" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(148,163,184,0.08)' }}
                  contentStyle={{
                    background: '#0f1a20',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: 8,
                    color: '#e5e7eb',
                  }}
                />
                <Bar dataKey="value" fill="#34d399" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-md border border-amber-300/20 bg-amber-300/5 p-3 text-xs leading-relaxed text-amber-100/80">
            <div className="mb-2 flex items-center gap-2 font-semibold text-amber-100">
              <Sparkles className="size-4" />
              Regla de seriedad juridica
            </div>
            Los textos normativos son extractos o sintesis trazadas a Ley Chile. La jurisprudencia queda marcada como
            pendiente cuando no hay fuente cargada.
          </div>
        </aside>

        <section className="order-1 min-h-[640px] overflow-hidden rounded-lg border border-white/10 bg-[#071017]/80 lg:order-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {view === 'mapa' && (
                <ProceduralMap layer={layer} selectedNodeId={selectedNode.id} onSelectNode={selectNode} />
              )}
              {view === 'timeline' && <TimelineView selectedNodeId={selectedNode.id} onSelectNode={selectNode} />}
              {view === 'decision' && <DecisionFlow />}
              {view === 'autopsy' && <ActAutopsy />}
              {view === 'expropiacion' && <ExpropriationCinematic />}
              {view === 'metro' && <MetroMap selectedNodeId={selectedNode.id} onSelectNode={selectNode} />}
              {view === 'entidades' && <EntityMap />}
              {view === 'rpg' && (
                <RPGMissions completedIds={progress.completedMissionIds} onCompleteMission={completeMission} />
              )}
              {view === 'examen' && <ExamTrainer />}
              {view === 'fichas' && (
                <div className="grid gap-4 p-4 xl:grid-cols-[minmax(0,1fr)_360px]">
                  <Flashcards masteredIds={progress.masteredFlashcardIds} onToggle={toggleFlashcard} />
                  <Checklist />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </section>

        <aside className="panel-glass order-3">
          <div className="flex items-center gap-2 border-b border-white/10 p-4 text-sm font-semibold text-white">
            <Radar className="size-4 text-emerald-300" />
            Radar procedural
          </div>
          <RadarProcedural node={selectedNode} layer={layer} />
          <InsightPanel node={selectedNode} layer={layer} />
        </aside>
      </section>

      <section className="mx-auto grid max-w-[1600px] gap-4 px-4 pb-8 lg:grid-cols-2 lg:px-6">
        <KnowledgeGraph onSelectNode={selectNode} />
        <div className="panel-glass p-4">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
            <Search className="size-4 text-sky-300" />
            Fuentes principales
          </div>
          <div className="grid gap-2 text-sm text-slate-300">
            {[
              ['Ley 19.880', 'https://www.bcn.cl/leychile/navegar?idNorma=210676'],
              ['DL 2.186', 'https://www.bcn.cl/leychile/navegar?idNorma=6848'],
              ['Ley 18.575', 'https://www.bcn.cl/leychile/navegar?idNorma=29967'],
              ['Constitucion', 'https://www.bcn.cl/leychile/navegar?idNorma=242302'],
            ].map(([label, url]) => (
              <a
                key={url}
                className="flex items-center justify-between rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 hover:border-emerald-300/40 hover:text-white"
                href={url}
                target="_blank"
                rel="noreferrer"
              >
                <span>{label}</span>
                <span className="text-xs text-slate-500">Ley Chile</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
