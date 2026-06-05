import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center px-4">
        <div className="text-6xl mb-4">🏥</div>
        <h1 className="text-4xl font-bold text-neutral-900 mb-2">404</h1>
        <p className="text-neutral-500 mb-8">页面未找到，请检查链接是否正确</p>
        <div className="flex gap-3 justify-center">
          <Button variant="outline" onClick={() => window.history.back()}>返回上一页</Button>
          <Link to="/"><Button>返回首页</Button></Link>
        </div>
      </div>
    </div>
  )
}
