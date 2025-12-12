import clsx from 'clsx'

type NavButtonsProps = {
  onPrev: () => void
  onNext: () => void
  disablePrev?: boolean
  nextLabel?: string
  canSubmit?: boolean
}

const IconLeft = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-6 w-6"
  >
    <polyline points="15 18 9 12 15 6"></polyline>
  </svg>
)

const IconRight = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-6 w-6"
  >
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
)

const NavButtons = ({
  onPrev,
  onNext,
  disablePrev,
  nextLabel,
  canSubmit = true,
}: NavButtonsProps) => {
  return (
    <div className="flex items-center gap-3">
      {!nextLabel && (
        <button
          type="button"
          onClick={onPrev}
          disabled={disablePrev}
          className={clsx(
            'rounded-lg w-12 h-12 flex items-center justify-center bg-white/90 text-gray-400 shadow-sm transition-all',
            'hover:bg-white',
            'disabled:opacity-40 disabled:cursor-not-allowed',
            'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-deep/60',
          )}
          aria-label="Previous question"
        >
          <IconLeft />
        </button>
      )}
      <button
        type="button"
        onClick={onNext}
        disabled={!canSubmit}
        className={clsx(
          'rounded-lg w-12 h-12 flex items-center justify-center shadow-sm transition-all',
          nextLabel
            ? 'bg-panel text-gray-800 font-semibold hover:bg-[#B8E0F0]'
            : 'bg-gradient-to-br from-panel to-[#B8E0F0] text-gray-600 hover:from-[#B8E0F0] hover:to-panel',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-deep/60',
        )}
        aria-label={nextLabel ?? 'Next question'}
      >
        {nextLabel ? <span className="text-sm">{nextLabel}</span> : <IconRight />}
      </button>
    </div>
  )
}

export default NavButtons

