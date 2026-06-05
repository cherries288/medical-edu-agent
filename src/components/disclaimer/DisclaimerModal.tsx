import { useDisclaimerStore } from '@/store/useDisclaimerStore'
import { DISCLAIMER_TIER1 } from '@/utils/compliance'
import { Button } from '@/components/ui/Button'
import ReactMarkdown from 'react-markdown'

export function DisclaimerModal() {
  const { hasAccepted, accept } = useDisclaimerStore()

  if (hasAccepted) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl max-h-[85vh] mx-4 overflow-auto rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-neutral-200 px-8 py-6 rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white text-xl font-bold">
              ⚕
            </div>
            <div>
              <h2 className="text-xl font-bold text-neutral-900">{DISCLAIMER_TIER1.title}</h2>
              <p className="text-sm text-neutral-500">医学专业特色智能体 · 合规声明</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-8 py-6">
          <div className="prose-medical text-sm leading-relaxed">
            <ReactMarkdown>{DISCLAIMER_TIER1.content}</ReactMarkdown>
          </div>

          {/* Compliance badges */}
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700">
              🛡️ 数据本地存储
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
              📚 权威来源引用
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700">
              ⚠️ 非医疗建议
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-600">
              🔒 隐私保护
            </span>
          </div>
        </div>

        {/* Footer with non-skippable accept button */}
        <div className="sticky bottom-0 bg-neutral-50 border-t border-neutral-200 px-8 py-4 rounded-b-2xl">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs text-neutral-500 flex-1">
              点击"同意并进入"即表示您已阅读并接受上述全部条款
            </p>
            <Button onClick={accept} size="lg" className="shrink-0">
              同意并进入系统
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
