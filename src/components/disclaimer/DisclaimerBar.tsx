import { DISCLAIMER_BAR_TEXT } from '@/utils/compliance'

interface DisclaimerBarProps {
  visible: boolean
}

export function DisclaimerBar({ visible }: DisclaimerBarProps) {
  if (!visible) return null

  return (
    <div className="disclaimer-bar sticky top-0 z-40 flex items-center justify-center gap-2 px-4 py-2 text-center">
      <span className="text-sm">{DISCLAIMER_BAR_TEXT}</span>
      <a
        href="https://www.nhc.gov.cn"
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs text-primary underline underline-offset-2 hover:text-primary-600 shrink-0"
      >
        国家卫健委
      </a>
    </div>
  )
}

/**
 * Check if current route is a medical function page (requires Tier 2 bar)
 */
export function isMedicalPage(pathname: string): boolean {
  return (
    pathname.startsWith('/nursing') ||
    pathname.startsWith('/medication') ||
    pathname.startsWith('/public-health') ||
    pathname.startsWith('/qa')
  )
}
