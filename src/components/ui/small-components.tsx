import * as React from 'react'
import { cn } from '@/utils/cn'

// ---- Checkbox ----
const Checkbox = React.forwardRef<HTMLInputElement, Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'>>(
  ({ className, ...props }, ref) => (
    <input type="checkbox" ref={ref}
      className={cn('h-4 w-4 rounded border-neutral-300 text-primary focus:ring-primary accent-primary cursor-pointer', className)}
      {...props} />
  )
)
Checkbox.displayName = 'Checkbox'

// ---- Progress ----
const Progress = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { value?: number; max?: number }>(
  ({ className, value = 0, max = 100, ...props }, ref) => {
    const pct = Math.min(100, Math.max(0, (value / max) * 100))
    return (
      <div ref={ref} className={cn('relative h-2 w-full overflow-hidden rounded-full bg-neutral-100', className)} {...props}>
        <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${pct}%` }} />
      </div>
    )
  }
)
Progress.displayName = 'Progress'

// ---- Separator ----
const Separator = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { orientation?: 'horizontal' | 'vertical' }>(
  ({ className, orientation = 'horizontal', ...props }, ref) => (
    <div ref={ref}
      className={cn('shrink-0 bg-neutral-200', orientation === 'horizontal' ? 'h-[1px] w-full' : 'h-full w-[1px]', className)}
      {...props} />
  )
)
Separator.displayName = 'Separator'

// ---- Skeleton ----
const Skeleton = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('animate-pulse rounded-md bg-neutral-200', className)} {...props} />
  )
)
Skeleton.displayName = 'Skeleton'

// ---- Alert ----
const Alert = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { variant?: 'default' | 'destructive' | 'safe' | 'warning' | 'info' }>(
  ({ className, variant = 'default', ...props }, ref) => {
    const variants: Record<string, string> = {
      default: 'border-neutral-200 bg-neutral-50 text-neutral-800',
      destructive: 'border-red-300 bg-red-50 text-red-800',
      safe: 'border-green-300 bg-green-50 text-green-800',
      warning: 'border-orange-300 bg-orange-50 text-orange-800',
      info: 'border-blue-300 bg-blue-50 text-blue-800',
    }
    return <div ref={ref} role="alert" className={cn('relative w-full rounded-lg border p-4', variants[variant], className)} {...props} />
  }
)
Alert.displayName = 'Alert'

const AlertTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => <h5 ref={ref} className={cn('mb-1 font-medium leading-none tracking-tight', className)} {...props} />
)
AlertTitle.displayName = 'AlertTitle'

const AlertDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn('text-sm [&_p]:leading-relaxed', className)} {...props} />
)
AlertDescription.displayName = 'AlertDescription'

// ---- Accordion ----
interface AccordionContextType { openItems: Set<string>; toggleItem: (val: string) => void }
const AccordionContext = React.createContext<AccordionContextType>({ openItems: new Set(), toggleItem: () => {} })

function Accordion({ type, defaultValue, children, className }: {
  type?: 'single' | 'multiple'; defaultValue?: string | string[]; children: React.ReactNode; className?: string
}) {
  const initial = defaultValue ? (Array.isArray(defaultValue) ? new Set(defaultValue) : new Set([defaultValue])) : new Set<string>()
  const [openItems, setOpenItems] = React.useState<Set<string>>(initial)
  const toggleItem = (val: string) => {
    setOpenItems(prev => {
      const next = new Set(prev)
      if (next.has(val)) next.delete(val)
      else {
        if (type === 'single') next.clear()
        next.add(val)
      }
      return next
    })
  }
  return (
    <AccordionContext.Provider value={{ openItems, toggleItem }}>
      <div className={className}>{children}</div>
    </AccordionContext.Provider>
  )
}

function AccordionItem({ value, children, className }: { value: string; children: React.ReactNode; className?: string }) {
  return <div className={cn('border-b border-neutral-200', className)} data-value={value}>{children}</div>
}

function AccordionTrigger({ children, className, value }: { children: React.ReactNode; className?: string; value: string }) {
  const ctx = React.useContext(AccordionContext)
  const isOpen = ctx.openItems.has(value)
  return (
    <button type="button" onClick={() => ctx.toggleItem(value)}
      className={cn('flex w-full items-center justify-between py-4 text-sm font-medium transition-all hover:underline text-left', isOpen && 'text-primary', className)}>
      {children}
      <svg className={cn('h-4 w-4 shrink-0 transition-transform duration-200', isOpen && 'rotate-180')} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </button>
  )
}

function AccordionContent({ children, className, value }: { children: React.ReactNode; className?: string; value: string }) {
  const ctx = React.useContext(AccordionContext)
  const isOpen = ctx.openItems.has(value)
  if (!isOpen) return null
  return <div className={cn('pb-4 text-sm text-neutral-600', className)}>{children}</div>
}

// ---- Tooltip ----
interface TooltipContextType { open: boolean; setOpen: (o: boolean) => void }
const TooltipContext = React.createContext<TooltipContextType>({ open: false, setOpen: () => {} })

function TooltipProvider({ children, delayDuration }: { children: React.ReactNode; delayDuration?: number }) {
  return <>{children}</>
}

function Tooltip({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  return <TooltipContext.Provider value={{ open, setOpen }}>{children}</TooltipContext.Provider>
}

function TooltipTrigger({ children, className }: { children: React.ReactNode; className?: string }) {
  const ctx = React.useContext(TooltipContext)
  return (
    <div onMouseEnter={() => ctx.setOpen(true)} onMouseLeave={() => ctx.setOpen(false)} className={cn('inline-block', className)}>
      {children}
    </div>
  )
}

function TooltipContent({ children, className }: { children: React.ReactNode; className?: string }) {
  const ctx = React.useContext(TooltipContext)
  if (!ctx.open) return null
  return (
    <div className={cn('z-50 overflow-hidden rounded-md border border-neutral-200 bg-white px-3 py-1.5 text-xs text-neutral-700 shadow-md animate-in fade-in-0 zoom-in-95', className)}>
      {children}
    </div>
  )
}

// ---- Avatar ----
const Avatar = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full', className)} {...props} />
  )
)
Avatar.displayName = 'Avatar'

const AvatarImage = React.forwardRef<HTMLImageElement, React.ImgHTMLAttributes<HTMLImageElement>>(
  ({ className, ...props }, ref) => <img ref={ref} className={cn('aspect-square h-full w-full', className)} {...props} />
)
AvatarImage.displayName = 'AvatarImage'

const AvatarFallback = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex h-full w-full items-center justify-center rounded-full bg-neutral-100 text-neutral-600 text-sm font-medium', className)} {...props} />
  )
)
AvatarFallback.displayName = 'AvatarFallback'

// ---- Slider ----
const Slider = React.forwardRef<HTMLInputElement, Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> & { value?: number; min?: number; max?: number; step?: number }>(
  ({ className, ...props }, ref) => (
    <input type="range" ref={ref}
      className={cn('w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-primary', className)}
      {...props} />
  )
)
Slider.displayName = 'Slider'

// ---- Switch ----
const Switch = React.forwardRef<HTMLInputElement, Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'>>(
  ({ className, ...props }, ref) => (
    <label className={cn('relative inline-flex items-center cursor-pointer', className)}>
      <input type="checkbox" className="sr-only peer" ref={ref} {...props} />
      <div className="w-9 h-5 bg-neutral-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[\'\'] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary" />
    </label>
  )
)
Switch.displayName = 'Switch'

export {
  Checkbox, Progress, Separator, Skeleton,
  Alert, AlertTitle, AlertDescription,
  Accordion, AccordionItem, AccordionTrigger, AccordionContent,
  Tooltip, TooltipTrigger, TooltipContent, TooltipProvider,
  Avatar, AvatarImage, AvatarFallback,
  Slider, Switch,
}
