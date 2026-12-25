import * as React from 'react'
import { cn } from '@/lib/utils'

export function Badge({
  className,
  variant = 'secondary',
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: 'default' | 'secondary' | 'outline' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium',
        variant === 'default' && 'bg-[var(--accent)] text-[var(--accent-fg)]',
        variant === 'secondary' && 'bg-[var(--muted)] text-[var(--fg)]',
        variant === 'outline' && 'border border-[var(--border)] text-[var(--muted-fg)]',
        className
      )}
      {...props}
    />
  )
}
