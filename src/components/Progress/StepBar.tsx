import clsx from 'clsx'

type StepBarProps = {
  count: number
  activeIndex: number
}

const StepBar = ({ count, activeIndex }: StepBarProps) => {
  return (
    <div className="flex items-center gap-4">
      {Array.from({ length: count }).map((_, idx) => {
        const isActive = idx <= activeIndex
        return (
          <div
            key={idx}
            className={clsx(
              'h-[7px] w-32 rounded-full bg-bar-track/30 overflow-hidden',
              isActive && 'shadow-inner',
            )}
            aria-hidden
          >
            <div
              className={clsx(
                'h-full transition-all duration-500 ease-out',
                isActive ? 'w-full bg-bar-track' : 'w-0',
              )}
            />
          </div>
        )
      })}
    </div>
  )
}

export default StepBar

