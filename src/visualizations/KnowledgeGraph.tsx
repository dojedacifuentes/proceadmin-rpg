import { GitFork } from 'lucide-react'
import { legalReferences, proceduralNodes } from '../data/legalContent'
import type { ProcedureNode } from '../types'

interface KnowledgeGraphProps {
  onSelectNode: (node: ProcedureNode) => void
}

export function KnowledgeGraph({ onSelectNode }: KnowledgeGraphProps) {
  return (
    <section className="panel-glass p-4">
      <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
        <GitFork className="size-4 text-emerald-300" />
        Mapa conceptual normativo
      </div>
      <div className="grid gap-2 md:grid-cols-2">
        {proceduralNodes.slice(0, 8).map((node) => (
          <button
            key={node.id}
            type="button"
            className="rounded-md border border-white/10 bg-white/[0.03] p-3 text-left transition hover:border-emerald-300/40"
            onClick={() => onSelectNode(node)}
          >
            <div className="text-sm font-semibold text-white">{node.shortTitle}</div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {node.articleIds.slice(0, 4).map((articleId) => {
                const article = legalReferences[articleId]
                return (
                  <span key={articleId} className="badge">
                    {article?.norma} {article?.articulo}
                  </span>
                )
              })}
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
