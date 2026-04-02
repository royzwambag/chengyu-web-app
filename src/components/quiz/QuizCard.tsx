import { useState } from 'react'
import type { QuizQuestion } from '../../hooks/useQuiz'
import { CharacterDisplay } from '../ui/CharacterDisplay'

interface Props {
  question: QuizQuestion
  onAnswer: (option: string) => void
  onNext: () => void
  isLast: boolean
}

export function QuizCard({ question, onAnswer, onNext, isLast }: Props) {
  const [showHint, setShowHint] = useState(false)
  const answered = question.selectedOption !== null

  return (
    <div className="animate-slide-up">
      {/* Characters */}
      <div className="text-center mb-6">
        <CharacterDisplay characters={question.chengyu.characters} size="lg" />
        <button
          onClick={() => setShowHint((h) => !h)}
          className="mt-3 font-sans text-xs text-brushgray hover:text-ink underline underline-offset-2 transition-colors"
        >
          {showHint ? 'Hide pinyin' : 'Show pinyin'}
        </button>
        {showHint && (
          <p className="font-sans text-sm text-brushgray mt-1 animate-fade-in">
            {question.chengyu.pinyin}
          </p>
        )}
      </div>

      <p className="font-sans text-center text-sm text-brushgray mb-6">
        What does this chengyu mean?
      </p>

      {/* Options */}
      <div className="grid grid-cols-1 gap-3">
        {question.options.map((option, i) => {
          let classes =
            'w-full text-left px-4 py-3 rounded-lg border font-sans text-sm leading-snug transition-all duration-200 '

          if (!answered) {
            classes += 'bg-parchment border-gold/30 hover:border-vermilion/50 hover:bg-vermilion/5 text-ink cursor-pointer'
          } else if (option === question.correctOption) {
            classes += 'bg-jade/10 border-jade text-jade font-medium cursor-default'
          } else if (option === question.selectedOption) {
            classes += 'bg-vermilion/10 border-vermilion text-vermilion cursor-default'
          } else {
            classes += 'bg-parchment/50 border-gold/20 text-brushgray/60 cursor-default'
          }

          return (
            <button
              key={i}
              disabled={answered}
              onClick={() => onAnswer(option)}
              className={classes}
            >
              <span className="font-mono text-xs text-brushgray/60 mr-2">
                {String.fromCharCode(65 + i)}.
              </span>
              {option}
            </button>
          )
        })}
      </div>

      {/* Next */}
      {answered && (
        <div className="mt-6 flex flex-col items-center gap-2 animate-fade-in">
          {question.selectedOption === question.correctOption ? (
            <p className="font-sans text-sm text-jade font-medium">Correct! 正确！</p>
          ) : (
            <p className="font-sans text-sm text-vermilion font-medium">
              The correct answer was shown in green.
            </p>
          )}
          <button
            onClick={onNext}
            className="mt-2 px-6 py-2 bg-vermilion text-white font-sans text-sm font-medium rounded-md hover:bg-deep-red transition-colors"
          >
            {isLast ? 'See Results' : 'Next Question →'}
          </button>
        </div>
      )}
    </div>
  )
}
