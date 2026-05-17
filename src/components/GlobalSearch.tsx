import { useMemo, useState } from 'react'
import { FileText, Search, Waypoints } from 'lucide-react'
import type { LegalReference, ProcedureNode } from '../types'

interface GlobalSearchProps {
  articles: Record<string, LegalReference>
  nodes: ProcedureNode[]
  onSelectNode: (node: ProcedureNode) => void
}

export function GlobalSearch({ articles, nodes, onSelectNode }: GlobalSearchProps) {
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const value = query.trim().toLowerCase()
    if (value.length < 2) return []
    const articleResults = Object.values(articles)
      .filter((article) =>
        [article.norma, article.articulo, article.title, article.simple, ...article.keywords]
          .join(' ')
          .toLowerCase()
          .includes(value),
      )
      .slice(0, 4)
      .map((article) => ({ type: 'article' as const, id: article.id, label: `${article.norma} art. ${article.articulo}`, detail: article.title }))

    const nodeResults = nodes
      .filter((node) =>
        [node.title, node.summary, node.phase, ...node.principles, ...node.vices].join(' ').toLowerCase().includes(value),
      )
      .slice(0, 4)
      .map((node) => ({ type: 'node' as const, id: node.id, label: node.title, detail: node.phase }))

    return [...nodeResults, ...articleResults].slice(0, 7)
  }, [articles, nodes, query])

  function handleResult(id: string, type: 'article' | 'node') {
    if (type === 'node') {
      const node = nodes.find((item) => item.id === id)
      if (node) onSelectNode(node)
    } else {
      const node = nodes.find((item) => item.articleIds.includes(id))
      if (node) onSelectNode(node)
    }
    setQuery('')
  }

  return (
    <div className="relative min-w-0 lg:w-[420px]">
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="h-11 w-full rounded-md border border-white/10 bg-white/[0.05] pl-10 pr-3 text-sm text-white outline-none transition focus:border-emerald-300/50"
        placeholder="Buscar etapa, articulo, vicio, plazo..."
      />
      {results.length > 0 && (
        <div className="absolute right-0 top-12 z-50 w-full overflow-hidden rounded-md border border-white/10 bg-[#09131a] shadow-2xl">
          {results.map((result) => (
            <button
              key={`${result.type}-${result.id}`}
              type="button"
              className="flex w-full items-center gap-3 border-b border-white/5 px-3 py-3 text-left hover:bg-white/[0.05]"
              onClick={() => handleResult(result.id, result.type)}
            >
              {result.type === 'node' ? (
                <Waypoints className="size-4 text-emerald-300" />
              ) : (
                <FileText className="size-4 text-sky-300" />
              )}
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-white">{result.label}</span>
                <span className="block truncate text-xs text-slate-400">{result.detail}</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
