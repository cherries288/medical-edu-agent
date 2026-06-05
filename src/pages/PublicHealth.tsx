import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs'
import { Alert, AlertDescription } from '@/components/ui/Alert'
import { diseases } from '@/data/publicHealth/diseases'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area,
} from 'recharts'

// ============================================================
// Simulated epidemic monitoring data (for teaching demo)
// ============================================================

const SIMULATED_CASES = [
  { date: '1月', 流感: 3, 诺如病毒: 0, 水痘: 1, 手足口病: 0 },
  { date: '2月', 流感: 5, 诺如病毒: 1, 水痘: 0, 手足口病: 0 },
  { date: '3月', 流感: 12, 诺如病毒: 3, 水痘: 2, 手足口病: 0 },
  { date: '4月', 流感: 8, 诺如病毒: 2, 水痘: 4, 手足口病: 1 },
  { date: '5月', 流感: 3, 诺如病毒: 1, 水痘: 3, 手足口病: 3 },
  { date: '6月', 流感: 1, 诺如病毒: 0, 水痘: 1, 手足口病: 5 },
  { date: '7月', 流感: 0, 诺如病毒: 0, 水痘: 0, 手足口病: 2 },
  { date: '8月', 流感: 0, 诺如病毒: 0, 水痘: 0, 手足口病: 1 },
  { date: '9月', 流感: 2, 诺如病毒: 2, 水痘: 1, 手足口病: 2 },
  { date: '10月', 流感: 6, 诺如病毒: 5, 水痘: 2, 手足口病: 1 },
  { date: '11月', 流感: 10, 诺如病毒: 4, 水痘: 1, 手足口病: 0 },
  { date: '12月', 流感: 8, 诺如病毒: 2, 水痘: 1, 手足口病: 0 },
]

const CLASS_DISTRIBUTION = [
  { name: '临床21级', 病例数: 5, 隔离人数: 2 },
  { name: '护理22级', 病例数: 3, 隔离人数: 1 },
  { name: '临床22级', 病例数: 4, 隔离人数: 1 },
  { name: '护理21级', 病例数: 2, 隔离人数: 0 },
  { name: '药学院21级', 病例数: 1, 隔离人数: 0 },
  { name: '公卫学院22级', 病例数: 3, 隔离人数: 1 },
  { name: '其他班级', 病例数: 4, 隔离人数: 2 },
]

const RESPONSE_PROGRESS = [
  { name: '已排查', value: 85, color: '#00B42A' },
  { name: '排查中', value: 10, color: '#FF7D00' },
  { name: '待排查', value: 5, color: '#FF4D4F' },
]

const INTERVENTION_COMPARISON = [
  { 措施: '无干预', 病例数: 45, 重症数: 5 },
  { 措施: '基础防控', 病例数: 25, 重症数: 2 },
  { 措施: '综合干预', 病例数: 8, 重症数: 1 },
]

const COLORS = ['#165DFF', '#00B42A', '#FF7D00', '#FF4D4F', '#722ED1', '#13C2C2']

// ============================================================
// Custom Tooltip
// ============================================================

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white shadow-lg rounded-lg px-4 py-3 border border-neutral-200 text-xs">
      <p className="font-semibold text-neutral-800 mb-1">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color }}>
          {p.name}: {p.value} 例
        </p>
      ))}
    </div>
  )
}

export default function PublicHealth() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('diseases')
  const [selectedDisease, setSelectedDisease] = useState<string>('all')

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-neutral-900">公共卫生指引</h1>
        <p className="text-sm text-neutral-500 mt-1">
          校园传染病防控知识库 · 模拟监测看板 · 应急处置流程 · 风险自测
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="diseases">🦠 传染病知识库</TabsTrigger>
          <TabsTrigger value="dashboard">📊 模拟监测看板</TabsTrigger>
          <TabsTrigger value="emergency">🚨 应急处置流程</TabsTrigger>
          <TabsTrigger value="assessment">📋 风险自测</TabsTrigger>
        </TabsList>

        {/* ================================================================ */}
        {/* Diseases Tab */}
        {/* ================================================================ */}
        <TabsContent value="diseases">
          {diseases.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {diseases.map(disease => (
                <Card
                  key={disease.id}
                  className="cursor-pointer hover:shadow-md transition-all"
                  onClick={() => navigate(`/public-health/${disease.id}`)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-base">{disease.name}</CardTitle>
                      <Badge variant={disease.category === 'A' ? 'destructive' : disease.category === 'B' ? 'warning' : 'secondary'}>
                        {disease.category}类传染病
                      </Badge>
                    </div>
                    <CardDescription className="text-xs">{disease.pathogen}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-xs text-neutral-600 space-y-1">
                      <p>🦠 传播途径：{disease.transmissionRoutes.join('、')}</p>
                      <p>⏱ 潜伏期：{disease.incubationPeriod}</p>
                      {disease.seasonalPattern && <p>📅 高发季节：{disease.seasonalPattern}</p>}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-neutral-400">
              <div className="text-6xl mb-4">🦠</div>
              <p>知识库数据正在加载中...</p>
            </div>
          )}
        </TabsContent>

        {/* ================================================================ */}
        {/* Dashboard Tab - Real Recharts visualizations */}
        {/* ================================================================ */}
        <TabsContent value="dashboard">
          <Alert variant="warning" className="mb-6">
            <AlertDescription>
              ⚠️ 本看板数据为教学模拟数据，不代表真实疫情情况。实际疫情数据请以当地疾控中心发布为准。
            </AlertDescription>
          </Alert>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Epidemic curve */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">📈 校园传染病月度趋势</CardTitle>
                <CardDescription>模拟数据 · 全年新发病例趋势</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={SIMULATED_CASES}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="date" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Area type="monotone" dataKey="流感" stroke="#FF4D4F" fill="#FF4D4F20" strokeWidth={2} />
                    <Area type="monotone" dataKey="诺如病毒" stroke="#FF7D00" fill="#FF7D0020" strokeWidth={2} />
                    <Area type="monotone" dataKey="水痘" stroke="#165DFF" fill="#165DFF20" strokeWidth={2} />
                    <Area type="monotone" dataKey="手足口病" stroke="#722ED1" fill="#722ED120" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Class distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">🏫 班级病例分布</CardTitle>
                <CardDescription>模拟数据 · 各班级感染情况</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={CLASS_DISTRIBUTION} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis type="number" fontSize={12} />
                    <YAxis type="category" dataKey="name" width={90} fontSize={11} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="病例数" fill="#165DFF" radius={[0, 4, 4, 0]} />
                    <Bar dataKey="隔离人数" fill="#FF7D00" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Contact tracing progress */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">🔍 密切接触排查进度</CardTitle>
                <CardDescription>模拟数据 · 密接人员排查状态</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-6">
                  <ResponsiveContainer width="60%" height={220}>
                    <PieChart>
                      <Pie
                        data={RESPONSE_PROGRESS}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={85}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {RESPONSE_PROGRESS.map((entry, i) => (
                          <Cell key={i} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-3">
                    {RESPONSE_PROGRESS.map(item => (
                      <div key={item.name} className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <div>
                          <p className="text-sm font-medium text-neutral-700">{item.name}</p>
                          <p className="text-2xl font-bold text-neutral-900">{item.value}%</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Intervention comparison */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">🛡️ 防控措施效果对比</CardTitle>
                <CardDescription>模拟数据 · 不同干预策略下的病例数对比</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={INTERVENTION_COMPARISON}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="措施" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="病例数" fill="#165DFF" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="重症数" fill="#FF4D4F" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* ================================================================ */}
        {/* Emergency Tab */}
        {/* ================================================================ */}
        <TabsContent value="emergency">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">应急处置流程</CardTitle>
              <CardDescription>校园传染病发现后的标准应急处置步骤（参考国家卫健委《学校传染病防控技术方案》）</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { step: 1, title: '发现疑似病例', action: '教师/辅导员发现学生出现传染病疑似症状（发热、皮疹、呕吐、腹泻等）', contact: '班主任、辅导员', highlight: '首道防线：早发现、早报告' },
                  { step: 2, title: '临时隔离', action: '将疑似病例转移至校内临时隔离室，佩戴医用外科口罩，安抚学生情绪', contact: '校医室（值班电话）', highlight: '减少传播风险，保护其他师生' },
                  { step: 3, title: '上报校医', action: '立即通知校医进行初步评估，测量体温，记录症状和接触史，填写《学校传染病登记表》', contact: '校医室值班电话', highlight: '专业初筛，决定是否转诊' },
                  { step: 4, title: '班级消毒', action: '对疑似病例所在教室、宿舍、卫生间、走廊等公共区域进行预防性消毒（含氯消毒剂500mg/L）', contact: '后勤保障部门', highlight: '切断传播途径' },
                  { step: 5, title: '密切接触者观察', action: '排查发病前2天内的密切接触者，进行每日健康监测（体温+症状），必要时安排隔离观察', contact: '校医室、辅导员', highlight: '最长潜伏期内持续观察' },
                  { step: 6, title: '健康宣教', action: '对相关班级开展传染病防控知识宣教，指导正确洗手、戴口罩、开窗通风，消除恐慌情绪', contact: '校医室、学生处', highlight: '科学防控，避免恐慌' },
                ].map(s => (
                  <div key={s.step} className="flex items-start gap-4 p-4 rounded-lg border border-neutral-200 bg-white hover:border-primary/30 transition-colors">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white font-bold text-sm">
                      {s.step}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-neutral-900">{s.title}</h4>
                        <Badge variant="info" className="text-xs">{s.highlight}</Badge>
                      </div>
                      <p className="text-sm text-neutral-600 mt-1">{s.action}</p>
                      <p className="text-xs text-neutral-400 mt-1">📞 负责人：{s.contact}</p>
                    </div>
                    <div className="flex items-center text-2xl">→</div>
                  </div>
                ))}
              </div>

              {/* Emergency contacts */}
              <Card className="mt-6 bg-neutral-50 border-warning/30">
                <CardHeader>
                  <CardTitle className="text-sm text-warning">📞 校内应急联系方式</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                    <div className="text-center p-3 bg-white rounded-lg">
                      <div className="text-lg mb-1">🏥</div>
                      <p className="font-semibold">校医室</p>
                      <p className="text-neutral-500">XXX-XXXXXXXX</p>
                    </div>
                    <div className="text-center p-3 bg-white rounded-lg">
                      <div className="text-lg mb-1">🚑</div>
                      <p className="font-semibold">急救电话</p>
                      <p className="text-red-600 font-bold">120</p>
                    </div>
                    <div className="text-center p-3 bg-white rounded-lg">
                      <div className="text-lg mb-1">🛡️</div>
                      <p className="font-semibold">疾控中心</p>
                      <p className="text-neutral-500">XXX-XXXXXXXX</p>
                    </div>
                    <div className="text-center p-3 bg-white rounded-lg">
                      <div className="text-lg mb-1">🏫</div>
                      <p className="font-semibold">学生处</p>
                      <p className="text-neutral-500">XXX-XXXXXXXX</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ================================================================ */}
        {/* Assessment Tab */}
        {/* ================================================================ */}
        <TabsContent value="assessment">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">疾病风险自测</CardTitle>
              <CardDescription>基于标准化量表的传染病风险自我评估（评估结果仅供教学参考，不构成医疗建议）</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <div className="text-4xl mb-4">📋</div>
                <p className="text-neutral-600 mb-4">使用标准化量表评估您的传染病感染风险</p>
                <div className="flex gap-3 justify-center">
                  <Button onClick={() => navigate('/public-health/assessment')}>流感风险评估 →</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
