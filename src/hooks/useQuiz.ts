import { useState, useMemo } from 'react'
import { chengyuList } from '../data/chengyu'
import { shuffleArray, buildQuizOptions } from '../utils/quiz'
import type { Chengyu } from '../types'

const QUIZ_SIZE = 10

export interface QuizQuestion {
  chengyu: Chengyu
  options: string[]
  correctOption: string
  selectedOption: string | null
}

export type QuizStatus = 'idle' | 'active' | 'complete'

export function useQuiz() {
  const [status, setStatus] = useState<QuizStatus>('idle')
  const [questions, setQuestions] = useState<QuizQuestion[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)

  const buildQuestions = useMemo(
    () => () => {
      const pool = shuffleArray(chengyuList).slice(0, QUIZ_SIZE)
      return pool.map((c) => ({
        chengyu: c,
        options: buildQuizOptions(c, chengyuList),
        correctOption: c.meaning,
        selectedOption: null,
      }))
    },
    [],
  )

  function start() {
    setQuestions(buildQuestions())
    setCurrentIndex(0)
    setScore(0)
    setStatus('active')
  }

  function selectAnswer(option: string) {
    setQuestions((prev) => {
      const updated = [...prev]
      updated[currentIndex] = { ...updated[currentIndex], selectedOption: option }
      return updated
    })
    if (option === questions[currentIndex].correctOption) {
      setScore((s) => s + 1)
    }
  }

  function next() {
    if (currentIndex >= QUIZ_SIZE - 1) {
      setStatus('complete')
    } else {
      setCurrentIndex((i) => i + 1)
    }
  }

  function restart() {
    start()
  }

  const current = questions[currentIndex] ?? null

  return { status, questions, current, currentIndex, score, total: QUIZ_SIZE, start, selectAnswer, next, restart }
}
