'use client'

import clsx from 'clsx'

import styles from '@/components/mobile/layout.module.css'
import { MOOD_OPTIONS } from '@/lib/mood-options'
import type { Piece } from '@/lib/pieces'
import type { MoodFilter } from '@/hooks/use-tactical-blog-experience'

interface NavSheetProps {
  pieces: Piece[]
  selectedPieceId: number | null
  isOpen: boolean
  onClose: () => void
  onSelect: (pieceId: number) => void
  selectedMood: MoodFilter
  onMoodChange: (mood: MoodFilter) => void
  moodCounts: Record<string, number>
  pinnedCount: number
}

export function NavSheet({
  pieces,
  selectedPieceId,
  isOpen,
  onClose,
  onSelect,
  selectedMood,
  onMoodChange,
  moodCounts,
  pinnedCount,
}: NavSheetProps) {
  return (
    <>
      <div
        className={clsx(styles.navOverlay, isOpen && styles.navOverlayVisible)}
        onClick={onClose}
        aria-hidden
      />
      <aside className={clsx(styles.navSheet, isOpen && styles.navSheetOpen)} aria-label="Pieces navigation">
        <header className={styles.navSheetHeader}>
          <div className={styles.navSheetHeaderText}>
            <span className={styles.navSheetKicker}>
              {pieces.length} {pieces.length === 1 ? 'piece' : 'pieces'}
            </span>
            <h2 className={styles.navSheetTitle}>Field Notes</h2>
            {pinnedCount > 0 && (
              <span className={styles.navSheetPinnedPill}>
                {pinnedCount} pinned
              </span>
            )}
          </div>
          <button type="button" className={styles.navCloseButton} onClick={onClose} aria-label="Close navigation">
            ×
          </button>
        </header>

        <div className={styles.navMoodRow} role="group" aria-label="Filter by mood">
          {MOOD_OPTIONS.map(({ id, label }) => {
            const isActive = selectedMood === id
            const count = moodCounts[id] ?? 0
            return (
              <button
                key={id}
                type="button"
                className={clsx(styles.moodChip, isActive && styles.moodChipActive)}
                onClick={() => onMoodChange(id)}
                aria-pressed={isActive}
              >
                {label}
                <span className={styles.moodChipCount}>{count}</span>
              </button>
            )
          })}
        </div>

        <div className={styles.navList}>
          {pieces.map((piece) => {
            const isActive = piece.id === selectedPieceId
            return (
              <button
                key={piece.id}
                type="button"
                className={clsx(styles.navListItem, isActive && styles.navListItemActive)}
                onClick={() => onSelect(piece.id)}
              >
                <div className={styles.navListTop}>
                  <span className={styles.navListId}>#{String(piece.id).padStart(3, '0')}</span>
                  {piece.pinned && <span className={styles.navListPinned} aria-label="Pinned">pinned</span>}
                </div>
                <div className={styles.navListTitle}>{piece.title}</div>
                <div className={styles.navListMeta}>{piece.date}</div>
              </button>
            )
          })}
        </div>
        <footer className={styles.navFooter}>
          <span>Swipe the article to change piece when scrolled to the top</span>
        </footer>
      </aside>
    </>
  )
}
