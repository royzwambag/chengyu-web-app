import { Link } from 'react-router-dom'
import { getGrade } from '../../utils/quiz'
import type { QuizQuestion } from '../../hooks/useQuiz'

interface Props {
  score: number
  total: number
  questions: QuizQuestion[]
  onRestart: () => void
}

export function ScoreBoard({ score, total, questions, onRestart }: Props) {
  const grade = getGrade(score, total)

  return (
    <div className="animate-slide-up text-center">
      <div className="inline-flex flex-col items-center bg-parchment border border-gold/40 rounded-xl p-8 shadow-md mb-8">
        <span className="font-serif text-6xl text-ink mb-2">{score}</span>
        <span className="font-sans text-brushgray text-sm">out of {total}</span>
        <span className={`font-display text-2xl font-bold mt-4 ${grade.color}`}>{grade.label}</span>
      </div>

      <div className="flex justify-center gap-4 mb-10">
        <button
          onClick={onRestart}
          className="px-6 py-2.5 bg-vermilion text-white font-sans text-sm font-medium rounded-md hover:bg-deep-red transition-colors"
        >
          Try Again
        </button>
        <Link
          to="/browse"
          className="px-6 py-2.5 bg-parchment text-ink border border-gold/40 font-sans text-sm font-medium rounded-md hover:bg-gold/10 transition-colors"
        >
          Browse All
        </Link>
      </div>

      {/* Review */}
      <div className="text-left space-y-3">
        <h3 className="font-display text-sm font-semibold text-ink/60 uppercase tracking-widest mb-4">Review</h3>
        {questions.map((q, i) => {
          const correct = q.selectedOption === q.correctOption
          return (
            <div
              key={i}
              className={`flex items-start gap-3 p-3 rounded-lg border ${
                correct ? 'bg-jade/5 border-jade/20' : 'bg-vermilion/5 border-vermilion/20'
              }`}
            >
              <span className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold ${correct ? 'bg-jade' : 'bg-vermilion'}`}>
                {correct ? '✓' : '✗'}
              </span>
              <div>
                <span className="font-serif font-bold text-ink mr-2">{q.chengyu.characters}</span>
                <span className="font-sans text-xs text-brushgray">{q.chengyu.pinyin}</span>
                {!correct && (
                  <p className="font-sans text-xs text-ink/70 mt-1">{q.correctOption}</p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
