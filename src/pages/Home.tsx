import { useNavigate } from 'react-router-dom'
import { useUserStore } from '@/store/useUserStore'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem, SelectGroup } from '@/components/ui/Select'
import type { UserIdentity } from '@/types'

const SCENARIOS = [
  { id: 'nursing', title: '护理操作指导', desc: '15+临床护理操作标准化流程，易错点闯关考核，3D操作引导', icon: '💉', route: '/nursing', color: 'from-blue-500 to-blue-600', badge: '核心功能' },
  { id: 'medication', title: '合理用药助手', desc: '药品查询、药物相互作用检查、特殊人群用药过滤、用药方案推荐', icon: '💊', route: '/medication', color: 'from-green-500 to-green-600', badge: '安全校验' },
  { id: 'public-health', title: '公共卫生指引', desc: '传染病防控知识库、模拟监测看板、应急处置流程、风险自测', icon: '🦠', route: '/public-health', color: 'from-orange-500 to-orange-600', badge: '校园专属' },
  { id: 'emergency', title: '急救技能指南', desc: '心肺复苏、海姆立克、创伤急救等常见急救操作标准化流程', icon: '🚑', route: '/nursing?category=emergency', color: 'from-red-500 to-red-600' },
  { id: 'infectious', title: '传染病防控', desc: '校园常见传染病识别、传播途径、预防措施、上报流程', icon: '🛡️', route: '/public-health', color: 'from-purple-500 to-purple-600' },
  { id: 'health-assessment', title: '健康风险评估', desc: '标准化量表自测、风险等级评估、个性化建议、报告导出', icon: '📋', route: '/public-health/assessment', color: 'from-teal-500 to-teal-600' },
  { id: 'qa', title: '智能医学问答', desc: '支持文本/语音输入，8个场景快捷入口，身份适配回答深度', icon: '💬', route: '/qa', color: 'from-indigo-500 to-indigo-600', badge: 'AI驱动' },
  { id: 'user-center', title: '个人学习中心', desc: '学习进度追踪、错题本、健康档案、收藏管理', icon: '👤', route: '/user-center', color: 'from-gray-500 to-gray-600' },
]

const IDENTITY_OPTIONS: { value: UserIdentity; label: string; desc: string }[] = [
  { value: 'student', label: '医学生', desc: '护理/临床/医技/公卫/药生院系' },
  { value: 'teacher', label: '专业教师', desc: '教学考核、案例备课' },
  { value: 'medical-staff', label: '医护人员', desc: '校医务室/附属医院' },
  { value: 'general', label: '普通师生', desc: '日常健康咨询' },
]

export default function Home() {
  const navigate = useNavigate()
  const { identity, setIdentity, nickname } = useUserStore()

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-3xl backdrop-blur">
                ⚕
              </div>
              <div>
                <Badge variant="secondary" className="!bg-white/20 !text-white border-white/20">v1.0</Badge>
                <h1 className="text-3xl lg:text-4xl font-bold mt-2 tracking-tight">
                  医学专业特色智能体
                </h1>
              </div>
            </div>
            <p className="text-lg text-white/80 leading-relaxed">
              面向医学院校的教学实训与校园健康服务信息化平台。
              覆盖<strong className="text-white">护理操作</strong>、<strong className="text-white">合理用药</strong>、<strong className="text-white">公共卫生</strong>三大核心场景，
              为医学生、教师和普通师生提供专业、安全、便捷的医学智能服务。
            </p>

            {/* Identity Selector */}
            <div className="mt-8 bg-white/10 backdrop-blur rounded-xl p-4 inline-flex items-center gap-4 flex-wrap">
              <span className="text-sm text-white/70">我的身份：</span>
              <Select value={identity} onValueChange={(v) => setIdentity(v as UserIdentity)}>
                <SelectTrigger className="w-48 !bg-white/20 !border-white/30 !text-white">
                  <SelectValue placeholder="选择身份" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {IDENTITY_OPTIONS.map(opt => (
                      <SelectItem key={opt.value} value={opt.value}>
                        <div className="flex flex-col">
                          <span>{opt.label}</span>
                          <span className="text-[10px] text-neutral-400">{opt.desc}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Scenario Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 pb-20">
        <div className="mb-8">
          <h2 className="text-xl font-bold text-neutral-900">选择服务场景</h2>
          <p className="text-sm text-neutral-500 mt-1">8大核心功能模块，满足医学教学与校园健康服务全场景需求</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {SCENARIOS.map(scenario => (
            <Card
              key={scenario.id}
              className="group cursor-pointer hover:shadow-md hover:-translate-y-1 transition-all duration-200"
              onClick={() => navigate(scenario.route)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${scenario.color} text-2xl shadow-sm`}>
                    {scenario.icon}
                  </div>
                  {scenario.badge && (
                    <Badge variant="info" className="text-[10px]">{scenario.badge}</Badge>
                  )}
                </div>
                <CardTitle className="text-base mt-3 group-hover:text-primary transition-colors">
                  {scenario.title}
                </CardTitle>
                <CardDescription className="text-xs leading-relaxed">
                  {scenario.desc}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        {/* Compliance note */}
        <div className="mt-12 p-4 rounded-xl bg-orange-50 border border-orange-200">
          <div className="flex items-start gap-3">
            <span className="text-lg shrink-0">⚠️</span>
            <div>
              <h4 className="text-sm font-semibold text-orange-800">合规提示</h4>
              <p className="text-xs text-orange-700 mt-1 leading-relaxed">
                本平台所有医学内容仅供教学参考，不构成医疗诊断或治疗建议。用户数据仅存储于浏览器本地，
                不上传任何第三方服务器。医学知识来源于人卫版教材、国家卫健委指南、《中国药典》等权威来源。
                如遇身体不适，请及时前往正规医疗机构就诊。
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
