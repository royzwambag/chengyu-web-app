export type Difficulty = 'beginner' | 'intermediate' | 'advanced'

export interface Chengyu {
  id: number
  characters: string
  pinyin: string
  literal?: string
  meaning: string
  story?: string
  example?: {
    chinese: string
    english: string
  }
  tags: string[]
  difficulty: Difficulty
}
