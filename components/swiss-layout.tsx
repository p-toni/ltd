'use client'

import { useEffect } from 'react'
import { Sidebar } from '@/components/sidebar'
import { PieceIndex } from '@/components/piece-index'
import { PieceReader } from '@/components/piece-reader'
import { RedThread } from '@/components/red-thread'
import { CornerMark } from '@/components/corner-mark'
import { CommandBar } from '@/components/command-bar'
import { GridOverlay } from '@/components/grid-overlay'
import { useTacticalBlogContext } from '@/components/tactical-blog-provider'

export function SwissLayout() {
  const { selectedPieceId, themeMode } = useTacticalBlogContext()
  const isLight = themeMode === 'light'

  useEffect(() => {
    const root = document.documentElement
    if (isLight) {
      root.classList.add('dashboard-light')
      root.classList.remove('dark')
      root.style.colorScheme = 'light'
    } else {
      root.classList.remove('dashboard-light')
      root.classList.add('dark')
      root.style.colorScheme = 'dark'
    }
    return () => {
      root.classList.remove('dashboard-light')
      root.classList.add('dark')
      root.style.colorScheme = 'dark'
    }
  }, [isLight])

  return (
    <div className="h-[100svh] w-full overflow-hidden">
      <RedThread />
      <CornerMark />
      <div className="grid h-full" style={{ gridTemplateColumns: '272px 1fr' }}>
        <Sidebar />
        <main className="relative flex flex-col overflow-hidden bg-bg">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,var(--accent-muted),transparent_45%)] opacity-60" />
          {selectedPieceId ? <PieceReader /> : <PieceIndex />}
        </main>
      </div>
      <CommandBar />
      <GridOverlay />
    </div>
  )
}
