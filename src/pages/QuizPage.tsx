import { useQuiz } from '../hooks/useQuiz'
import { QuizCard } from '../components/quiz/QuizCard'
import { ScoreBoard } from '../components/quiz/ScoreBoard'
import { ProgressBar } from '../components/quiz/ProgressBar'
import { PageWrapper } from '../components/layout/PageWrapper'

export function QuizPage() {
  const quiz = useQuiz()

  if (quiz.status === 'idle') {
    return (
      <PageWrapper className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <span className="font-serif text-6xl text-ink block mb-4">测</span>
        <h1 className="font-display text-2xl font-bold text-ink mb-2">Chengyu Quiz</h1>
        <p className="font-sans text-sm text-brushgray max-w-sm mb-8">
          10 random chengyu. Match each one to its correct meaning. You can reveal the pinyin as a hint.
        </p>
        <button
          onClick={quiz.start}
          className="px-10 py-3 bg-vermilion text-white font-sans font-medium text-sm rounded-md hover:bg-deep-red transition-colors shadow-sm"
        >
          Start Quiz
        </button>
      </PageWrapper>
    )
  }

  if (quiz.status === 'complete') {
    return (
      <PageWrapper className="max-w-2xl">
        <h1 className="font-display text-xl font-bold text-ink mb-8 text-center">Results</h1>
        <ScoreBoard
          score={quiz.score}
          total={quiz.total}
          questions={quiz.questions}
          onRestart={quiz.restart}
        />
      </PageWrapper>
    )
  }

  return (
    <PageWrapper className="max-w-2xl">
      <div className="mb-8">
        <ProgressBar current={quiz.currentIndex + 1} total={quiz.total} />
      </div>

      {quiz.current && (
        <div className="bg-parchment/60 border border-gold/30 rounded-xl p-6 md:p-8">
          <QuizCard
            question={quiz.current}
            onAnswer={quiz.selectAnswer}
            onNext={quiz.next}
            isLast={quiz.currentIndex === quiz.total - 1}
          />
        </div>
      )}
    </PageWrapper>
  )
}
