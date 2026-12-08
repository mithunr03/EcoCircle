import React from 'react'
import { cn } from '@/lib/utils'

export function Label({
  className,
  children,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn('block text-xs font-medium text-[#17231E] mb-1.5', className)}
      {...props}
    >
      {children}
    </label>
  )
}

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      'flex h-10 w-full rounded-lg border border-[#E5EBE6] bg-white px-3 py-2 text-sm text-[#17231E] placeholder:text-[#8E9B94] focus:border-[#087A55] focus:outline-none focus:ring-2 focus:ring-[#087A55]/15 disabled:cursor-not-allowed disabled:bg-[#F7F9F6]',
      className
    )}
    {...props}
  />
))
Input.displayName = 'Input'

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(
      'flex h-10 w-full rounded-lg border border-[#E5EBE6] bg-white px-3 py-2 text-sm text-[#17231E] focus:border-[#087A55] focus:outline-none focus:ring-2 focus:ring-[#087A55]/15 disabled:cursor-not-allowed disabled:bg-[#F7F9F6]',
      className
    )}
    {...props}
  >
    {children}
  </select>
))
Select.displayName = 'Select'

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      'flex min-h-[84px] w-full rounded-lg border border-[#E5EBE6] bg-white px-3 py-2 text-sm text-[#17231E] placeholder:text-[#8E9B94] focus:border-[#087A55] focus:outline-none focus:ring-2 focus:ring-[#087A55]/15 disabled:cursor-not-allowed disabled:bg-[#F7F9F6]',
      className
    )}
    {...props}
  />
))
Textarea.displayName = 'Textarea'
