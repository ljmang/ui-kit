import * as React from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'secondary'
  size?: 'sm' | 'md' | 'icon'
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors cursor-pointer disabled:pointer-events-none disabled:opacity-50',
          variant === 'default' && 'bg-[var(--accent)] text-[var(--accent-fg)] hover:opacity-90',
          variant === 'secondary' && 'bg-[var(--muted)] text-[var(--fg)] hover:bg-[var(--border)]/70',
          variant === 'outline' && 'border border-[var(--border)] bg-[var(--card)] text-[var(--fg)] hover:bg-[var(--muted)]',
          variant === 'ghost' && 'text-[var(--fg)] hover:bg-[var(--muted)]',
          size === 'sm' && 'h-8 px-3 text-xs',
          size === 'md' && 'h-9 px-4 text-sm',
          size === 'icon' && 'h-9 w-9',
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'
