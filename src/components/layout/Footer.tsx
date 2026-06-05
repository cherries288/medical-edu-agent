import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="mt-auto border-t border-neutral-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white font-bold text-sm">
                ⚕
              </div>
              <span className="text-sm font-bold text-neutral-900">医学专业特色智能体</span>
            </div>
            <p className="text-xs text-neutral-500 leading-relaxed">
              面向医学院校的教学实训与校园健康服务信息化平台。
              覆盖护理操作、合理用药、公共卫生三大核心场景。
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-neutral-800 mb-3">快速导航</h4>
            <div className="space-y-2">
              {[
                { path: '/nursing', label: '护理操作指导' },
                { path: '/medication', label: '合理用药助手' },
                { path: '/public-health', label: '公共卫生指引' },
                { path: '/qa', label: '智能问答' },
              ].map(link => (
                <Link key={link.path} to={link.path} className="block text-xs text-neutral-500 hover:text-primary transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Sources */}
          <div>
            <h4 className="text-sm font-semibold text-neutral-800 mb-3">权威来源</h4>
            <div className="space-y-1.5 text-xs text-neutral-500">
              <p>📖 人卫版《基础护理学》第7版</p>
              <p>📖 人卫版《内科学》第9版</p>
              <p>📋 《中国药典》2020版</p>
              <p>🏥 国家卫健委临床诊疗指南</p>
              <p>🏫 《学校传染病防控技术方案》</p>
              <p>💊 《国家基本药物临床应用指南》</p>
            </div>
          </div>

          {/* Compliance */}
          <div>
            <h4 className="text-sm font-semibold text-neutral-800 mb-3">合规声明</h4>
            <div className="space-y-1.5 text-xs text-neutral-500">
              <p>⚠️ 内容仅供医学教学参考</p>
              <p>🔒 用户数据仅本地存储</p>
              <p>🛡️ 不上传任何第三方服务器</p>
              <p>📋 遵循国家卫健委管理规范</p>
              <p className="mt-2 text-[10px] text-neutral-400">
                © {new Date().getFullYear()} Medical-Edu-Agent. All rights reserved.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-4 border-t border-neutral-100">
          <p className="text-center text-[10px] text-neutral-400">
            本平台为医学教学辅助工具，所有内容仅供参考，不构成医疗建议。如有健康问题请及时就医。
            用户隐私数据采用浏览器本地存储，不采集、不上传任何个人信息。
          </p>
        </div>
      </div>
    </footer>
  )
}
