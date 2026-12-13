import type { MoodFilter } from '@/hooks/use-tactical-blog-experience'

export const MOOD_OPTIONS: { id: MoodFilter; label: string }[] = [
  { id: 'all', label: 'ALL' },
  { id: 'contemplative', label: 'CONTEMPLATIVE' },
  { id: 'analytical', label: 'ANALYTICAL' },
  { id: 'exploratory', label: 'EXPLORATORY' },
  { id: 'critical', label: 'CRITICAL' },
]
