import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/Tabs'
import { Progress } from '@/components/ui/Progress'
import { ScrollArea } from '@/components/ui/ScrollArea'
import { useUserStore } from '@/store/useUserStore'
import type { NursingCategory } from '@/types'
import { nursingOperations } from '@/data/nursing/operations'

const CATEGORY_LABELS: Record<NursingCategory, string> = {
  'injection': '注射操作',
  'sterile': '无菌技术',
  'vital-signs': '生命体征',
  'catheter': '导管护理',
  'emergency': '急救操作',
  'wound-care': '伤口护理',
  'medication-admin': '给药操作',
  'specimen': '标本采集',
}

const DIFFICULTY_STARS: Record<number, string> = { 1: '★', 2: '★★', 3: '★★★', 4: '★★★★', 5: '★★★★★' }

export default function NursingGuide() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<string>('all')
  const { learningProgress, quizScores } = useUserStore()

  const filtered = nursingOperations.filter(op => {
    const matchCategory = category === 'all' || op.category === category
    const matchSearch = !search || op.title.includes(search) || op.description.includes(search)
    return matchCategory && matchSearch
  })

  const getProgress = (opId: string) => {
    const p = learningProgress.find(l => l.operationId === opId)
    return p ? Math.round((p.stepsCompleted / p.totalSteps) * 100) : 0
  }

  const getLatestScore = (opId: string) => {
    const scores = quizScores.filter(s => s.operationId === opId)
    return scores.length > 0 ? scores[scores.length - 1].score : null
  }

  if (nursingOperations.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center py-20">
          <div className="text-6xl mb-4">📚</div>
          <h1 className="text-2xl font-bold text-neutral-900 mb-2">护理操作指导</h1>
          <p className="text-neutral-500 mb-4">知识库数据正在加载中...</p>
          <p className="text-xs text-neutral-400">请在 src/data/nursing/operations.json 中添加护理操作数据</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-neutral-900">护理操作指导</h1>
        <p className="text-sm text-neutral-500 mt-1">
          涵盖{nursingOperations.length}项临床基础护理操作，匹配人卫版《基础护理学》考核标准
        </p>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <Input
          placeholder="搜索护理操作..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="max-w-md"
        />
        <Tabs value={category} onValueChange={setCategory}>
          <TabsList className="flex-wrap h-auto">
            <TabsTrigger value="all">全部</TabsTrigger>
            {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
              <TabsTrigger key={key} value={key}>{label}</TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Operation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(op => {
          const progress = getProgress(op.id)
          const score = getLatestScore(op.id)
          return (
            <Card
              key={op.id}
              className="cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all"
              onClick={() => navigate(`/nursing/${op.id}`)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-base">{op.title}</CardTitle>
                    <CardDescription className="text-xs mt-1">{op.description}</CardDescription>
                  </div>
                </div>
                <div className="flex gap-2 mt-2">
                  <Badge variant="outline" className="text-[10px]">
                    {CATEGORY_LABELS[op.category]}
                  </Badge>
                  <Badge variant="secondary" className="text-[10px]">
                    难度 {DIFFICULTY_STARS[op.difficulty]}
                  </Badge>
                  <Badge variant="secondary" className="text-[10px]">
                    ⏱ {op.estimatedTime}分钟
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                {progress > 0 && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-neutral-500">
                      <span>学习进度</span>
                      <span>{progress}%</span>
                    </div>
                    <Progress value={progress} />
                  </div>
                )}
                {score !== null && (
                  <div className="mt-2 text-xs">
                    <span className={score >= 80 ? 'text-green-600' : score >= 60 ? 'text-orange-600' : 'text-red-600'}>
                      最近考核: {score}分
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
