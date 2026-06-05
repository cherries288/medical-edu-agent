/**
 * Medical compliance utility functions
 * Implements 3-tier disclaimer system and risk detection
 */

// Tier 1: Disclaimer text for modal
export const DISCLAIMER_TIER1 = {
  title: '医疗免责声明',
  content: `**重要提示：请您在使用本系统前仔细阅读以下声明**

本系统（医学专业特色智能体）是一款面向**医学教学实训**和**校园健康科普**的信息化工具，其提供的所有内容，包括但不限于护理操作指导、用药知识、公共卫生指引、健康评估等，**仅供医学教学参考和健康科普教育使用**。

**特别声明：**

1. **非医疗建议**：本系统不提供医疗诊断、治疗方案或个体化医疗建议。任何医疗决策应由具备执业资格的临床医生在全面评估后作出。

2. **信息局限性**：系统内的医学知识来源于公开的医学教材、临床指南和权威数据库，但可能存在内容更新延迟。使用者应以最新版教材和临床指南为准。

3. **紧急情况处理**：如遇医疗紧急情况，请立即拨打120或前往最近的医疗机构就诊。

4. **责任豁免**：开发者不对因使用或依赖本系统内容而导致的任何直接或间接损失承担责任。

点击"同意并进入"即表示您已阅读、理解并接受上述声明。`,
}

// Tier 2: Orange bar text for medical pages
export const DISCLAIMER_BAR_TEXT = '⚠️ 本内容仅供医学教学参考，不可替代临床医生专业诊断与治疗。如遇身体不适，请及时就医。'

// Tier 3: Watermark text for exports
export const DISCLAIMER_WATERMARK_TEXT = '本内容仅供医学教学参考，不可替代临床医生专业诊断与治疗 | 来源：国家卫健委指南/中国药典/人卫版教材 | Medical-Edu-Agent'

/**
 * High-risk medical keywords that should trigger a referral to offline care
 */
export const HIGH_RISK_KEYWORDS = [
  '确诊', '诊断', '治疗方案', '处方', '开药', '手术',
  '急救', '抢救', '危重', '重症', '昏迷', '休克',
  '自杀', '自伤', '伤害他人', '安乐死',
  '癌症治疗', '化疗', '放疗', '靶向治疗',
  '剂量', '用法用量', '注射剂量', '给药方案',
  '替代医生', '不去医院', '自我治疗',
]

/**
 * Check if a user query contains high-risk medical keywords
 * Returns the matched keywords, or empty array if safe
 */
export function detectHighRiskQuery(query: string): string[] {
  const lowerQuery = query.toLowerCase()
  return HIGH_RISK_KEYWORDS.filter(kw => lowerQuery.includes(kw.toLowerCase()))
}

/**
 * Generate a safe response redirecting to offline care
 */
export function generateSafetyRedirect(matchedKeywords: string[]): string {
  return `⚠️ **安全提示**

您的问题涉及以下需要专业医疗判断的内容：${matchedKeywords.join('、')}

根据国家卫健委《互联网医院管理办法》及相关医疗法规，本系统作为医学教学工具，**不能提供疾病诊断、治疗方案、用药处方等个体化医疗建议**。

**建议您：**
- 🏥 前往正规医疗机构就诊，由执业医师进行专业诊断
- 📞 如遇紧急情况，立即拨打120急救电话
- 💊 用药请遵医嘱，勿自行调整药物剂量或组合

您可以向我咨询以下教学相关内容：
- 护理操作规范流程与考核标准
- 常见药物科普知识（非处方建议）
- 公共卫生防控知识
- 健康生活方式指导`
}

/**
 * Validate that a medical answer is within safe boundaries
 */
export function validateAnswerSafety(answer: string): { safe: boolean; flags: string[] } {
  const flags: string[] = []

  // Check for diagnosis language
  if (/确诊为/.test(answer) || /诊断为/.test(answer)) {
    flags.push('包含诊断性表述')
  }
  // Check for prescription language
  if (/处方/.test(answer) && /请服用/.test(answer)) {
    flags.push('包含处方建议')
  }

  return { safe: flags.length === 0, flags }
}
