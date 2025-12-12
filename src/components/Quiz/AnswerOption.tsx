import clsx from 'clsx'

type AnswerOptionProps = {
  label: string
  selected?: boolean
  onSelect: () => void
  index: number
}

const AnswerOption = ({
  label,
  selected = false,
  onSelect,
  index,
}: AnswerOptionProps) => {
  // Answer boxes should have border but transparent background
  // When selected, use light blue background
  const baseBgColor = 'bg-transparent border border-teal-deep/20'
  const selectedBgColor = 'bg-panel border-transparent'
  
  return (
    <button
      type="button"
      data-index={index}
      onClick={onSelect}
      className={clsx(
        'w-full rounded-xl px-6 py-4 text-center text-[15px] font-semibold text-teal-deep transition-all duration-200',
        selected ? selectedBgColor : baseBgColor,
        'hover:bg-panel/50',
        selected && 'shadow-sm',
        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-deep/60',
      )}
    >
      {label}
    </button>
  )
}

export default AnswerOption

