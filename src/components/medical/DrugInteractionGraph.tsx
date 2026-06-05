import { useEffect, useRef, useState, useCallback } from 'react'
import type { DrugEntry } from '@/types'

interface InteractionResult {
  drugPair: [string, string]
  riskLevel: 'safe' | 'caution' | 'contraindicated'
  description: string
  mechanism: string
  recommendation: string
  evidenceLevel: string
}

interface GraphNode {
  id: string
  name: string
  x: number
  y: number
}

interface GraphEdge {
  source: string
  target: string
  riskLevel: string
  description: string
}

interface DrugInteractionGraphProps {
  drugs: DrugEntry[]
  interactions: InteractionResult[]
  onNodeClick?: (drugId: string) => void
  width?: number
  height?: number
}

const RISK_EDGE_COLORS: Record<string, string> = {
  contraindicated: '#FF4D4F',
  caution: '#FF7D00',
  safe: '#00B42A',
}

function simpleForceLayout(nodes: GraphNode[], edges: GraphEdge[], width: number, height: number, iterations = 50) {
  const centerX = width / 2
  const centerY = height / 2
  const radius = Math.min(width, height) * 0.35

  // Initialize in a circle
  nodes.forEach((node, i) => {
    const angle = (2 * Math.PI * i) / nodes.length - Math.PI / 2
    node.x = centerX + radius * Math.cos(angle)
    node.y = centerY + radius * Math.sin(angle)
  })

  // Simple force simulation
  for (let iter = 0; iter < iterations; iter++) {
    const forces: Map<string, { dx: number; dy: number }> = new Map()
    nodes.forEach(n => forces.set(n.id, { dx: 0, dy: 0 }))

    // Repulsion between all nodes
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[j].x - nodes[i].x
        const dy = nodes[j].y - nodes[i].y
        const dist = Math.sqrt(dx * dx + dy * dy) || 1
        const force = 500 / (dist * dist)
        const fx = (dx / dist) * force
        const fy = (dy / dist) * force
        forces.get(nodes[i].id)!.dx -= fx
        forces.get(nodes[i].id)!.dy -= fy
        forces.get(nodes[j].id)!.dx += fx
        forces.get(nodes[j].id)!.dy += fy
      }
    }

    // Attraction along edges
    edges.forEach(edge => {
      const source = nodes.find(n => n.id === edge.source)
      const target = nodes.find(n => n.id === edge.target)
      if (!source || !target) return
      const dx = target.x - source.x
      const dy = target.y - source.y
      const dist = Math.sqrt(dx * dx + dy * dy) || 1
      const force = dist * 0.01
      const fx = (dx / dist) * force
      const fy = (dy / dist) * force
      forces.get(source.id)!.dx += fx
      forces.get(source.id)!.dy += fy
      forces.get(target.id)!.dx -= fx
      forces.get(target.id)!.dy -= fy
    })

    // Center gravity
    nodes.forEach(node => {
      const f = forces.get(node.id)!
      f.dx += (centerX - node.x) * 0.01
      f.dy += (centerY - node.y) * 0.01
    })

    // Apply forces with damping
    nodes.forEach(node => {
      const f = forces.get(node.id)!
      node.x += f.dx * 0.5
      node.y += f.dy * 0.5
    })
  }
}

export default function DrugInteractionGraph({
  drugs,
  interactions,
  onNodeClick,
  width = 600,
  height = 450,
}: DrugInteractionGraphProps) {
  const [selectedNode, setSelectedNode] = useState<string | null>(null)
  const [hoveredEdge, setHoveredEdge] = useState<GraphEdge | null>(null)

  if (drugs.length < 2) {
    return (
      <div className="flex items-center justify-center bg-neutral-50 rounded-xl border border-neutral-200 p-8" style={{ width, height }}>
        <div className="text-center">
          <div className="text-3xl mb-3">🔗</div>
          <p className="text-sm text-neutral-500">请选择2种以上药品以生成相互作用图谱</p>
        </div>
      </div>
    )
  }

  const nodes: GraphNode[] = drugs.map(d => ({
    id: d.id,
    name: d.genericName,
    x: 0,
    y: 0,
  }))

  const edges: GraphEdge[] = interactions.map(inter => ({
    source: inter.drugPair[0],
    target: inter.drugPair[1],
    riskLevel: inter.riskLevel,
    description: inter.description,
  }))

  simpleForceLayout(nodes, edges, width, height)

  const getRiskLabel = (level: string) => {
    const labels: Record<string, string> = { contraindicated: '🔴 禁忌', caution: '🟠 谨慎', safe: '🟢 安全' }
    return labels[level] || level
  }

  return (
    <div className="relative rounded-xl border border-neutral-200 bg-white overflow-hidden w-full" style={{ height: `${height}px` }}>
      <svg width={width} height={height} className="cursor-grab active:cursor-grabbing">
        {/* Edges */}
        {edges.map((edge, i) => {
          const source = nodes.find(n => n.id === edge.source)
          const target = nodes.find(n => n.id === edge.target)
          if (!source || !target) return null
          const midX = (source.x + target.x) / 2
          const midY = (source.y + target.y) / 2
          const isHovered = hoveredEdge === edge
          return (
            <g key={`edge-${i}`}>
              <line
                x1={source.x} y1={source.y} x2={target.x} y2={target.y}
                stroke={RISK_EDGE_COLORS[edge.riskLevel] || '#999'}
                strokeWidth={isHovered ? 4 : 2}
                strokeOpacity={isHovered ? 1 : 0.7}
                className="transition-all cursor-pointer"
                onMouseEnter={() => setHoveredEdge(edge)}
                onMouseLeave={() => setHoveredEdge(null)}
              />
              <text
                x={midX} y={midY - 6}
                textAnchor="middle"
                fontSize={11}
                fill={RISK_EDGE_COLORS[edge.riskLevel]}
                fontWeight="bold"
                className="pointer-events-none select-none"
              >
                {getRiskLabel(edge.riskLevel)}
              </text>
            </g>
          )
        })}

        {/* Nodes */}
        {nodes.map(node => (
          <g
            key={node.id}
            transform={`translate(${node.x}, ${node.y})`}
            className="cursor-pointer"
            onClick={() => { setSelectedNode(selectedNode === node.id ? null : node.id); onNodeClick?.(node.id) }}
          >
            <circle
              r={selectedNode === node.id ? 32 : 26}
              fill={selectedNode === node.id ? '#165DFF' : '#ffffff'}
              stroke="#165DFF"
              strokeWidth={2.5}
              className="transition-all"
            />
            <text
              textAnchor="middle"
              dy={4}
              fontSize={12}
              fontWeight="bold"
              fill={selectedNode === node.id ? '#ffffff' : '#165DFF'}
              className="pointer-events-none select-none transition-colors"
            >
              {node.name.length > 5 ? node.name.substring(0, 5) + '…' : node.name}
            </text>
          </g>
        ))}
      </svg>

      {/* Legend */}
      <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur rounded-lg px-3 py-2 shadow-sm border border-neutral-200">
        <div className="flex gap-3 text-xs">
          <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-medical-danger inline-block" /> 禁忌</span>
          <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-medical-caution inline-block" /> 谨慎</span>
          <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-medical-safe inline-block" /> 安全</span>
        </div>
      </div>

      {/* Hover tooltip */}
      {hoveredEdge && (
        <div className="absolute top-3 left-3 right-3 bg-white shadow-lg rounded-lg px-4 py-3 border border-neutral-200 text-xs z-10">
          <p className="font-semibold text-neutral-800">{getRiskLabel(hoveredEdge.riskLevel)}合用</p>
          <p className="text-neutral-600 mt-1">{hoveredEdge.description}</p>
        </div>
      )}
    </div>
  )
}
