import { type PropsWithChildren } from 'react'
import clsx from 'clsx'

type HeadingProps = PropsWithChildren<{
  className?: string
}>

const Heading = ({ children, className }: HeadingProps) => (
  <h1
    className={clsx(
      'text-[60px] leading-[24px] italic font-normal text-teal-deep text-center',
      className,
    )}
    style={{
      fontFamily: '"DM Serif Display", serif',
      letterSpacing: '-4px',
      verticalAlign: 'middle',
    }}
  >
    {children}
  </h1>
)

export default Heading

