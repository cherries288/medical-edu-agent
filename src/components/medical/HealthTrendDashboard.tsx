import { useState, useMemo } from 'react'
import { useUserStore } from '@/store/useUserStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Alert, AlertDescription } from '@/components/ui/Alert'
import type { HealthRecord } from '@/types'

interface HealthTrendDashboardProps {
  onExport?: () => void
}

const METRICS_CONFIG: Record<string, { name: string; unit: string; icon: string; normalRange: [number, number]; color: string }> = {
  temperature: { name: '体温', unit: '°C', icon: '🌡️', normalRange: [36.0, 37.3], color: '#FF7D00' },
  bloodPressure: { name: '收缩压', unit: 'mmHg', icon: '❤️', normalRange: [90, 140], color: '#FF4D4F' },
  weight: { name: '体重', unit: 'kg', icon: '⚖️', normalRange: [50, 80], color: '#165DFF' },
}

export default function HealthTrendDashboard({ onExport }: HealthTrendDashboardProps) {
  const { healthRecords } = useUserStore()
  const [selectedMetric, setSelectedMetric] = useState<string>('temperature')

  const sortedRecords = useMemo(() =>
    [...healthRecords].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
    [healthRecords]
  )

  const metricData = useMemo(() => {
    return sortedRecords
      .filter(r => r.metrics[selectedMetric] !== undefined)
      .map(r => ({
        date: new Date(r.date).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }),
        value: r.metrics[selectedMetric],
        notes: r.notes,
      }))
  }, [sortedRecords, selectedMetric])

  const config = METRICS_CONFIG[selectedMetric]

  // Simple SVG line chart
  const chartWidth = 560
  const chartHeight = 200
  const padding = { top: 20, right: 20, bottom: 40, left: 50 }
  const plotWidth = chartWidth - padding.left - padding.right
  const plotHeight = chartHeight - padding.top - padding.bottom

  const values = metricData.map(d => d.value)
  const minVal = Math.min(...values, config?.normalRange[0] || 0) - 1
  const maxVal = Math.max(...values, config?.normalRange[1] || 100) + 1

  const points = metricData.map((d, i) => {
    const x = padding.left + (i / Math.max(metricData.length - 1, 1)) * plotWidth
    const y = padding.top + plotHeight - ((d.value - minVal) / (maxVal - minVal)) * plotHeight
    return `${x},${y}`
  })

  // Normal range band
  const normalY1 = padding.top + plotHeight - ((config?.normalRange[1] - minVal) / (maxVal - minVal)) * plotHeight
  const normalY2 = padding.top + plotHeight - ((config?.normalRange[0] - minVal) / (maxVal - minVal)) * plotHeight

  const handleExport = () => {
    window.print()
    onExport?.()
  }

  return (
    <div className="space-y-6">
      {/* Metric selector */}
      <div className="flex gap-2">
        {Object.entries(METRICS_CONFIG).map(([key, cfg]) => (
          <Button
            key={key}
            variant={selectedMetric === key ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedMetric(key)}
          >
            {cfg.icon} {cfg.name}
          </Button>
        ))}
        <div className="flex-1" />
        <Button variant="outline" size="sm" onClick={handleExport} className="no-print">
          📄 导出报告
        </Button>
      </div>

      {/* Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            {config?.icon} {config?.name}趋势 ({config?.unit})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {metricData.length < 2 ? (
            <div className="text-center py-12 text-neutral-400">
              <div className="text-3xl mb-2">📊</div>
              <p className="text-sm">数据不足，至少需要2条记录才能生成趋势图</p>
              <p className="text-xs mt-1">请在个人中心 → 健康档案中添加记录</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <svg width={chartWidth} height={chartHeight} className="mx-auto">
                {/* Normal range band */}
                <rect
                  x={padding.left}
                  y={Math.min(normalY1, normalY2)}
                  width={plotWidth}
                  height={Math.abs(normalY2 - normalY1)}
                  fill={`${config?.color}15`}
                  rx={2}
                />
                <text x={padding.left + 4} y={Math.min(normalY1, normalY2) + 12} fontSize={10} fill={config?.color} opacity={0.6}>
                  正常范围
                </text>

                {/* Grid lines */}
                {[minVal, (minVal + maxVal) / 2, maxVal].map((val, i) => {
                  const y = padding.top + plotHeight - ((val - minVal) / (maxVal - minVal)) * plotHeight
                  return (
                    <g key={i}>
                      <line x1={padding.left} y1={y} x2={chartWidth - padding.right} y2={y} stroke="#e5e7eb" strokeDasharray="4,4" />
                      <text x={padding.left - 8} y={y + 4} textAnchor="end" fontSize={10} fill="#9ca3af">{val.toFixed(1)}</text>
                    </g>
                  )
                })}

                {/* Data line */}
                <polyline
                  points={points.join(' ')}
                  fill="none"
                  stroke={config?.color}
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Data points */}
                {metricData.map((d, i) => {
                  const x = padding.left + (i / Math.max(metricData.length - 1, 1)) * plotWidth
                  const y = padding.top + plotHeight - ((d.value - minVal) / (maxVal - minVal)) * plotHeight
                  const isAbnormal = d.value < config.normalRange[0] || d.value > config.normalRange[1]
                  return (
                    <g key={i}>
                      <circle cx={x} cy={y} r={4} fill={isAbnormal ? '#FF4D4F' : config?.color} />
                      <text x={x} y={chartHeight - 10} textAnchor="middle" fontSize={10} fill="#9ca3af">
                        {d.date}
                      </text>
                    </g>
                  )
                })}
              </svg>
            </div>
          )}

          {/* Stats */}
          {metricData.length > 0 && (
            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="text-center p-3 bg-neutral-50 rounded-lg">
                <div className="text-xs text-neutral-500">平均值</div>
                <div className="text-lg font-bold text-neutral-800">
                  {(values.reduce((a, b) => a + b, 0) / values.length).toFixed(1)} {config?.unit}
                </div>
              </div>
              <div className="text-center p-3 bg-neutral-50 rounded-lg">
                <div className="text-xs text-neutral-500">最高值</div>
                <div className="text-lg font-bold text-neutral-800">
                  {Math.max(...values).toFixed(1)} {config?.unit}
                </div>
              </div>
              <div className="text-center p-3 bg-neutral-50 rounded-lg">
                <div className="text-xs text-neutral-500">异常次数</div>
                <div className="text-lg font-bold text-red-600">
                  {values.filter(v => v < config.normalRange[0] || v > config.normalRange[1]).length}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Privacy note */}
      <Alert variant="info">
        <AlertDescription className="text-xs">
          🔒 您的健康数据采用浏览器本地加密存储，不上传任何服务器。您可以在个人中心一键清除所有数据。
        </AlertDescription>
      </Alert>
    </div>
  )
}
