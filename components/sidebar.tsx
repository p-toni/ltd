'use client'

import { useMemo } from 'react'
import { useTacticalBlogContext } from '@/components/tactical-blog-provider'
import { cn } from '@/lib/utils'
import { MOOD_OPTIONS } from '@/lib/mood-options'

export function Sidebar() {
  const {
    pieces,
    sortedPieces,
    selectedPieceId,
    setSelectedPieceId,
    selectedMood,
    setSelectedMood,
    themeMode,
    setThemeMode,
  } = useTacticalBlogContext()

  const isLight = themeMode === 'light'

  const moodCounts = useMemo(() => {
    const counts: Record<string, number> = { all: pieces.length }
    for (const piece of pieces) {
      for (const mood of piece.mood) {
        counts[mood] = (counts[mood] ?? 0) + 1
      }
    }
    return counts
  }, [pieces])

  return (
    <aside className="flex h-full w-[272px] flex-col overflow-hidden border-r border-border bg-bg/95 backdrop-blur-sm">
      {/* Site mark */}
      <div className="px-6 pb-3 pt-7">
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-text font-bold">
          TONI.LTD
        </span>
        <div className="mt-3 h-px w-10 bg-accent" />
        <p className="mt-3 max-w-[20ch] text-pretty font-serif text-[15px] italic leading-6 text-text-secondary">
          Essays on building resilient systems and better AI loops.
        </p>
      </div>

      {/* Piece list */}
      <nav className="custom-scrollbar mt-1 flex-1 overflow-y-auto px-3">
        <div className="flex flex-col gap-1">
          {sortedPieces.map((piece, index) => {
            const isActive = piece.id === selectedPieceId
            return (
              <button
                key={piece.id}
                type="button"
                onClick={() => setSelectedPieceId(piece.id)}
                className={cn(
                  'sidebar-item group text-left rounded-md px-3 py-[9px] text-sm leading-[20px] font-sans border border-transparent',
                  isActive
                    ? 'border-accent/35 text-text bg-accent-muted/60 shadow-[inset_0_0_0_1px_rgba(224,62,45,0.12)]'
                    : 'text-text-secondary hover:text-text hover:bg-surface/70',
                )}
              >
                <span className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[10px] text-text-tertiary/60 tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="truncate">{piece.title}</span>
                  {piece.pinned && (
                    <span className="ml-auto inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                  )}
                </span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* Mood filters */}
      <div className="border-t border-border px-4 py-3">
        <div className="flex flex-wrap gap-2">
          {MOOD_OPTIONS.map(({ id, label }) => {
            const isActive = selectedMood === id
            const count = moodCounts[id] ?? 0
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSelectedMood(id)}
                className={cn(
                  'rounded-full border px-2.5 py-1 font-mono text-[11px] leading-[14px] uppercase tracking-[0.04em] transition-colors duration-150',
                  isActive
                    ? 'border-accent/40 bg-accent-muted text-accent'
                    : 'border-border text-text-tertiary hover:text-text-secondary',
                )}
              >
                {label}
                <span className="ml-1 text-text-tertiary">{count}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Theme toggle */}
      <div className="border-t border-border px-4 py-3">
        <button
          type="button"
          onClick={() => setThemeMode(isLight ? 'dark' : 'light')}
          className="theme-mode-toggle ui-press group flex items-center gap-2 rounded-md border border-border px-2.5 py-1.5 font-mono text-[11px] leading-[16px] uppercase tracking-[0.04em] text-text-secondary transition-colors duration-150 hover:text-text"
        >
          <span className="theme-icon inline-block transition-transform duration-200">
            {isLight ? '☀' : '☾'}
          </span>
          <span>{isLight ? 'LIGHT' : 'DARK'}</span>
        </button>
      </div>

      {/* Footer */}
      <div className="border-t border-border px-4 py-4">
        <div className="font-serif italic text-[14px] leading-[20px] text-text-secondary">
          stabilizing the<br />human-AI loop
        </div>
        <div className="mt-2 font-mono text-[10px] leading-[16px] text-text-tertiary tracking-[0.08em] uppercase">
          by Toni Pereira
        </div>
      </div>
    </aside>
  )
}
