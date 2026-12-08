import { cn } from '@/lib/utils'

export function Logo({
  className,
  showTagline = false,
}: {
  className?: string
  showTagline?: boolean
}) {
  return (
    <div className={cn('inline-flex items-center gap-2.5', className)}>
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#087A55] text-white shadow-xs">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-5 w-5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3a9 9 0 0 1 8.485 6" />
          <path d="M21 3v6h-6" />
          <path d="M21 12a9 9 0 0 1-14.5 7.1" />
          <path d="M3 12a9 9 0 0 1 6-8.485" />
          <circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none" />
        </svg>
      </div>
      <div className="leading-none">
        <span className="font-display text-base font-bold tracking-tight text-[#17231E]">
          EcoCircle
        </span>
        {showTagline && (
          <span className="mt-0.5 block text-[10px] font-medium text-[#69766F]">
            E-waste Traceability
          </span>
        )}
      </div>
    </div>
  )
}
