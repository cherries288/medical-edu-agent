import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Alert, AlertDescription } from '@/components/ui/Alert'
import { Separator } from '@/components/ui/Separator'
import { Switch } from '@/components/ui/Switch'
import { useMedicationStore } from '@/store/useMedicationStore'
import { drugs } from '@/data/medication/drugs'
import { interactions } from '@/data/medication/interactions'
import type { DrugEntry } from '@/types'
import DrugInteractionGraph from '@/components/medical/DrugInteractionGraph'

const RISK_COLORS: Record<string, string> = {
  safe: 'bg-green-50 border-green-200 text-green-700',
  caution: 'bg-orange-50 border-orange-200 text-orange-700',
  contraindicated: 'bg-red-50 border-red-200 text-red-700',
}

const RISK_LABELS: Record<string, string> = {
  safe: '🟢 安全',
  caution: '🟠 谨慎合用',
  contraindicated: '🔴 禁忌合用',
}

export default function MedicationHelper() {
  const navigate = useNavigate()
  const {
    selectedDrugs, searchQuery, setSearchQuery,
    patientFilters, setPatientFilter, interactionResults, computeInteractions,
    addDrug, removeDrug, clearSelection,
  } = useMedicationStore()

  const [activeSection, setActiveSection] = useState<'search' | 'checker'>('search')

  const filteredDrugs = useMemo(() => {
    if (!searchQuery) return drugs.filter(d => d.isCampusCommon).slice(0, 12)
    return drugs.filter(d =>
      d.genericName.includes(searchQuery) ||
      d.brandNames.some(b => b.includes(searchQuery)) ||
      d.indications.some(i => i.includes(searchQuery))
    )
  }, [searchQuery])

  const handleAddDrug = (drug: DrugEntry) => {
    addDrug(drug)
    if (selectedDrugs.length >= 1) {
      setTimeout(() => computeInteractions(interactions), 0)
    }
  }

  const handleRemoveDrug = (id: string) => {
    removeDrug(id)
    setTimeout(() => computeInteractions(interactions), 0)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-neutral-900">合理用药助手</h1>
        <p className="text-sm text-neutral-500 mt-1">药品查询、药物相互作用检查、特殊人群用药过滤</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Drug Search */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">药品查询</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3 mb-4">
                <Input
                  placeholder="搜索药品通用名、商品名或适应症..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="flex-1"
                />
              </div>

              {filteredDrugs.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[500px] overflow-auto">
                  {filteredDrugs.map(drug => {
                    const isSelected = selectedDrugs.some(d => d.id === drug.id)
                    return (
                      <div
                        key={drug.id}
                        className={`p-3 rounded-lg border cursor-pointer transition-colors ${isSelected ? 'bg-primary-50 border-primary-300' : 'bg-white border-neutral-200 hover:border-primary-200'
                          }`}
                        onClick={() => isSelected ? null : handleAddDrug(drug)}
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <span className="font-medium text-sm">{drug.genericName}</span>
                            <span className="text-xs text-neutral-400 ml-2">{drug.englishName}</span>
                          </div>
                          {isSelected && <Badge variant="info">已选择</Badge>}
                        </div>
                        <p className="text-xs text-neutral-500 mt-1">{drug.indications.slice(0, 2).join('、')}</p>
                        <div className="flex gap-1 mt-1">
                          {drug.isCampusCommon && <Badge variant="safe" className="text-[10px]">校园常备</Badge>}
                          {drug.isEssentialDrug && <Badge variant="secondary" className="text-[10px]">国家基药</Badge>}
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="text-center py-12 text-neutral-400">
                  <div className="text-4xl mb-3">💊</div>
                  <p>请输入药品名称或适应症进行搜索</p>
                  <p className="text-xs mt-1">知识库数据正在加载中...</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right: Interaction Checker */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">药物相互作用检查</CardTitle>
              <p className="text-xs text-neutral-500">选择2-5种药品检查相互作用</p>
            </CardHeader>
            <CardContent>
              {/* Selected drugs */}
              {selectedDrugs.length === 0 ? (
                <p className="text-sm text-neutral-400 text-center py-4">尚未选择药品</p>
              ) : (
                <div className="space-y-2 mb-4">
                  {selectedDrugs.map(drug => (
                    <div key={drug.id} className="flex items-center justify-between p-2 bg-neutral-50 rounded-lg">
                      <span className="text-sm font-medium">{drug.genericName}</span>
                      <Button variant="ghost" size="icon-sm" onClick={() => handleRemoveDrug(drug.id)}>✕</Button>
                    </div>
                  ))}
                </div>
              )}

              {selectedDrugs.length > 0 && (
                <Button variant="outline" size="sm" className="w-full mb-3" onClick={clearSelection}>
                  清除全部
                </Button>
              )}

              <Separator className="my-3" />

              {/* Patient filters */}
              <h4 className="text-sm font-medium mb-2">特殊人群过滤</h4>
              <div className="space-y-2">
                {[
                  { key: 'pregnancy' as const, label: '孕妇' },
                  { key: 'lactation' as const, label: '哺乳期' },
                  { key: 'hepaticImpairment' as const, label: '肝功能异常' },
                  { key: 'renalImpairment' as const, label: '肾功能异常' },
                  { key: 'isPediatric' as const, label: '儿童' },
                  { key: 'isGeriatric' as const, label: '老年人' },
                ].map(({ key, label }) => (
                  <div key={key} className="flex items-center justify-between">
                    <span className="text-sm text-neutral-600">{label}</span>
                    <Switch
                      checked={patientFilters[key]}
                      onChange={e => {
                        setPatientFilter({ [key]: e.target.checked })
                        setTimeout(() => computeInteractions(interactions), 0)
                      }}
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Interaction Results */}
          {interactionResults.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">检查结果</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {interactionResults.map((result, idx) => {
                  const drug1 = selectedDrugs.find(d => d.id === result.drugPair[0])
                  const drug2 = selectedDrugs.find(d => d.id === result.drugPair[1])
                  return (
                    <div key={idx} className={`p-4 rounded-lg border ${RISK_COLORS[result.riskLevel]}`}>
                      <p className="font-medium text-sm">
                        {drug1?.genericName} ↔ {drug2?.genericName}
                      </p>
                      <Badge className="mt-1" variant={
                        result.riskLevel === 'safe' ? 'safe' :
                          result.riskLevel === 'caution' ? 'warning' : 'destructive'
                      }>
                        {RISK_LABELS[result.riskLevel]}
                      </Badge>
                      <p className="text-xs mt-2">{result.description}</p>
                      <p className="text-xs mt-1 font-medium">建议：{result.recommendation}</p>
                    </div>
                  )
                })}
              </CardContent>
            </Card>
          )}

          {/* Drug Interaction Graph */}
          {selectedDrugs.length >= 2 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">🔗 药物相互作用图谱</CardTitle>
                <p className="text-xs text-neutral-500">力导向图展示药物关联 · 拖拽可旋转查看</p>
              </CardHeader>
              <CardContent>
                <Alert variant="info" className="mb-3">
                  <AlertDescription className="text-xs">
                    💡 点击节点查看药品详情 | 悬停连线查看相互作用 | 红=禁忌 橙=谨慎 绿=安全
                  </AlertDescription>
                </Alert>
                <DrugInteractionGraph
                  drugs={selectedDrugs}
                  interactions={interactionResults}
                  onNodeClick={(drugId) => navigate(`/medication/${drugId}`)}
                  height={380}
                />
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
