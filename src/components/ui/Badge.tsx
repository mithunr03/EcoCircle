import React from 'react'
import { cn } from '@/lib/utils'

type BadgeTone =
  | 'amber'
  | 'blue'
  | 'green'
  | 'red'
  | 'purple'
  | 'orange'
  | 'neutral'

const toneClasses: Record<BadgeTone, string> = {
  amber: 'bg-amber-50 text-amber-800 border-amber-200/80',
  blue: 'bg-blue-50 text-blue-800 border-blue-200/80',
  green: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
  red: 'bg-red-50 text-red-700 border-red-200/80',
  purple: 'bg-purple-50 text-purple-800 border-purple-200/80',
  orange: 'bg-orange-50 text-orange-800 border-orange-200/80',
  neutral: 'bg-[#F3F6F4] text-[#4C5952] border-[#E5EBE6]',
}

export function Badge({
  tone = 'neutral',
  className,
  children,
}: {
  tone?: BadgeTone
  className?: string
  children: React.ReactNode
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap',
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  )
}

export function StatusBadge({ status }: { status: string }) {
  const toneMap: Record<string, BadgeTone> = {
    Pending: 'amber',
    Estimated: 'amber',
    Upcoming: 'blue',
    Assigned: 'blue',
    'On the Way': 'blue',
    Arrived: 'blue',
    'Collection Completed': 'green',
    'QR Registration Completed': 'orange',
    'Pending Verification': 'orange',
    'Received by Recycler': 'purple',
    'Under Inspection': 'purple',
    'Under Processing': 'purple',
    Received: 'purple',
    'Material Recovered': 'green',
    'Processing Completed': 'green',
    Completed: 'green',
    Approved: 'green',
    Active: 'green',
    Paid: 'green',
    Cancelled: 'red',
    Rejected: 'red',
    Suspended: 'red',
  }

  const tone = toneMap[status] ?? 'neutral'
  return (
    <Badge tone={tone}>
      <span
        className={cn(
          'h-1.5 w-1.5 rounded-full',
          tone === 'amber' && 'bg-amber-500',
          tone === 'blue' && 'bg-blue-500',
          tone === 'green' && 'bg-emerald-600',
          tone === 'red' && 'bg-red-500',
          tone === 'purple' && 'bg-purple-500',
          tone === 'orange' && 'bg-orange-500',
          tone === 'neutral' && 'bg-[#69766F]'
        )}
      />
      {status}
    </Badge>
  )
}
