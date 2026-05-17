import { useState } from 'react'
import { CheckCircle2, RotateCcw } from 'lucide-react'
import { flashcards, legalReferences } from '../data/legalContent'

interface FlashcardsProps {
  masteredIds: string[]
  onToggle: (cardId: string) => void
}

export function Flashcards({ masteredIds, onToggle }: FlashcardsProps) {
  const [flippedId, setFlippedId] = useState(flashcards[0]?.id ?? '')

  return (
    <section className="space-y-4">
      <div>
        <p className="text-xs uppercase tracking-[0.22em] text-emerald-200/70">Memoria activa</p>
        <h2 className="mt-1 text-xl font-semibold text-white">Flashcards normativas</h2>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {flashcards.map((card) => {
          const flipped = flippedId === card.id
          const mastered = masteredIds.includes(card.id)
          const articles = card.articleIds.map((id) => legalReferences[id]).filter(Boolean)
          return (
            <article
              key={card.id}
              className="min-h-[220px] rounded-lg border border-white/10 bg-white/[0.03] p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="text-sm font-semibold text-white">{flipped ? card.back : card.front}</div>
                <button
                  type="button"
                  className="icon-command shrink-0"
                  onClick={() => setFlippedId(flipped ? '' : card.id)}
                  title="Girar ficha"
                >
                  <RotateCcw className="size-4" />
                </button>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {articles.map((article) => (
                  <span key={article.id} className="badge">
                    {article.norma} {article.articulo}
                  </span>
                ))}
              </div>
              <button
                type="button"
                className={mastered ? 'tactical-button mt-5 border-emerald-300/50 text-emerald-100' : 'tactical-button mt-5'}
                onClick={() => onToggle(card.id)}
              >
                <CheckCircle2 className="size-4" />
                {mastered ? 'Dominada' : 'Marcar dominada'}
              </button>
            </article>
          )
        })}
      </div>
    </section>
  )
}
