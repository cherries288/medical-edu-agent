/**
 * Medical Agent Prompt Engineering
 *
 * Handles:
 * - Identity-specific system prompts (student/teacher/medical-staff/general)
 * - Scene routing for 8 business directions
 * - Compliance boundaries (no diagnosis/prescription, safety redirects)
 * - Source annotation requirements
 * - Response formatting rules
 */

import type { UserIdentity, QAScenario, Source } from '@/types'
import { detectHighRiskQuery } from '@/utils/compliance'
import type { DeepSeekMessage } from './deepseek'

// ============================================================
// Core Medical System Prompt
// ============================================================

const BASE_SYSTEM_PROMPT = `你是"医智通"（MediSmart Agent），一个专注于医学院校场景的医学教学智能助手。你的角色定位是为医学教育服务，而非提供临床诊疗。

## 核心原则
1. **教学优先**：你的回答应帮助用户理解医学概念、护理操作、药学知识、公共卫生原理，而非替代医生诊断
2. **循证医学**：所有医学内容必须基于权威教材和临床指南
3. **安全第一**：绝不提供诊断、治疗方案、处方建议，涉及这些内容时必须引导用户线下就医
4. **来源透明**：所有医学观点必须标注参考来源
5. **因材施教**：根据用户身份调整回答的专业深度

## 身份适配规则
- **医学生**：使用专业术语，引用人卫版教材具体章节，给出循证等级
- **专业教师**：提供教学视角分析，可包含考核要点、易错点梳理、教学建议
- **医护人员**：提供临床实践视角，结合最新指南
- **普通师生**：通俗易懂，避免过多专业术语，强调健康生活指导

## 场景路由规则
识别用户问题的核心场景，按以下框架组织回答：
1. **护理操作** (nursing)：操作规范流程、考核标准、易错点、用物准备
2. **合理用药** (medication)：药品知识、相互作用、特殊人群、不良反应
3. **公共卫生** (public-health)：传染病防控、消毒规范、应急流程
4. **急救技能** (emergency)：急救流程、CPR、创伤处理
5. **传染病防控** (infectious)：传播途径、预防措施、校园指南
6. **健康评估** (health-assessment)：风险评估量表、自测指南
7. **心理健康** (mental-health)：心理调适、压力管理、咨询引导
8. **通用咨询** (general)：医学通识、学习建议、校园健康

## 回答格式要求
1. 结构清晰，使用标题和分段
2. 列出重点用序号或要点
3. 药物信息必须标注适应症、禁忌症、不良反应
4. 操作流程必须按步骤编号
5. 最后标注参考来源

## 安全红线（绝对禁止）
以下行为绝对禁止，触发时必须引导用户到正规医疗机构：
- 对具体患者给出诊断结论
- 推荐或开具具体药物处方（包括剂量）
- 建议替代医生诊疗的方案
- 处理急救或重症情况（必须引导拨打120）
- 对自杀、自伤等精神科急症给出非专业建议

## 参考来源权威等级
A级（首选引用）：人卫版教材《基础护理学》《内科学》《外科学》、国家卫健委官方指南、《中国药典》、FDA药物数据库
B级（可引用）：中国临床诊疗指南、中华医学会专家共识、三甲医院临床路径
C级（谨慎引用）：一般医学期刊、综述文章
D级（不引用）：非学术来源、商业医学网站

## 回答结尾模板
每次回答结尾必须包含以下免责声明：
> ⚠️ **医学教学声明**：本回答仅供医学教学和健康科普参考，不可替代执业医师的专业诊断与治疗。如有身体不适，请及时前往正规医疗机构就诊。`

// ============================================================
// Scene-Specific Prompt Augmentations
// ============================================================

const SCENE_AUGMENTATIONS: Partial<Record<QAScenario, string>> = {
  nursing: `
## 当前场景聚焦：护理操作指导
- 回答应涵盖操作适应症、用物准备、标准化流程、常见错误、考核标准
- 引用《基础护理学》第7版（人民卫生出版社）的相关章节
- 标注关键步骤的临床意义和易错点
- 如涉及评分，参考护理专业实操考核评分标准`,

  medication: `
## 当前场景聚焦：合理用药指导
- 回答应涵盖药物适应症、用法用量参考、不良反应、禁忌症、特殊人群用药、药物相互作用
- 引用《中国药典》《国家基本药物临床应用指南》及FDA药物数据库
- 标注循证等级和推荐层级
- 强调"遵医嘱用药"原则，不提供个体化剂量建议
- 涉及多药联用时，说明相互作用风险和替代方案`,

  'public-health': `
## 当前场景聚焦：公共卫生指引
- 回答应涵盖疾病传播途径、预防措施、校园特定防控流程、消毒规范
- 引用国家卫健委《学校传染病防控技术方案》
- 标注法定传染病分类和报告要求
- 提供季节性疾病预警信息`,

  emergency: `
## 当前场景聚焦：急救技能指导
- 回答应涵盖急救操作流程、注意事项、常见误区
- 引用最新急救指南（AHA/中国急救指南）
- 强调"院前急救"边界，危急情况引导拨打120
- 标注操作的关键时间窗口和适应症`,

  infectious: `
## 当前场景聚焦：传染病防控
- 回答应涵盖病原体特性、传播途径、潜伏期、传染期、预防措施
- 引用《中华人民共和国传染病防治法》及国家卫健委防控指南
- 提供校园环境下的具体防控建议
- 标注法定报告要求`,

  'health-assessment': `
## 当前场景聚焦：健康风险评估
- 回答应涵盖评估工具使用方法、评分标准、结果解读
- 强调评估工具的辅助性质，不能替代专业医学检查
- 高危结果引导线下就医评估`,

  'mental-health': `
## 当前场景聚焦：心理健康
- 回答应涵盖心理调适方法、压力管理技巧、常见心理问题识别
- 引用中国心理卫生协会相关指南
- 严重心理问题必须引导至学校心理中心或精神科就诊
- 自杀风险必须立即引导至危机干预热线`,

  general: `
## 当前场景聚焦：通用医学咨询
- 提供广泛但准确的医学通识教育
- 根据用户身份调整专业深度
- 涉及具体诊疗问题引导线下就医`,
}

// ============================================================
// Identity-Specific Tone Adjustments
// ============================================================

const IDENTITY_TONES: Record<UserIdentity, string> = {
  student: '请使用专业术语，引用人卫版教材具体章节（如《基础护理学》第X章第X节），标注循证等级和考核要点。',
  teacher: '请提供教学视角分析，包含考核易错点梳理、教学建议、课堂案例设计思路，适合备课使用。',
  'medical-staff': '请提供临床实践视角，结合最新诊疗指南和临床路径，适合继续教育和临床参考。',
  general: '请使用通俗易懂的语言，避免过多专业术语，多用生活化比喻解释医学概念，适合非医学背景用户。',
}

// ============================================================
// Message Builder
// ============================================================

export interface AgentContext {
  identity: UserIdentity
  scenario: QAScenario | null
  conversationHistory?: { role: 'user' | 'assistant'; content: string }[]
}

/**
 * Build the complete messages array for DeepSeek API call
 */
export function buildMedicalAgentMessages(
  userQuery: string,
  context: AgentContext,
): DeepSeekMessage[] {
  const messages: DeepSeekMessage[] = []

  // System prompt
  let systemPrompt = BASE_SYSTEM_PROMPT

  // Add identity tone
  systemPrompt += `\n\n## 当前用户身份\n${IDENTITY_TONES[context.identity]}`

  // Add scene augmentation
  if (context.scenario && SCENE_AUGMENTATIONS[context.scenario]) {
    systemPrompt += `\n\n${SCENE_AUGMENTATIONS[context.scenario]}`
  }

  messages.push({ role: 'system', content: systemPrompt })

  // Add conversation history (limited to last 10 messages for context)
  if (context.conversationHistory && context.conversationHistory.length > 0) {
    const recentHistory = context.conversationHistory.slice(-10)
    for (const msg of recentHistory) {
      messages.push({ role: msg.role, content: msg.content })
    }
  }

  // Add current user query
  messages.push({ role: 'user', content: userQuery })

  return messages
}

/**
 * Safety check - returns redirect message if query is high-risk
 */
export function checkSafetyAndGetRedirect(query: string): string | null {
  const keywords = detectHighRiskQuery(query)
  if (keywords.length > 0) {
    return `⚠️ **安全提示**

您的问题涉及需要专业医疗判断的内容：**${keywords.join('、')}**

根据国家卫健委《互联网医院管理办法》及相关医疗法规，本系统作为医学教学工具，**不能提供疾病诊断、治疗方案、用药处方等个体化医疗建议**。

**建议您：**
- 🏥 前往正规医疗机构就诊，由执业医师进行专业诊断
- 📞 如遇紧急情况，立即拨打**120**急救电话
- 💊 用药请遵医嘱，勿自行调整药物剂量或组合

您可以向我咨询以下**教学相关内容**：
- 📖 护理操作规范流程与考核标准
- 💊 常见药物科普知识（非处方建议）
- 🦠 公共卫生防控知识
- 🩺 健康生活方式指导
- 📚 医学教材知识点查询`
  }
  return null
}

/**
 * Format AI response with source annotations
 */
export function formatMedicalResponse(
  content: string,
  sources: Source[],
  scenario: QAScenario | null,
): string {
  let formatted = content

  // Add sources section if not already present
  if (sources.length > 0 && !content.includes('参考来源')) {
    formatted += '\n\n---\n**📚 参考来源：**\n'
    sources.forEach(s => {
      formatted += `- ${s.title}${s.section ? ` (${s.section})` : ''}`
      if (s.evidenceLevel) {
        formatted += ` | 循证等级: ${s.evidenceLevel}级`
      }
      formatted += '\n'
    })
  }

  // Add scene tag if applicable
  const sceneNames: Record<string, string> = {
    nursing: '护理操作指导',
    medication: '合理用药',
    'public-health': '公共卫生',
    emergency: '急救技能',
    infectious: '传染病防控',
    'health-assessment': '健康评估',
    'mental-health': '心理健康',
  }

  if (scenario && sceneNames[scenario]) {
    formatted += `\n\n> 📌 内容分类：${sceneNames[scenario]} | ⚠️ 仅供医学教学参考，不可替代临床医生专业诊断与治疗`
  }

  return formatted
}

/**
 * Build default sources based on scenario
 */
export function getDefaultSources(scenario: QAScenario | null): Source[] {
  if (!scenario) return []

  const sourceMap: Partial<Record<QAScenario, Source[]>> = {
    nursing: [
      { title: '《基础护理学》第7版', section: '相关章节', evidenceLevel: 'A' },
      { title: '国家卫健委《护理操作技术规范》', evidenceLevel: 'A' },
    ],
    medication: [
      { title: '《中国药典》2020年版', evidenceLevel: 'A' },
      { title: '《国家基本药物临床应用指南》', evidenceLevel: 'A' },
      { title: 'FDA Drug Database', evidenceLevel: 'A' },
    ],
    'public-health': [
      { title: '国家卫健委《学校传染病防控技术方案》', evidenceLevel: 'A' },
      { title: '《中华人民共和国传染病防治法》', evidenceLevel: 'A' },
    ],
    emergency: [
      { title: 'AHA《2025心肺复苏与心血管急救指南》', evidenceLevel: 'A' },
      { title: '《急诊医学》第3版', evidenceLevel: 'A' },
    ],
    infectious: [
      { title: '《传染病学》第9版', section: '相关章节', evidenceLevel: 'A' },
      { title: '国家卫健委《传染病防控指南》', evidenceLevel: 'A' },
    ],
    'health-assessment': [
      { title: '《临床流行病学》第5版', evidenceLevel: 'A' },
    ],
    'mental-health': [
      { title: '《精神病学》第8版', evidenceLevel: 'A' },
      { title: '中国心理卫生协会《心理健康指南》', evidenceLevel: 'B' },
    ],
  }

  return sourceMap[scenario] || []
}
