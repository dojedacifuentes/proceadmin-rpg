export type VisualizationLayer = 'simple' | 'examen' | 'estrategico' | 'doctrinal' | 'litigacion'

export type ViewId =
  | 'mapa'
  | 'timeline'
  | 'decision'
  | 'autopsy'
  | 'expropiacion'
  | 'metro'
  | 'entidades'
  | 'rpg'
  | 'examen'
  | 'fichas'

export type NodeSeverity = 'base' | 'critical' | 'risk' | 'remedy'

export interface LegalReference {
  id: string
  norma: string
  articulo: string
  title: string
  legalText: string
  simple: string
  technical: string
  keywords: string[]
  example: string
  commonErrors: string[]
  examQuestions: string[]
  relatedNorms: string[]
  sourceUrl: string
  verifiedAt: string
  verificationNote?: string
}

export interface ProcedureNode {
  id: string
  title: string
  shortTitle: string
  phase: string
  summary: string
  technical: string
  position: { x: number; y: number }
  articleIds: string[]
  plazo: string
  effects: string[]
  rights: string[]
  risks: string[]
  vices: string[]
  remedies: string[]
  principles: string[]
  litigationAngles: string[]
  doctrinalNotes: string[]
  entities: string[]
  severity: NodeSeverity
  xp: number
}

export interface ProcedureEdge {
  id: string
  source: string
  target: string
  label?: string
  kind: 'normal' | 'branch' | 'risk' | 'remedy'
}

export interface TimelineEvent {
  id: string
  day: string
  title: string
  nodeId: string
  rule: string
  deadline: string
  ifMissed: string
  suspendsOrInterrupts: string
}

export interface DecisionStep {
  id: string
  question: string
  yes: string
  no: string
  yesLabel: string
  noLabel: string
  explanation: string
}

export interface ActElement {
  id: string
  label: string
  description: string
  failure: string
  consequence: string
  articleIds: string[]
}

export interface ExpropriationStage {
  id: string
  title: string
  articleIds: string[]
  organ: string
  deadline: string
  rights: string[]
  conflict: string
  coordinates: { x: number; y: number }
}

export interface Mission {
  id: string
  title: string
  difficulty: 'I' | 'II' | 'III'
  xp: number
  case: string
  options: Array<{
    id: string
    label: string
    isCorrect: boolean
    consequence: string
  }>
  correctAnalysis: string
  articleIds: string[]
}

export interface ExamQuestion {
  id: string
  title: string
  prompt: string
  minimumStructure: string[]
  outstandingAnswer: string
  traps: string[]
  articleIds: string[]
}

export interface EntityNode {
  id: string
  label: string
  role: string
  powers: string[]
  controls: string[]
  x: number
  y: number
}

export interface Flashcard {
  id: string
  front: string
  back: string
  articleIds: string[]
}

export interface AppProgress {
  visitedNodeIds: string[]
  completedMissionIds: string[]
  masteredFlashcardIds: string[]
  xp: number
  level: number
}
