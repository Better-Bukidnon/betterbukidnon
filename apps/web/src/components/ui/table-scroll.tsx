import { cn } from '@/lib/utils'

/** Let keyboard users focus a wide table and scroll it with the native arrow keys. */
export function TableScroll({
  label,
  className,
  style,
  children,
}: {
  label: string
  className?: string
  style?: React.CSSProperties
  children: React.ReactNode
}) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className={cn('overflow-x-auto focus-visible:outline-primary', className)}
      style={style}
    >
      {children}
    </div>
  )
}
