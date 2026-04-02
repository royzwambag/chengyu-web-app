import type { Chengyu } from '../types'

export function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function buildQuizOptions(correct: Chengyu, all: Chengyu[]): string[] {
  const wrongPool = all.filter((c) => c.id !== correct.id)
  const wrongs = shuffleArray(wrongPool)
    .slice(0, 3)
    .map((c) => c.meaning)
  return shuffleArray([correct.meaning, ...wrongs])
}

export function getGrade(score: number, total: number): { label: string; color: string } {
  const pct = score / total
  if (pct >= 0.9) return { label: '龙 Dragon', color: 'text-vermilion' }
  if (pct >= 0.7) return { label: '学者 Scholar', color: 'text-gold' }
  if (pct >= 0.5) return { label: '学生 Student', color: 'text-jade' }
  return { label: '初学者 Beginner', color: 'text-brushgray' }
}
