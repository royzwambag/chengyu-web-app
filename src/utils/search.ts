import type { Chengyu, Difficulty } from '../types'

function normalize(s: string): string {
  return s.toLowerCase().replace(/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/g, (c) => {
    const map: Record<string, string> = {
      ā: 'a', á: 'a', ǎ: 'a', à: 'a',
      ē: 'e', é: 'e', ě: 'e', è: 'e',
      ī: 'i', í: 'i', ǐ: 'i', ì: 'i',
      ō: 'o', ó: 'o', ǒ: 'o', ò: 'o',
      ū: 'u', ú: 'u', ǔ: 'u', ù: 'u',
      ǖ: 'u', ǘ: 'u', ǚ: 'u', ǜ: 'u',
    }
    return map[c] ?? c
  })
}

export function searchChengyu(
  list: Chengyu[],
  query: string,
  difficulty?: Difficulty | '',
  tags?: string[],
): Chengyu[] {
  let results = list

  if (difficulty) {
    results = results.filter((c) => c.difficulty === difficulty)
  }

  if (tags && tags.length > 0) {
    results = results.filter((c) => tags.every((t) => c.tags.includes(t)))
  }

  if (!query.trim()) return results

  const q = normalize(query.trim())

  const scored = results.map((c) => {
    let score = 0
    if (c.characters.includes(query)) score += 100
    if (normalize(c.pinyin).includes(q)) score += 80
    if (normalize(c.meaning).includes(q)) score += 50
    if (c.tags.some((t) => normalize(t).includes(q))) score += 30
    if (c.literal && normalize(c.literal).includes(q)) score += 20
    return { c, score }
  })

  return scored
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.c)
}
