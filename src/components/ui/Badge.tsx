import * as React from 'react'
import { cn } from '@/utils/cn'

const Badge = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { variant?: 'default' | 'secondary' | 'destructive' | 'safe' | 'warning' | 'info' | 'outline' }>(
  ({ className, variant = 'default', ...props }, ref) => {
    const variants: Record<string, string> = {
      default: 'bg-primary text-white hover:bg-primary-600',
      secondary: 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200',
      destructive: 'bg-medical-danger text-white',
      safe: 'bg-secondary-green text-white',
      warning: 'bg-secondary-orange text-white',
      info: 'bg-primary-50 text-primary-700',
      outline: 'border border-neutral-300 text-neutral-600',
    }
    return (
      <div
        ref={ref}
        className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors', variants[variant], className)}
        {...props}
      />
    )
  }
)
Badge.displayName = 'Badge'

export { Badge }
