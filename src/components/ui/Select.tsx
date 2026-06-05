import * as React from 'react'
import { cn } from '@/utils/cn'

interface SelectContextType {
  value: string
  onValueChange: (value: string) => void
  open: boolean
  setOpen: (open: boolean) => void
}
const SelectContext = React.createContext<SelectContextType | null>(null)

function Select({ value, onValueChange, defaultValue, children }: {
  value?: string; onValueChange?: (v: string) => void; defaultValue?: string; children: React.ReactNode
}) {
  const [internalValue, setInternalValue] = React.useState(defaultValue || '')
  const [open, setOpen] = React.useState(false)
  const ctx = { value: value ?? internalValue, onValueChange: onValueChange ?? setInternalValue, open, setOpen }
  return <SelectContext.Provider value={ctx}>{children}</SelectContext.Provider>
}

function SelectTrigger({ children, className }: { children: React.ReactNode; className?: string }) {
  const ctx = React.useContext(SelectContext)
  return (
    <button type="button" onClick={() => ctx?.setOpen(!ctx?.open)}
      className={cn('flex h-10 w-full items-center justify-between rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary', className)}>
      {children}
      <svg className="h-4 w-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
    </button>
  )
}

function SelectValue({ placeholder }: { placeholder?: string }) {
  const ctx = React.useContext(SelectContext)
  return <span className={ctx?.value ? '' : 'text-neutral-400'}>{ctx?.value || placeholder || '请选择...'}</span>
}

function SelectContent({ children, className }: { children: React.ReactNode; className?: string }) {
  const ctx = React.useContext(SelectContext)
  if (!ctx?.open) return null
  return (
    <div className="relative">
      <div className={cn('absolute z-50 mt-1 w-full rounded-lg border border-neutral-200 bg-white py-1 shadow-lg max-h-60 overflow-auto', className)}>
        {children}
      </div>
    </div>
  )
}

function SelectGroup({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>
}

function SelectLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('px-2 py-1.5 text-xs font-semibold text-neutral-500', className)}>{children}</div>
}

function SelectItem({ value, children, className }: { value: string; children: React.ReactNode; className?: string }) {
  const ctx = React.useContext(SelectContext)
  const isSelected = ctx?.value === value
  return (
    <div onClick={() => { ctx?.onValueChange(value); ctx?.setOpen(false) }}
      className={cn('px-3 py-2 text-sm cursor-pointer hover:bg-neutral-100 flex items-center justify-between', isSelected && 'bg-primary-50 text-primary-700 font-medium', className)}>
      {children}
      {isSelected && <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>}
    </div>
  )
}

export { Select, SelectTrigger, SelectValue, SelectContent, SelectItem, SelectGroup, SelectLabel }
