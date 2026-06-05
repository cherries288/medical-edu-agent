import { useParams, useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Alert, AlertDescription } from '@/components/ui/Alert'
import { Separator } from '@/components/ui/Separator'
import ReactMarkdown from 'react-markdown'
import { diseases } from '@/data/publicHealth/diseases'

export default function DiseaseDetail() {
  const { diseaseId } = useParams<{ diseaseId: string }>()
  const navigate = useNavigate()
  const disease = diseases.find(d => d.id === diseaseId)

  if (!disease) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">🦠</div>
        <h1 className="text-2xl font-bold text-neutral-900 mb-2">疾病信息未找到</h1>
        <Button onClick={() => navigate('/public-health')}>返回公共卫生指引</Button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Button variant="ghost" size="sm" onClick={() => navigate('/public-health')} className="mb-4">← 返回列表</Button>

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-2xl font-bold text-neutral-900">{disease.name}</h1>
          <Badge variant={disease.category === 'A' ? 'destructive' : disease.category === 'B' ? 'warning' : 'secondary'}>
            {disease.category}类传染病
          </Badge>
        </div>
        <p className="text-sm text-neutral-500">病原体：{disease.pathogen}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Clinical Features */}
          <Card>
            <CardHeader><CardTitle className="text-lg">临床特征</CardTitle></CardHeader>
            <CardContent className="prose-medical">
              <ReactMarkdown>{disease.clinicalFeatures}</ReactMarkdown>
            </CardContent>
          </Card>

          {/* Prevention Measures */}
          <Card>
            <CardHeader><CardTitle className="text-lg">预防措施</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-4">
                {disease.preventionMeasures.map(measure => (
                  <div key={measure.id} className="p-4 rounded-lg border border-neutral-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className="text-[10px] capitalize">{measure.category}</Badge>
                      <span className="font-medium text-sm">{measure.title}</span>
                    </div>
                    <p className="text-sm text-neutral-600">{measure.description}</p>
                    <p className="text-xs text-neutral-500 mt-1">实施指南：{measure.implementationGuide}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Campus Guidelines */}
          <Card>
            <CardHeader><CardTitle className="text-lg">校园防控指南</CardTitle></CardHeader>
            <CardContent className="prose-medical">
              <ReactMarkdown>{disease.campusSpecificGuidelines}</ReactMarkdown>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle className="text-sm">基本特征</CardTitle></CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div><strong>传播途径：</strong>{disease.transmissionRoutes.join('、')}</div>
              <div><strong>潜伏期：</strong>{disease.incubationPeriod}</div>
              <div><strong>传染期：</strong>{disease.infectiousPeriod}</div>
              {disease.seasonalPattern && <div><strong>高发季节：</strong>{disease.seasonalPattern}</div>}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-sm">法定报告要求</CardTitle></CardHeader>
            <CardContent>
              <Alert variant="warning">
                <AlertDescription className="text-xs">{disease.reportingRequirement}</AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-sm">参考来源</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-1 text-xs text-neutral-500">
                {disease.sources.map((s, i) => (
                  <div key={i}>{s.title}{s.section ? ` (${s.section})` : ''}</div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Button variant="outline" className="w-full" onClick={() => navigate('/public-health/assessment')}>
            📋 进行风险自测 →
          </Button>
        </div>
      </div>
    </div>
  )
}
