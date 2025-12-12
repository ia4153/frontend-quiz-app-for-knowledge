import { type PropsWithChildren } from 'react'

type QuestionCardProps = PropsWithChildren<{
  index: number
  total: number
  prompt: string
}>

const QuestionCard = ({ index, total, prompt, children }: QuestionCardProps) => {
  return (
    <div className="mt-8 w-full flex flex-col gap-3 items-center max-w-[560px]">
      <div className="rounded-xl bg-panel px-6 py-4 text-center text-base font-semibold text-teal-deep shadow-sm w-full">
        {index + 1}. {prompt}
      </div>
      <div className="w-full flex flex-col gap-3">
        {children}
      </div>
      <p className="sr-only">
        Question {index + 1} of {total}
      </p>
    </div>
  )
}

export default QuestionCard

