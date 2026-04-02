import { chengyuList } from '../data/chengyu'
import type { Chengyu } from '../types'

export function useDailyChengyu(): Chengyu {
  const dayIndex = Math.floor(Date.now() / 86400000) % chengyuList.length
  return chengyuList[dayIndex]
}
