'use client'

import { useTacticalBlogContext } from '@/components/tactical-blog-provider'

export function PieceIndex() {
  const { sortedPieces, pinnedCount, setSelectedPieceId } = useTacticalBlogContext()

  return (
    <div className="custom-scrollbar flex-1 overflow-y-auto">
      {/* Index header */}
      <div className="mx-auto flex w-full max-w-[1040px] items-end justify-between px-8 pb-6 pt-12">
        <div>
          <span className="font-mono text-[12px] leading-[16px] uppercase tracking-[0.06em] text-text-tertiary">
            {sortedPieces.length} Pieces
          </span>
          <h1 className="mt-3 font-serif text-[44px] leading-[48px] tracking-[-0.03em] text-text">
            Field Notes
          </h1>
        </div>
        <span className="rounded-full border border-border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.04em] text-text-tertiary">
          {pinnedCount} pinned
        </span>
      </div>

      <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-3 px-6 pb-10">
        {sortedPieces.map((piece, index) => {
        const numeral = String(piece.id).padStart(3, '0')
        const date = new Date(piece.publishedAt)
        const dateStr = Number.isFinite(date.getTime())
          ? `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`
          : piece.date
        const moodLabel = piece.mood.map((m) => m.toUpperCase()).join(' · ')

          return (
            <button
              key={piece.id}
              type="button"
              onClick={() => setSelectedPieceId(piece.id)}
              className="stagger-item hover-lift group w-full rounded-xl border border-border bg-surface/35 px-6 py-6 text-left transition-colors duration-200 hover:bg-surface-raised"
              style={{ animationDelay: `${index * 0.06}s` }}
            >
              <div className="flex items-start gap-5">
              {/* Ghost numeral */}
                <span className="shrink-0 rounded-md border border-border bg-bg/80 px-2 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-text-tertiary">
                  {numeral}
                </span>

                <div className="min-w-0 flex-1">
                {/* Title */}
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="font-serif text-[34px] leading-[38px] text-text transition-colors duration-200 group-hover:text-text">
                      {piece.title}
                    </h2>
                    {piece.pinned && (
                      <span className="rounded-full border border-accent/30 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.05em] text-accent">
                        pinned
                      </span>
                    )}
                  </div>

                {/* Accent line — grows on hover */}
                <div className="index-accent-line mt-3 h-[2px] bg-accent" />

                {/* Excerpt */}
                  {piece.excerpt && (
                    <p className="mt-3 line-clamp-2 font-sans text-[15px] italic text-text-secondary transition-colors duration-200 group-hover:text-text-secondary">
                      {piece.excerpt}
                    </p>
                  )}

                {/* Metadata */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] leading-[16px] uppercase tracking-[0.04em] text-text-tertiary">
                    <span>{dateStr}</span>
                    <span>{piece.readTime}</span>
                    <span>{piece.wordCount.toLocaleString()} words</span>
                    <span className="text-text-tertiary/80">{moodLabel}</span>
                  </div>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
