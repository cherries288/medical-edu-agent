import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useUserStore } from '@/store/useUserStore'
import { Avatar, AvatarFallback } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'

const NAV_ITEMS = [
  { path: '/', label: '首页', icon: '🏠' },
  { path: '/nursing', label: '护理操作', icon: '💉' },
  { path: '/medication', label: '合理用药', icon: '💊' },
  { path: '/public-health', label: '公共卫生', icon: '🦠' },
  { path: '/qa', label: '智能问答', icon: '💬' },
  { path: '/user-center', label: '个人中心', icon: '👤' },
]

const IDENTITY_LABELS: Record<string, string> = {
  student: '医学生',
  teacher: '教师',
  'medical-staff': '医护人员',
  general: '普通用户',
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  const { identity, nickname } = useUserStore()

  const identityLabel = IDENTITY_LABELS[identity] || '用户'

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      {/* Tier 2 DisclaimerBar is rendered separately by RootLayout */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white font-bold text-lg">
              ⚕
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-bold text-neutral-900 leading-tight">医学智能体</div>
              <div className="text-[10px] text-neutral-500 leading-tight">Medical-Edu-Agent</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map(item => {
              const isActive = item.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.path)
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary-50 text-primary'
                      : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'
                  )}
                >
                  <span className="text-base">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </nav>

          {/* Right section */}
          <div className="flex items-center gap-3">
            <Badge variant="info" className="hidden sm:inline-flex">
              {identityLabel}
            </Badge>
            <Link to="/user-center">
              <Avatar className="h-8 w-8 cursor-pointer ring-2 ring-primary-100 hover:ring-primary transition-all">
                <AvatarFallback className="bg-primary-100 text-primary-700 text-xs font-bold">
                  {nickname ? nickname[0] : identityLabel[0]}
                </AvatarFallback>
              </Avatar>
            </Link>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon-sm"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white">
          <nav className="px-4 py-3 space-y-1">
            {NAV_ITEMS.map(item => {
              const isActive = item.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.path)
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary-50 text-primary'
                      : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'
                  )}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}
