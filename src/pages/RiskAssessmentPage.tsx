import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Progress } from '@/components/ui/Progress'
import { Alert, AlertDescription } from '@/components/ui/Alert'
import { Separator } from '@/components/ui/Separator'
import { usePublicHealthStore } from '@/store/usePublicHealthStore'
import { assessmentScales } from '@/data/publicHealth/assessments'

export default function RiskAssessmentPage() {
  const navigate = useNavigate()
  const { assessmentAnswers, answerAssessmentQuestion, submitAssessment, clearAssessment } = usePublicHealthStore()

  const [currentScaleIdx, setCurrentScaleIdx] = useState(0)
  const [result, setResult] = useState<ReturnType<typeof submitAssessment> | null>(null)

  // Select first scale
  const scale = assessmentScales[currentScaleIdx]

  const handleSubmit = () => {
    if (scale) {
      const r = submitAssessment(scale)
      setResult(r)
    }
  }

  const handleReset = () => {
    clearAssessment()
    setResult(null)
  }

  if (assessmentScales.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">📋</div>
        <h1 className="text-2xl font-bold text-neutral-900 mb-2">风险评估</h1>
        <p className="text-neutral-500 mb-4">评估量表数据正在加载中...</p>
        <Button onClick={() => navigate('/public-health')}>返回公共卫生指引</Button>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Button variant="ghost" size="sm" onClick={() => navigate('/public-health')} className="mb-4">← 返回</Button>

      {!result ? (
        <>
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-neutral-900">{scale.name}</h1>
            <p className="text-sm text-neutral-500 mt-1">{scale.description}</p>
            <div className="mt-3">
              <Progress value={(Object.keys(assessmentAnswers).length / scale.questions.length) * 100} />
              <p className="text-xs text-neutral-500 mt-1">
                已完成 {Object.keys(assessmentAnswers).length} / {scale.questions.length} 题
              </p>
            </div>
          </div>

          <Alert variant="warning" className="mb-6">
            <AlertDescription className="text-xs">
              ⚠️ 本评估仅供健康风险筛查参考，不构成医疗诊断。如有身体不适请及时就医。
            </AlertDescription>
          </Alert>

          <Card>
            <CardContent className="space-y-6 pt-6">
              {scale.questions.map((question, qIdx) => (
                <div key={question.id} className="p-4 rounded-lg border border-neutral-200">
                  <p className="text-sm font-medium mb-3">
                    {qIdx + 1}. {question.text}
                    {question.required && <span className="text-red-500 ml-1">*</span>}
                  </p>
                  <div className="space-y-2">
                    {question.options.map(opt => {
                      const currentAnswer = assessmentAnswers[question.id]
                      const isSelected = currentAnswer !== undefined && String(currentAnswer) === String(opt.value)
                      return (
                        <label
                          key={String(opt.value)}
                          className={`flex items-center gap-2 p-2.5 rounded-lg cursor-pointer transition-colors ${isSelected ? 'bg-primary-50 border border-primary-200' : 'hover:bg-neutral-50 border border-transparent'
                            }`}
                        >
                          <input
                            type="radio"
                            name={question.id}
                            value={String(opt.value)}
                            checked={isSelected}
                            onChange={() => answerAssessmentQuestion(question.id, opt.value)}
                            className="accent-primary"
                          />
                          <span className="text-sm">{opt.label}</span>
                        </label>
                      )
                    })}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="mt-6 flex gap-3">
            <Button variant="outline" onClick={handleReset}>重置</Button>
            <Button
              size="lg"
              className="flex-1"
              onClick={handleSubmit}
              disabled={scale.questions.filter(q => q.required).some(q => assessmentAnswers[q.id] === undefined)}
            >
              提交评估
            </Button>
          </div>
        </>
      ) : (
        /* Results */
        <Card>
          <CardHeader>
            <CardTitle className="text-xl text-center">评估结果</CardTitle>
            <CardDescription className="text-center">{result.scaleName}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-6">
              <div className="text-4xl mb-4">
                {result.riskLevel === '低风险' ? '🟢' : result.riskLevel === '中风险' ? '🟠' : '🔴'}
              </div>
              <div className="text-3xl font-bold text-neutral-900 mb-1">{result.totalScore} 分</div>
              <Badge variant={result.riskLevel === '低风险' ? 'safe' : result.riskLevel === '中风险' ? 'warning' : 'destructive'} className="text-sm px-4 py-1">
                风险等级：{result.riskLevel}
              </Badge>
            </div>

            <Separator className="my-4" />

            <div className="space-y-2">
              <h4 className="font-semibold text-sm">个性化建议：</h4>
              {result.recommendations.map((rec, i) => (
                <div key={i} className="p-3 bg-neutral-50 rounded-lg text-sm">• {rec}</div>
              ))}
            </div>

            <Alert variant="warning" className="mt-6">
              <AlertDescription className="text-xs">
                ⚠️ 评估结果仅供参考，不能替代专业医疗诊断。如有任何健康疑虑，请咨询执业医师。
              </AlertDescription>
            </Alert>

            <div className="flex gap-3 mt-6">
              <Button variant="outline" onClick={handleReset}>重新评估</Button>
              <Button onClick={() => navigate('/public-health')}>返回公共卫生指引</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
