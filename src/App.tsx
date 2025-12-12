import { useMemo, useState } from 'react'
import GradientFrame from './components/Layout/GradientFrame'
import CardShell from './components/Layout/CardShell'
import Heading from './components/Typography/Heading'
import Subtext from './components/Typography/Subtext'
import StepBar from './components/Progress/StepBar'
import QuestionCard from './components/Quiz/QuestionCard'
import AnswerOption from './components/Quiz/AnswerOption'
import NavButtons from './components/Quiz/NavButtons'
import PawSticker from './components/Stickers/PawSticker'
import ScoreHeader from './components/Result/ScoreHeader'
import ScoreCounter from './components/Result/ScoreCounter'
import ResultActions from './components/Result/ResultActions'
import useQuiz from './hooks/useQuiz'
import { questions } from './data/quiz'

function App() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [targetScore, setTargetScore] = useState<number | null>(null)
  const { currentIndex, answers, selectOption, goNext, goPrev, reset, score } =
    useQuiz(questions)

  const currentQuestion = questions[currentIndex]
  const isLast = currentIndex === questions.length - 1
  const canSubmit = useMemo(
    () => questions.every((q) => answers[q.id]),
    [answers],
  )

  const handleSubmit = () => {
    if (!canSubmit) return
    setTargetScore(62)
    setIsSubmitted(true)
  }

  const handleRestart = () => {
    reset()
    setIsSubmitted(false)
    setTargetScore(null)
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 py-16 bg-white">
        <div className="w-full max-w-5xl min-h-[640px] flex flex-col items-center justify-center text-center">
          <ResultActions variant="top" onRestart={handleRestart} />
          <div className="mt-6 flex flex-col items-center gap-6">
            <ScoreHeader />
            <ScoreCounter target={targetScore ?? score} />
            <ResultActions variant="bottom" onRestart={handleRestart} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-16" style={{ background: 'linear-gradient(135deg, #E8F0F8 0%, #B8D8E8 50%, #F0F8FF 100%)' }}>
      <GradientFrame>
        <CardShell>
          <Heading>Test Your Knowledge</Heading>
          <Subtext>Answer all questions to see your results</Subtext>

          <div className="mt-8 flex justify-center gap-5">
            <StepBar count={questions.length} activeIndex={currentIndex} />
          </div>

          <QuestionCard
            index={currentIndex}
            prompt={currentQuestion.prompt}
            total={questions.length}
          >
            {currentQuestion.options.map((option, index) => (
              <AnswerOption
                key={option.id}
                label={option.label}
                selected={answers[currentQuestion.id] === option.id}
                onSelect={() => selectOption(currentQuestion.id, option.id)}
                index={index}
              />
            ))}
          </QuestionCard>

          <div className="mt-6 w-full flex justify-end gap-3">
            <NavButtons
              onPrev={goPrev}
              onNext={isLast ? handleSubmit : goNext}
              disablePrev={currentIndex === 0}
              nextLabel={isLast ? 'Submit' : undefined}
              canSubmit={isLast ? canSubmit : true}
            />
          </div>
          {currentIndex === 0 && <PawSticker />}
        </CardShell>
      </GradientFrame>
    </div>
  )
}

export default App
