import type { Source } from '@/types'

/**
 * Format a source citation for display
 */
export function formatCitation(source: Source): string {
  const parts = [source.title]
  if (source.section) parts.push(source.section)
  if (source.page) parts.push(`第${source.page}页`)
  return parts.join('，')
}

/**
 * Format source with evidence level badge
 */
export function formatCitationWithEvidence(source: Source): string {
  const citation = formatCitation(source)
  if (source.evidenceLevel) {
    return `${citation} [证据等级: ${source.evidenceLevel}]`
  }
  return citation
}

/**
 * Get evidence level label in Chinese
 */
export function getEvidenceLevelLabel(level: string): string {
  const labels: Record<string, string> = {
    'A': 'A级 - 多项随机对照试验/Meta分析',
    'B': 'B级 - 单项随机对照试验/大样本非随机研究',
    'C': 'C级 - 专家共识/小样本研究',
    'D': 'D级 - 病例报告/临床经验',
  }
  return labels[level] || level
}

/**
 * Common medical citation sources
 */
export const KNOWN_SOURCES: Record<string, Source> = {
  nursingTextbook: {
    title: '《基础护理学》第7版',
    section: '人民卫生出版社',
    evidenceLevel: 'A',
  },
  internalMedicine: {
    title: '《内科学》第9版',
    section: '人民卫生出版社',
    evidenceLevel: 'A',
  },
  chinesePharmacopoeia: {
    title: '《中国药典》2020版',
    evidenceLevel: 'A',
  },
  nhcGuideline: {
    title: '国家卫生健康委员会临床诊疗指南',
    evidenceLevel: 'A',
  },
  fda: {
    title: 'FDA Drug Safety Database',
    evidenceLevel: 'A',
    url: 'https://www.fda.gov/drugs',
  },
  schoolInfectiousGuideline: {
    title: '《学校传染病防控技术方案》',
    section: '国家卫生健康委员会',
    evidenceLevel: 'A',
  },
  basicDrugGuide: {
    title: '《国家基本药物临床应用指南》',
    section: '国家卫生健康委员会',
    evidenceLevel: 'A',
  },
}
