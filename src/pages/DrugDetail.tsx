import { useParams, useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Alert, AlertDescription } from '@/components/ui/Alert'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/Accordion'
import { Separator } from '@/components/ui/Separator'
import { drugs } from '@/data/medication/drugs'

const RISK_LABELS: Record<string, { text: string; variant: 'safe' | 'warning' | 'destructive' }> = {
  safe: { text: '🟢 安全', variant: 'safe' },
  caution: { text: '🟠 慎用', variant: 'warning' },
  contraindicated: { text: '🔴 禁用', variant: 'destructive' },
}

export default function DrugDetail() {
  const { drugId } = useParams<{ drugId: string }>()
  const navigate = useNavigate()
  const drug = drugs.find(d => d.id === drugId)

  if (!drug) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">💊</div>
        <h1 className="text-2xl font-bold text-neutral-900 mb-2">药品未找到</h1>
        <Button onClick={() => navigate('/medication')}>返回药品查询</Button>
      </div>
    )
  }

  const specialPop = drug.specialPopulation

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Button variant="ghost" size="sm" onClick={() => navigate('/medication')} className="mb-4">← 返回查询</Button>

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-neutral-900">{drug.genericName}</h1>
        <p className="text-sm text-neutral-500 mt-1">
          {drug.englishName} | {drug.brandNames.join('、')}
        </p>
        <div className="flex flex-wrap gap-2 mt-2">
          {drug.isCampusCommon && <Badge variant="safe">🏫 校园常备药</Badge>}
          {drug.isEssentialDrug && <Badge variant="secondary">📋 国家基本药物</Badge>}
          <Badge variant="info">循证等级 {drug.evidenceLevel}</Badge>
          <Badge variant="outline">{drug.recommendationHierarchy === 'first-line' ? '一线用药' : drug.recommendationHierarchy === 'second-line' ? '二线用药' : '辅助用药'}</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Indications */}
          <Card>
            <CardHeader><CardTitle className="text-lg">适应症</CardTitle></CardHeader>
            <CardContent>
              <ul className="list-disc pl-5 text-sm space-y-1">
                {drug.indications.map((ind, i) => <li key={i}>{ind}</li>)}
              </ul>
            </CardContent>
          </Card>

          {/* Dosage */}
          <Card>
            <CardHeader><CardTitle className="text-lg">用法用量</CardTitle></CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div><strong>成人：</strong>{drug.dosage.adult}</div>
              {drug.dosage.pediatric && <div><strong>儿童：</strong>{drug.dosage.pediatric}</div>}
              {drug.dosage.geriatric && <div><strong>老年人：</strong>{drug.dosage.geriatric}</div>}
            </CardContent>
          </Card>

          {/* Adverse Reactions */}
          <Card>
            <CardHeader><CardTitle className="text-lg">不良反应</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-2">
                {drug.adverseReactions.map((ar, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <Badge variant="outline" className="text-[10px]">
                      {ar.frequency === 'common' ? '常见' : ar.frequency === 'uncommon' ? '偶见' : '罕见'}
                    </Badge>
                    <span>{ar.description}</span>
                    <Badge variant={ar.severity === 'severe' ? 'destructive' : 'secondary'} className="text-[10px]">
                      {ar.severity === 'mild' ? '轻度' : ar.severity === 'moderate' ? '中度' : '重度'}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Mechanism */}
          <Card>
            <CardHeader><CardTitle className="text-lg">药理机制</CardTitle></CardHeader>
            <CardContent><p className="text-sm">{drug.mechanism}</p></CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Contraindications */}
          <Card>
            <CardHeader><CardTitle className="text-lg text-red-600">禁忌症</CardTitle></CardHeader>
            <CardContent>
              <ul className="list-disc pl-5 text-sm space-y-1 text-red-700">
                {drug.contraindications.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </CardContent>
          </Card>

          {/* Special Populations */}
          <Card>
            <CardHeader><CardTitle className="text-lg">特殊人群用药</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {[
                { label: '孕妇', value: specialPop.pregnancy },
                { label: '哺乳期', value: specialPop.lactation },
                { label: '肝功能异常', value: specialPop.hepaticImpairment },
                { label: '肾功能异常', value: specialPop.renalImpairment },
                { label: '儿童', value: specialPop.pediatric },
                { label: '老年人', value: specialPop.geriatric },
              ].map(({ label, value }) => {
                const rl = RISK_LABELS[value]
                return (
                  <div key={label} className="flex items-center justify-between text-sm py-1">
                    <span>{label}</span>
                    <Badge variant={rl.variant}>{rl.text}</Badge>
                  </div>
                )
              })}
            </CardContent>
          </Card>

          {/* Sources */}
          <Card>
            <CardHeader><CardTitle className="text-lg">参考来源</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-1 text-xs text-neutral-500">
                {drug.sources.map((s, i) => (
                  <div key={i}>{s.title}{s.section ? ` (${s.section})` : ''}</div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
