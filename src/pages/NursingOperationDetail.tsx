import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs'
import { Progress } from '@/components/ui/Progress'
import { Alert, AlertDescription } from '@/components/ui/Alert'
import { Checkbox } from '@/components/ui/Checkbox'
import { Separator } from '@/components/ui/Separator'
import { useNursingStore } from '@/store/useNursingStore'
import { useUserStore } from '@/store/useUserStore'
import ReactMarkdown from 'react-markdown'
import { nursingOperations } from '@/data/nursing/operations'
import Nursing3DViewer from '@/components/medical/Nursing3DViewer'

export default function NursingOperationDetail() {
  const { operationId } = useParams<{ operationId: string }>()
  const navigate = useNavigate()
  const operation = nursingOperations.find(o => o.id === operationId)
  const [activeTab, setActiveTab] = useState('procedure')

  const {
    currentStepIndex, setStep, nextStep, prevStep,
    checkedEquipment, toggleEquipment, voiceEnabled, toggleVoice,
    voiceRate, setVoiceRate, quizState, startQuiz, submitQuiz, resetQuiz, currentQuizScore,
  } = useNursingStore()

  const { updateLearningProgress } = useUserStore()

  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({})
  const [quizSubmitted, setQuizSubmitted] = useState(false)

  if (!operation) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">🔍</div>
        <h1 className="text-2xl font-bold text-neutral-900 mb-2">操作未找到</h1>
        <p className="text-neutral-500 mb-4">未找到该护理操作，请检查链接</p>
        <Button onClick={() => navigate('/nursing')}>返回护理操作列表</Button>
      </div>
    )
  }

  const currentStep = operation.procedureSteps[currentStepIndex]
  const totalSteps = operation.procedureSteps.length

  const handleStepChange = (index: number) => {
    setStep(index)
    updateLearningProgress({
      operationId: operation.id,
      operationName: operation.title,
      stepsCompleted: index + 1,
      totalSteps,
      quizScore: null,
      lastAccessed: new Date().toISOString(),
    })
  }

  const handleStartQuiz = () => {
    setQuizAnswers({})
    setQuizSubmitted(false)
    startQuiz()
  }

  const handleQuizSubmit = () => {
    const answers = Object.entries(quizAnswers).map(([errorId, answer]) => ({
      errorPointId: errorId,
      selected: answer,
    }))
    const allErrors = operation.commonErrors.map(e => ({
      errorPointId: e.id,
      description: e.description,
      correction: e.correction,
    }))
    submitQuiz(answers, operation.id, operation.title, allErrors)
    setQuizSubmitted(true)
  }

  const handleVoice = () => {
    if (!voiceEnabled && currentStep) {
      const utterance = new SpeechSynthesisUtterance(currentStep.voiceScript)
      utterance.lang = 'zh-CN'
      utterance.rate = voiceRate
      utterance.onend = () => toggleVoice()
      speechSynthesis.speak(utterance)
    } else {
      speechSynthesis.cancel()
    }
    toggleVoice()
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back button */}
      <Button variant="ghost" size="sm" onClick={() => navigate('/nursing')} className="mb-4">
        ← 返回列表
      </Button>

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-2xl font-bold text-neutral-900">{operation.title}</h1>
          <Badge variant="info">📖 {operation.sourceTextbook}</Badge>
        </div>
        <p className="text-sm text-neutral-500">{operation.description}</p>
        <div className="flex gap-2 mt-2">
          <Badge variant="outline">⏱ {operation.estimatedTime}分钟</Badge>
          <Badge variant="outline">📊 难度 {operation.difficulty}/5</Badge>
          <Badge variant="secondary">📚 {totalSteps}个步骤</Badge>
        </div>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="w-full overflow-x-auto flex-nowrap">
          <TabsTrigger value="indications">📋 适应症</TabsTrigger>
          <TabsTrigger value="equipment">🧰 用物准备</TabsTrigger>
          <TabsTrigger value="procedure">📝 操作流程</TabsTrigger>
          <TabsTrigger value="errors">⚠️ 易错点</TabsTrigger>
          <TabsTrigger value="assessment">📊 考核标准</TabsTrigger>
          <TabsTrigger value="quiz">✏️ 模拟考核</TabsTrigger>
          {operation.threeDConfig && (
            <TabsTrigger value="3d-view">🏥 3D操作演示</TabsTrigger>
          )}
        </TabsList>

        {/* Tab 1: Indications */}
        <TabsContent value="indications">
          <Card>
            <CardHeader><CardTitle className="text-lg">操作指征与适应症</CardTitle></CardHeader>
            <CardContent className="prose-medical">
              <ReactMarkdown>{operation.indications.content}</ReactMarkdown>
              {operation.indications.contraindications.length > 0 && (
                <>
                  <h3>禁忌症</h3>
                  <ul>
                    {operation.indications.contraindications.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                </>
              )}
              <Separator className="my-4" />
              <div className="text-xs text-neutral-500">
                <strong>参考来源：</strong>
                {operation.indications.sources.map((s, i) => (
                  <span key={i}>{(i > 0 ? '; ' : '') + s.title}</span>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 2: Equipment Checklist */}
        <TabsContent value="equipment">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">用物准备清单</CardTitle>
              <p className="text-xs text-neutral-500">请逐项核对所需物品（红色标记为关键物品）</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {operation.equipmentChecklist.map(item => {
                  const isChecked = (checkedEquipment[operation.id] || []).includes(item.id)
                  return (
                    <div
                      key={item.id}
                      className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${isChecked ? 'bg-green-50 border-green-200' : item.isCritical ? 'bg-red-50 border-red-200' : 'bg-white border-neutral-200'
                        }`}
                      onClick={() => toggleEquipment(operation.id, item.id)}
                    >
                      <Checkbox checked={isChecked} readOnly />
                      <div className="flex-1">
                        <span className={item.isCritical ? 'text-red-700 font-medium' : ''}>{item.name}</span>
                        <span className="text-neutral-400 text-xs ml-2">×{item.quantity}</span>
                        {item.specification && <span className="text-neutral-400 text-xs ml-1">({item.specification})</span>}
                      </div>
                      {item.isCritical && <Badge variant="destructive" className="text-[10px]">关键</Badge>}
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 3: Procedure Steps */}
        <TabsContent value="procedure">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">分步操作流程</CardTitle>
                <div className="flex items-center gap-3">
                  <Button variant="outline" size="sm" onClick={handleVoice} className={voiceEnabled ? 'bg-primary-50' : ''}>
                    {voiceEnabled ? '⏹ 停止播报' : '🔊 语音播报'}
                  </Button>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs text-neutral-500">步骤 {currentStepIndex + 1} / {totalSteps}</span>
                <Progress value={((currentStepIndex + 1) / totalSteps) * 100} className="flex-1" />
              </div>
            </CardHeader>
            <CardContent>
              {currentStep && (
                <div className="space-y-4">
                  <div className="p-6 rounded-xl bg-primary-50 border border-primary-100">
                    <h3 className="text-lg font-semibold text-primary-700 mb-3">
                      步骤 {currentStep.stepNumber}：{currentStep.title}
                    </h3>
                    <div className="prose-medical">
                      <ReactMarkdown>{currentStep.description}</ReactMarkdown>
                    </div>
                  </div>

                  {currentStep.tips.length > 0 && (
                    <Alert variant="info">
                      <AlertDescription>
                        <strong>💡 操作要点：</strong>
                        <ul className="mt-1">
                          {currentStep.tips.map((tip, i) => <li key={i} className="text-xs">{tip}</li>)}
                        </ul>
                      </AlertDescription>
                    </Alert>
                  )}

                  {currentStep.errorRisks.length > 0 && (
                    <Alert variant="warning">
                      <AlertDescription>
                        <strong>⚠️ 常见错误风险：</strong> {currentStep.errorRisks.join('、')}
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
              )}

              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={prevStep} disabled={currentStepIndex === 0}>
                  ← 上一步
                </Button>
                <Button onClick={() => handleStepChange(currentStepIndex + 1)} disabled={currentStepIndex >= totalSteps - 1}>
                  下一步 →
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 4: Common Errors */}
        <TabsContent value="errors">
          <Card>
            <CardHeader><CardTitle className="text-lg">临床易错点提示</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-4">
                {operation.commonErrors.map(error => (
                  <div key={error.id} className="p-4 rounded-lg border border-orange-200 bg-orange-50">
                    <div className="flex items-start gap-3">
                      <Badge variant={error.severity === 'critical' ? 'destructive' : error.severity === 'major' ? 'warning' : 'secondary'}>
                        {error.severity === 'critical' ? '致命' : error.severity === 'major' ? '重要' : '一般'}
                      </Badge>
                      <div>
                        <p className="text-sm font-medium text-neutral-800">❌ {error.description}</p>
                        <p className="text-sm text-green-700 mt-1">✅ {error.correction}</p>
                        <p className="text-xs text-neutral-500 mt-1">关联步骤: {error.relatedStepIds.join(', ')}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 5: Assessment Criteria */}
        <TabsContent value="assessment">
          <Card>
            <CardHeader><CardTitle className="text-lg">实操考核扣分标准</CardTitle></CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-neutral-100">
                      <th className="p-3 text-left">考核项目</th>
                      <th className="p-3 text-center">满分</th>
                      <th className="p-3 text-left">评分标准</th>
                      <th className="p-3 text-left">不合格条件</th>
                    </tr>
                  </thead>
                  <tbody>
                    {operation.assessmentCriteria.map(criterion => (
                      <tr key={criterion.id} className="border-t border-neutral-200">
                        <td className="p-3 font-medium">{criterion.aspect}</td>
                        <td className="p-3 text-center">{criterion.maxScore}</td>
                        <td className="p-3 text-xs">{criterion.description}</td>
                        <td className="p-3 text-xs text-red-600">
                          {criterion.failConditions.map((f, i) => <div key={i}>• {f}</div>)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 6: Quiz */}
        <TabsContent value="quiz">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">模拟实操考核</CardTitle>
              <p className="text-xs text-neutral-500">识别错误场景，选择正确操作流程</p>
            </CardHeader>
            <CardContent>
              {quizState === 'idle' ? (
                <div className="text-center py-8">
                  <div className="text-4xl mb-4">✏️</div>
                  <p className="text-neutral-600 mb-4">随机抽取{operation.commonErrors.length}个错误场景，测试您的识别能力</p>
                  <Button size="lg" onClick={handleStartQuiz}>开始考核</Button>
                </div>
              ) : quizState === 'in-progress' ? (
                <div className="space-y-6">
                  {operation.commonErrors.map((error, idx) => (
                    <div key={error.id} className="p-4 rounded-lg border border-neutral-200">
                      <p className="font-medium text-sm mb-3">
                        题目 {idx + 1}：以下场景中，操作者存在什么问题？
                      </p>
                      <p className="text-sm text-neutral-700 p-3 bg-neutral-50 rounded-lg mb-3">
                        {error.description}
                      </p>
                      <div className="space-y-2">
                        {[
                          { value: 'correct', label: '这是正确的操作' },
                          { value: 'error', label: error.description },
                          { value: 'wrong-way', label: '操作手法不正确' },
                        ].map(opt => (
                          <label key={opt.value} className="flex items-center gap-2 p-2 rounded-lg hover:bg-neutral-50 cursor-pointer">
                            <input
                              type="radio"
                              name={`quiz-${error.id}`}
                              value={opt.value}
                              checked={quizAnswers[error.id] === opt.value}
                              onChange={() => setQuizAnswers({ ...quizAnswers, [error.id]: opt.value })}
                              className="accent-primary"
                            />
                            <span className="text-sm">{opt.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                  <Button size="lg" className="w-full" onClick={handleQuizSubmit} disabled={Object.keys(quizAnswers).length === 0}>
                    提交考核
                  </Button>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-4xl mb-4">{currentQuizScore && currentQuizScore >= 80 ? '🎉' : '📚'}</div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    考核完成！得分：<span className={currentQuizScore && currentQuizScore >= 80 ? 'text-green-600' : 'text-orange-600'}>{currentQuizScore}分</span>
                  </h3>
                  <p className="text-sm text-neutral-500 mb-6">
                    {currentQuizScore && currentQuizScore >= 80
                      ? '非常棒！您已很好地掌握了这项操作。'
                      : '继续加油！建议重点复习易错点。'}
                  </p>
                  <div className="flex gap-3 justify-center">
                    <Button variant="outline" onClick={resetQuiz}>重新考核</Button>
                    <Button onClick={() => setActiveTab('errors')}>查看易错点 →</Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        {/* Tab 7: 3D View */}
        {operation.threeDConfig && (
          <TabsContent value="3d-view">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">🏥 3D操作引导</CardTitle>
                <p className="text-xs text-neutral-500">
                  低多边形人体模型 · 操作部位标注 · 可拖拽旋转/缩放
                </p>
              </CardHeader>
              <CardContent>
                <Alert variant="info" className="mb-4">
                  <AlertDescription className="text-xs">
                    💡 红色球形标注点为{operation.title}的关键操作部位，拖拽鼠标可旋转模型查看不同角度。
                  </AlertDescription>
                </Alert>
                <Nursing3DViewer
                  bodyRegion={operation.threeDConfig.bodyRegion}
                  annotationPoints={operation.threeDConfig.annotationPoints}
                  activeStep={currentStepIndex + 1}
                />
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  )
}
