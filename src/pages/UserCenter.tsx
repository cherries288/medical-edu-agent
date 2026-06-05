import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs'
import { Progress } from '@/components/ui/Progress'
import { Separator } from '@/components/ui/Separator'
import { Alert, AlertDescription } from '@/components/ui/Alert'
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/Dialog'
import { useUserStore } from '@/store/useUserStore'
import type { UserIdentity } from '@/types'
import HealthTrendDashboard from '@/components/medical/HealthTrendDashboard'

const IDENTITY_LABELS: Record<UserIdentity, string> = {
  student: '医学生',
  teacher: '专业教师',
  'medical-staff': '医护人员',
  general: '普通师生',
}

const IDENTITY_DESCS: Record<UserIdentity, string> = {
  student: '护理/临床/医技/公卫/药生院系学生，获取教材级专业回答',
  teacher: '教学考核与案例备课支持，查看学生易错点分布',
  'medical-staff': '校医务室/附属医院人员，快速查询操作规范与用药指南',
  general: '校内师生员工，获取通俗易懂的健康科普内容',
}

export default function UserCenter() {
  const {
    identity, setIdentity, nickname, setNickname,
    bookmarks, removeBookmark,
    learningProgress, quizScores, errorCollection,
    healthRecords, addHealthRecord,
    clearAllData,
  } = useUserStore()

  const [activeTab, setActiveTab] = useState('overview')
  const [healthForm, setHealthForm] = useState({ temperature: '', bloodPressure: '', weight: '', notes: '' })
  const [showClearDialog, setShowClearDialog] = useState(false)

  const addHealthData = () => {
    const record = {
      id: `hr-${Date.now()}`,
      date: new Date().toISOString(),
      metrics: {} as Record<string, number>,
      notes: healthForm.notes,
    }
    if (healthForm.temperature) record.metrics['temperature'] = parseFloat(healthForm.temperature)
    if (healthForm.bloodPressure) record.metrics['bloodPressure'] = parseFloat(healthForm.bloodPressure)
    if (healthForm.weight) record.metrics['weight'] = parseFloat(healthForm.weight)
    addHealthRecord(record)
    setHealthForm({ temperature: '', bloodPressure: '', weight: '', notes: '' })
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-primary to-primary-700 rounded-2xl p-6 mb-8 text-white">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-3xl font-bold backdrop-blur">
            {nickname ? nickname[0] : '👤'}
          </div>
          <div>
            <h1 className="text-xl font-bold">{nickname || '用户'}</h1>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="secondary" className="!bg-white/20 !text-white border-white/20">
                {IDENTITY_LABELS[identity]}
              </Badge>
              <span className="text-sm text-white/70">{IDENTITY_DESCS[identity]}</span>
            </div>
          </div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="w-full overflow-x-auto">
          <TabsTrigger value="overview">📊 学习概览</TabsTrigger>
          <TabsTrigger value="errors">⚠️ 错题本</TabsTrigger>
          <TabsTrigger value="bookmarks">⭐ 收藏夹</TabsTrigger>
          <TabsTrigger value="health">❤️ 健康档案</TabsTrigger>
          <TabsTrigger value="settings">⚙️ 设置</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader><CardTitle className="text-sm">学习进度</CardTitle></CardHeader>
              <CardContent>
                {learningProgress.length > 0 ? (
                  <div className="space-y-3">
                    {learningProgress.slice(0, 5).map(p => (
                      <div key={p.operationId}>
                        <div className="flex justify-between text-xs mb-1">
                          <span>{p.operationName}</span>
                          <span>{Math.round((p.stepsCompleted / p.totalSteps) * 100)}%</span>
                        </div>
                        <Progress value={Math.round((p.stepsCompleted / p.totalSteps) * 100)} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-neutral-400 text-center py-4">暂无学习记录</p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="text-sm">考核成绩</CardTitle></CardHeader>
              <CardContent>
                {quizScores.length > 0 ? (
                  <div className="space-y-2">
                    {quizScores.slice(-5).reverse().map((q, i) => (
                      <div key={i} className="flex justify-between items-center text-sm p-2 bg-neutral-50 rounded">
                        <span>{q.operationName}</span>
                        <Badge variant={q.score >= 80 ? 'safe' : q.score >= 60 ? 'warning' : 'destructive'}>
                          {q.score}分
                        </Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-neutral-400 text-center py-4">暂无考核记录</p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="text-sm">统计数据</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm"><span>📚 已学习操作</span><span className="font-bold">{learningProgress.length}</span></div>
                  <div className="flex justify-between text-sm"><span>✏️ 已完成考核</span><span className="font-bold">{quizScores.length}</span></div>
                  <div className="flex justify-between text-sm"><span>⚠️ 错题数量</span><span className="font-bold">{errorCollection.length}</span></div>
                  <div className="flex justify-between text-sm"><span>⭐ 收藏数量</span><span className="font-bold">{bookmarks.length}</span></div>
                  <div className="flex justify-between text-sm"><span>📋 健康记录</span><span className="font-bold">{healthRecords.length}</span></div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Error Collection Tab */}
        <TabsContent value="errors">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">错题本</CardTitle>
              <CardDescription>记录您在高频易错点考核中的所有错误，便于针对性复习</CardDescription>
            </CardHeader>
            <CardContent>
              {errorCollection.length > 0 ? (
                <div className="space-y-3">
                  {errorCollection.map((error, idx) => (
                    <div key={idx} className={`p-4 rounded-lg border ${error.reviewed ? 'bg-green-50 border-green-200' : 'bg-orange-50 border-orange-200'}`}>
                      <div className="flex items-start justify-between">
                        <div>
                          <Badge variant="outline" className="text-[10px] mb-1">{error.operationName}</Badge>
                          <p className="text-sm font-medium text-neutral-800">❌ {error.description}</p>
                          <p className="text-sm text-green-700 mt-1">✅ {error.correction}</p>
                        </div>
                        <Badge variant={error.reviewed ? 'safe' : 'warning'}>
                          {error.reviewed ? '已复习' : '待复习'}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-neutral-400 text-center py-8">暂无错题记录，完成护理操作考核后会自动收录</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Bookmarks Tab */}
        <TabsContent value="bookmarks">
          <Card>
            <CardHeader><CardTitle className="text-lg">收藏夹</CardTitle></CardHeader>
            <CardContent>
              {bookmarks.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {bookmarks.map(bm => (
                    <div key={bm.id} className="flex items-center justify-between p-3 rounded-lg border border-neutral-200">
                      <div>
                        <Badge variant="outline" className="text-[10px] mb-1">{bm.type}</Badge>
                        <p className="text-sm font-medium">{bm.title}</p>
                      </div>
                      <Button variant="ghost" size="icon-sm" onClick={() => removeBookmark(bm.id)}>✕</Button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-neutral-400 text-center py-8">暂无收藏内容</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Health Records Tab */}
        <TabsContent value="health">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-1">
              <CardHeader><CardTitle className="text-sm">添加健康记录</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <label className="text-xs text-neutral-500">体温 (°C)</label>
                  <Input type="number" step="0.1" value={healthForm.temperature} onChange={e => setHealthForm({ ...healthForm, temperature: e.target.value })} placeholder="36.5" />
                </div>
                <div>
                  <label className="text-xs text-neutral-500">血压 (mmHg)</label>
                  <Input type="number" value={healthForm.bloodPressure} onChange={e => setHealthForm({ ...healthForm, bloodPressure: e.target.value })} placeholder="120" />
                </div>
                <div>
                  <label className="text-xs text-neutral-500">体重 (kg)</label>
                  <Input type="number" step="0.1" value={healthForm.weight} onChange={e => setHealthForm({ ...healthForm, weight: e.target.value })} placeholder="65" />
                </div>
                <div>
                  <label className="text-xs text-neutral-500">备注</label>
                  <Input value={healthForm.notes} onChange={e => setHealthForm({ ...healthForm, notes: e.target.value })} placeholder="身体感受..." />
                </div>
                <Button size="sm" className="w-full" onClick={addHealthData} disabled={!healthForm.temperature && !healthForm.bloodPressure && !healthForm.weight}>
                  保存记录
                </Button>
                <Alert variant="info" className="text-xs">
                  <AlertDescription>健康数据仅存储在您本地浏览器中，不上传任何服务器，采用加密存储。</AlertDescription>
                </Alert>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader><CardTitle className="text-lg">健康记录</CardTitle></CardHeader>
              <CardContent>
                {healthRecords.length > 0 ? (
                  <div className="space-y-2">
                    {healthRecords.slice(-10).reverse().map(rec => (
                      <div key={rec.id} className="p-3 bg-neutral-50 rounded-lg text-sm">
                        <p className="text-xs text-neutral-400">{new Date(rec.date).toLocaleString('zh-CN')}</p>
                        <div className="flex gap-4 mt-1">
                          {rec.metrics['temperature'] && <span>🌡 {rec.metrics['temperature']}°C</span>}
                          {rec.metrics['bloodPressure'] && <span>❤️ {rec.metrics['bloodPressure']} mmHg</span>}
                          {rec.metrics['weight'] && <span>⚖️ {rec.metrics['weight']} kg</span>}
                        </div>
                        {rec.notes && <p className="text-xs text-neutral-500 mt-1">📝 {rec.notes}</p>}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-neutral-400 text-center py-8">暂无健康记录</p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Health Trend Dashboard */}
          {healthRecords.length >= 2 && (
            <div className="mt-6">
              <HealthTrendDashboard />
            </div>
          )}
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings">
          <div className="space-y-6">
            <Card>
              <CardHeader><CardTitle className="text-lg">身份设置</CardTitle></CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(Object.entries(IDENTITY_LABELS) as [UserIdentity, string][]).map(([key, label]) => (
                    <button
                      key={key}
                      onClick={() => setIdentity(key)}
                      className={`p-4 rounded-xl border-2 transition-all text-center ${identity === key ? 'border-primary bg-primary-50' : 'border-neutral-200 hover:border-primary-200'
                        }`}
                    >
                      <div className="text-2xl mb-1">
                        {{ student: '🎓', teacher: '👨‍🏫', 'medical-staff': '👨‍⚕️', general: '👤' }[key]}
                      </div>
                      <p className="text-sm font-medium">{label}</p>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="text-lg">昵称设置</CardTitle></CardHeader>
              <CardContent>
                <div className="flex gap-3">
                  <Input value={nickname} onChange={e => setNickname(e.target.value)} placeholder="请输入昵称..." className="max-w-xs" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-red-200">
              <CardHeader><CardTitle className="text-lg text-red-600">数据管理</CardTitle></CardHeader>
              <CardContent>
                <p className="text-sm text-neutral-600 mb-4">
                  清除所有本地存储的用户数据，包括学习进度、考核记录、错题本、收藏夹、健康档案等。
                  此操作不可撤销。
                </p>
                <Dialog open={showClearDialog} onOpenChange={setShowClearDialog}>
                  <DialogTrigger>
                    <Button variant="destructive">清除全部本地数据</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>确认清除数据？</DialogTitle>
                      <DialogDescription>
                        此操作将清除您的所有本地数据（学习记录、考核成绩、收藏、健康档案），不可恢复。
                      </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                      <DialogClose>
                        <Button variant="outline">取消</Button>
                      </DialogClose>
                      <Button variant="destructive" onClick={() => { clearAllData(); setShowClearDialog(false); }}>
                        确认清除
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
