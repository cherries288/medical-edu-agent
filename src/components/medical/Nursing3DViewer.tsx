import { useRef, useState, Suspense } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Html, Sphere } from '@react-three/drei'
import * as THREE from 'three'
import type { AnnotationPoint } from '@/types'

interface Nursing3DViewerProps {
  bodyRegion: 'arm' | 'hand' | 'chest' | 'abdomen' | 'whole'
  annotationPoints: AnnotationPoint[]
  activeStep: number
}

function BodyModel({ bodyRegion }: { bodyRegion: string }) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
    }
  })

  return (
    <group ref={groupRef}>
      {/* Simplified torso */}
      <mesh position={[0, 0.2, 0]}>
        <capsuleGeometry args={[0.35, 0.8, 8, 16]} />
        <meshStandardMaterial color="#4a90d9" transparent opacity={0.6} wireframe={false} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 1.05, 0]}>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshStandardMaterial color="#ffcc99" transparent opacity={0.7} />
      </mesh>
      {/* Left arm */}
      <mesh position={[-0.5, 0.3, 0]} rotation={[0, 0, -0.2]}>
        <capsuleGeometry args={[0.08, 0.7, 8, 16]} />
        <meshStandardMaterial color="#4a90d9" transparent opacity={0.6} />
      </mesh>
      {/* Right arm */}
      <mesh position={[0.5, 0.3, 0]} rotation={[0, 0, 0.2]}>
        <capsuleGeometry args={[0.08, 0.7, 8, 16]} />
        <meshStandardMaterial color="#4a90d9" transparent opacity={0.6} />
      </mesh>
      {/* Left leg */}
      <mesh position={[-0.2, -0.65, 0]}>
        <capsuleGeometry args={[0.1, 0.6, 8, 16]} />
        <meshStandardMaterial color="#3a70b0" transparent opacity={0.6} />
      </mesh>
      {/* Right leg */}
      <mesh position={[0.2, -0.65, 0]}>
        <capsuleGeometry args={[0.1, 0.6, 8, 16]} />
        <meshStandardMaterial color="#3a70b0" transparent opacity={0.6} />
      </mesh>
    </group>
  )
}

function AnnotationMarkers({ points, activeStep }: { points: AnnotationPoint[]; activeStep: number }) {
  return (
    <>
      {points.filter(p => p.relatedStepId === `iv-step-${activeStep}` || points.length <= 3).map((point, i) => (
        <group key={point.id} position={new THREE.Vector3(...point.position)}>
          <Sphere args={[0.04, 16, 16]}>
            <meshStandardMaterial color="#ff4d4f" emissive="#ff4d4f" emissiveIntensity={0.8} />
          </Sphere>
          <Html distanceFactor={8} style={{ pointerEvents: 'none' }}>
            <div className="bg-white shadow-lg rounded-lg px-3 py-2 text-xs whitespace-nowrap border border-red-200">
              <div className="font-bold text-red-600">{point.label}</div>
              <div className="text-neutral-600">{point.description}</div>
            </div>
          </Html>
        </group>
      ))}
    </>
  )
}

function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <directionalLight position={[-3, 2, -2]} intensity={0.3} />
    </>
  )
}

export default function Nursing3DViewer({ bodyRegion, annotationPoints, activeStep }: Nursing3DViewerProps) {
  const [loading, setLoading] = useState(false)

  return (
    <div className="relative w-full h-[400px] rounded-xl overflow-hidden border border-neutral-200 bg-gradient-to-b from-blue-50 to-white">
      {/* Overlay label */}
      <div className="absolute top-3 left-3 z-10 bg-white/90 backdrop-blur rounded-lg px-3 py-1.5 shadow-sm border border-neutral-200">
        <span className="text-xs font-medium text-neutral-600">
          🏥 3D操作引导 · {bodyRegion === 'arm' ? '上肢穿刺区域' : '人体模型'}
        </span>
      </div>

      {/* Instruction tip */}
      <div className="absolute bottom-3 left-3 right-3 z-10 bg-primary/90 backdrop-blur rounded-lg px-4 py-2 text-white text-xs">
        💡 拖拽旋转模型 | 滚轮缩放 | 右键平移 | 红色标注点为操作部位
      </div>

      {loading && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/50">
          <div className="text-sm text-neutral-500">加载3D模型中...</div>
        </div>
      )}

      <Canvas
        camera={{ position: [0, 0.3, 1.8], fov: 50 }}
        onCreated={() => setLoading(false)}
      >
        <Suspense fallback={null}>
          <SceneLighting />
          <BodyModel bodyRegion={bodyRegion} />
          <AnnotationMarkers points={annotationPoints} activeStep={activeStep} />
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={0.8}
            maxDistance={3}
            target={[0, 0.2, 0]}
          />
          <gridHelper args={[2, 20, '#e5e7eb', '#f3f4f6']} position={[0, -1.2, 0]} />
        </Suspense>
      </Canvas>
    </div>
  )
}
