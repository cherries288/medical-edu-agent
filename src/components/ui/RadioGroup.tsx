import * as React from 'react'
import { cn } from '@/utils/cn'

interface RadioGroupContextType {
  value: string
  onValueChange: (value: string) => void
}
const RadioGroupContext = React.createContext<RadioGroupContextType | null>(null)

function RadioGroup({ value, onValueChange, defaultValue, children, className }: {
  value?: string
  onValueChange?: (value: string) => void
  defaultValue?: string
  children: React.ReactNode
  className?: string
}) {
  const [internalValue, setInternalValue] = React.useState(defaultValue || '')
  const ctx = { value: value ?? internalValue, onValueChange: onValueChange ?? setInternalValue }
  return (
    <RadioGroupContext.Provider value={ctx}>
      <div className={cn('space-y-2', className)}>{children}</div>
    </RadioGroupContext.Provider>
  )
}

function RadioGroupItem({ value, children, className }: {
  value: string
  children?: React.ReactNode
  className?: string
}) {
  const ctx = React.useContext(RadioGroupContext)
  const isSelected = ctx?.value === value
  return (
    <label className={cn('flex items-center gap-2 p-2.5 rounded-lg cursor-pointer transition-colors',
      isSelected ? 'bg-primary-50 border border-primary-200' : 'hover:bg-neutral-50 border border-transparent',
      className)}>
      <input
        type="radio"
        checked={isSelected}
        onChange={() => ctx?.onValueChange(value)}
        className="accent-primary"
      />
      {children}
    </label>
  )
}

export { RadioGroup, RadioGroupItem }
