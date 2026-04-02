import type { Difficulty } from '../../types'

const config: Record<Difficulty, { label: string; classes: string }> = {
  beginner: { label: 'Beginner', classes: 'bg-jade/15 text-jade border-jade/30' },
  intermediate: { label: 'Intermediate', classes: 'bg-gold/15 text-amber-700 border-gold/40' },
  advanced: { label: 'Advanced', classes: 'bg-vermilion/10 text-vermilion border-vermilion/30' },
}

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  const { label, classes } = config[difficulty]
  return (
    <span className={`inline-block text-xs font-sans font-medium px-2 py-0.5 rounded-full border ${classes}`}>
      {label}
    </span>
  )
}
