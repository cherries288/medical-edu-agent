import type { DrugInteraction } from '@/types'

export const interactions: DrugInteraction[] = [
  // --- NSAIDs & Antipyretics ---
  { id: 'inter-ibu-aspirin', drugPair: ['drug-ibuprofen', 'drug-aspirin'], riskLevel: 'contraindicated',
    description: '布洛芬拮抗阿司匹林抗血小板作用，降低心血管保护效果，同时显著增加胃肠道出血风险',
    mechanism: '布洛芬与阿司匹林竞争COX-1结合位点', recommendation: '避免合用。可选择对乙酰氨基酚替代布洛芬', evidenceLevel: 'A', sources: [{ title: '《中国药典》2020版' }, { title: 'FDA药物数据库' }] },
  { id: 'inter-paracet-aspirin', drugPair: ['drug-acetaminophen', 'drug-aspirin'], riskLevel: 'safe',
    description: '对乙酰氨基酚与阿司匹林无显著相互作用，可安全合用', mechanism: '作用机制不同，对血小板无影响', recommendation: '可安全合用', evidenceLevel: 'A', sources: [{ title: '《中国药典》2020版' }] },
  { id: 'inter-ibu-paracet', drugPair: ['drug-ibuprofen', 'drug-acetaminophen'], riskLevel: 'safe',
    description: '布洛芬与对乙酰氨基酚可交替使用退热，间隔至少4小时', mechanism: '分别作用于外周和中枢不同靶点', recommendation: '可交替使用（间隔≥4h），不建议长期联用', evidenceLevel: 'A', sources: [{ title: '《国家基本药物临床应用指南》' }] },
  { id: 'inter-ibu-naproxen', drugPair: ['drug-ibuprofen', 'drug-naproxen'], riskLevel: 'contraindicated',
    description: '两种NSAIDs联合使用不增强镇痛效果，但显著增加胃肠道和肾脏毒性', mechanism: '双重COX抑制叠加毒性', recommendation: '绝对避免合用。选择单一NSAID足量治疗', evidenceLevel: 'A', sources: [{ title: 'FDA药物数据库' }] },
  { id: 'inter-naproxen-aspirin', drugPair: ['drug-naproxen', 'drug-aspirin'], riskLevel: 'contraindicated',
    description: '萘普生拮抗阿司匹林抗血小板作用，增加消化道出血风险', mechanism: '竞争COX-1结合位点', recommendation: '避免合用', evidenceLevel: 'A', sources: [{ title: 'FDA药物数据库' }] },
  { id: 'inter-aspirin-omeprazole', drugPair: ['drug-aspirin', 'drug-omeprazole'], riskLevel: 'safe',
    description: '奥美拉唑降低阿司匹林胃肠道损伤风险，小剂量阿司匹林长期应用推荐联用PPI', mechanism: 'PPI抑制胃酸分泌保护胃黏膜', recommendation: '推荐联用，尤其高龄和有溃疡史患者', evidenceLevel: 'A', sources: [{ title: 'ACG临床指南' }] },

  // --- Antibiotics ---
  { id: 'inter-amox-aspirin', drugPair: ['drug-amoxicillin', 'drug-aspirin'], riskLevel: 'caution',
    description: '阿司匹林竞争性抑制阿莫西林肾小管分泌，使血药浓度升高', mechanism: '竞争肾小管OAT转运体', recommendation: '谨慎合用，肾功能不全者需调整剂量', evidenceLevel: 'B', sources: [{ title: '《临床药物治疗学》' }] },
  { id: 'inter-azithro-omeprazole', drugPair: ['drug-azithromycin', 'drug-omeprazole'], riskLevel: 'caution',
    description: '奥美拉唑升高胃pH可能影响阿奇霉素吸收', mechanism: '胃pH升高影响药物溶解和吸收', recommendation: '间隔至少2小时服用', evidenceLevel: 'C', sources: [{ title: '《临床药物治疗学》' }] },
  { id: 'inter-amox-cephalexin', drugPair: ['drug-amoxicillin', 'drug-cephalexin'], riskLevel: 'safe',
    description: '两药均为β-内酰胺类，作用机制相似但抗菌谱有互补，可联合使用', mechanism: '不同代抗生素协同抗菌', recommendation: '可在特定感染中联合使用（如幽门螺杆菌根除）', evidenceLevel: 'B', sources: [{ title: '《抗菌药物临床应用指南》' }] },
  { id: 'inter-levoflox-nsaid', drugPair: ['drug-levofloxacin', 'drug-ibuprofen'], riskLevel: 'contraindicated',
    description: '喹诺酮类与NSAIDs合用显著增加中枢神经系统毒性风险（癫痫发作）', mechanism: 'NSAIDs增强喹诺酮对GABA受体的抑制', recommendation: '避免合用。如需抗炎可选择对乙酰氨基酚', evidenceLevel: 'A', sources: [{ title: 'FDA药物数据库' }] },

  // --- Antihistamines ---
  { id: 'inter-cetirizine-aspirin', drugPair: ['drug-cetirizine', 'drug-aspirin'], riskLevel: 'safe',
    description: '无已知显著相互作用', mechanism: '代谢途径不同', recommendation: '可安全合用', evidenceLevel: 'B', sources: [{ title: 'FDA药物数据库' }] },
  { id: 'inter-chlorphen-sedative', drugPair: ['drug-chlorphenamine', 'drug-diphenhydramine'], riskLevel: 'contraindicated',
    description: '两代H1拮抗剂联用显著增强镇静作用，导致严重嗜睡和认知障碍', mechanism: '双重中枢H1受体阻断', recommendation: '绝对避免联用。选择单一抗组胺药', evidenceLevel: 'A', sources: [{ title: 'FDA药物数据库' }] },
  { id: 'inter-cetirizine-loratadine', drugPair: ['drug-cetirizine', 'drug-loratadine'], riskLevel: 'contraindicated',
    description: '两种第二代抗组胺药联用不增加疗效，仅增加副作用', mechanism: '同类药物重复使用', recommendation: '避免联用，选择单一药物', evidenceLevel: 'A', sources: [{ title: 'FDA药物数据库' }] },

  // --- Gastrointestinal ---
  { id: 'inter-ibu-omeprazole', drugPair: ['drug-ibuprofen', 'drug-omeprazole'], riskLevel: 'safe',
    description: '奥美拉唑降低NSAIDs胃肠道不良反应，推荐联用', mechanism: 'PPI保护胃黏膜', recommendation: '推荐联用，尤其长期NSAID治疗', evidenceLevel: 'A', sources: [{ title: '《国家基本药物临床应用指南》' }] },
  { id: 'inter-omeprazole-ranitidine', drugPair: ['drug-omeprazole', 'drug-ranitidine'], riskLevel: 'contraindicated',
    description: 'PPI与H2RA联用无额外获益，且H2RA可能降低PPI疗效', mechanism: 'H2RA减少胃酸分泌削弱PPI活化所需酸性环境', recommendation: '选择单一抑酸药物', evidenceLevel: 'A', sources: [{ title: 'ACG临床指南' }] },
  { id: 'inter-loperamide-domperidone', drugPair: ['drug-loperamide', 'drug-domperidone'], riskLevel: 'caution',
    description: '两者联用可能加重便秘和腹部不适', mechanism: '止泻和促动力作用拮抗', recommendation: '仅在医生指导下使用', evidenceLevel: 'C', sources: [{ title: '《临床药物治疗学》' }] },

  // --- Cardiovascular ---
  { id: 'inter-captopril-aspirin', drugPair: ['drug-captopril', 'drug-aspirin'], riskLevel: 'caution',
    description: '阿司匹林可能减弱ACEI的降压效果，但小剂量（100mg）影响较小', mechanism: '阿司匹林抑制前列腺素介导的血管扩张', recommendation: '小剂量阿司匹林可谨慎合用，高剂量需监测血压', evidenceLevel: 'B', sources: [{ title: '《中国高血压防治指南》' }] },
  { id: 'inter-amlodipine-metoprolol', drugPair: ['drug-amlodipine', 'drug-metoprolol'], riskLevel: 'safe',
    description: 'CCB与β-blocker联合降压为指南推荐组合，协同降压', mechanism: '不同机制协同降压，β-blocker可抵消CCB引起的反射性心率增快', recommendation: '推荐联用，注意监测心率和血压', evidenceLevel: 'A', sources: [{ title: '《中国高血压防治指南》' }] },
  { id: 'inter-nifedipine-metoprolol', drugPair: ['drug-nifedipine', 'drug-metoprolol'], riskLevel: 'safe',
    description: 'CCB与β-blocker联合降压，指南推荐组合', mechanism: '协同降压机制', recommendation: '推荐联用', evidenceLevel: 'A', sources: [{ title: '《中国高血压防治指南》' }] },

  // --- Antidiabetics ---
  { id: 'inter-metformin-aspirin', drugPair: ['drug-metformin', 'drug-aspirin'], riskLevel: 'caution',
    description: '大剂量阿司匹林增强二甲双胍降糖作用，增加低血糖和乳酸酸中毒风险', mechanism: '竞争肾小管分泌增加二甲双胍血药浓度', recommendation: '小剂量阿司匹林(75-100mg/day)影响较小，可谨慎合用', evidenceLevel: 'B', sources: [{ title: '《临床药物治疗学》' }] },

  // --- Corticosteroids ---
  { id: 'inter-pred-nsaid', drugPair: ['drug-prednisone', 'drug-ibuprofen'], riskLevel: 'contraindicated',
    description: '糖皮质激素与NSAIDs合用显著增加消化道溃疡和出血风险', mechanism: '双重抑制前列腺素合成和胃黏膜保护', recommendation: '绝对避免联用。如需抗炎可单一使用', evidenceLevel: 'A', sources: [{ title: 'FDA药物数据库' }] },
  { id: 'inter-dexa-nsaid', drugPair: ['drug-dexamethasone', 'drug-ibuprofen'], riskLevel: 'contraindicated',
    description: '地塞米松与NSAIDs合用增加消化道出血风险', mechanism: '双重损伤胃黏膜防御机制', recommendation: '避免合用', evidenceLevel: 'A', sources: [{ title: 'FDA药物数据库' }] },

  // --- Respiratory ---
  { id: 'inter-salbutamol-metoprolol', drugPair: ['drug-salbutamol', 'drug-metoprolol'], riskLevel: 'contraindicated',
    description: 'β-blocker可拮抗β2激动剂的支气管扩张作用，可能诱发哮喘发作', mechanism: '药理学拮抗：β1选择性阻滞剂在高剂量时也可阻断β2受体', recommendation: '哮喘患者避免使用β-blocker。如需降压选择CCB或ARB', evidenceLevel: 'A', sources: [{ title: 'GINA哮喘指南' }] },
  { id: 'inter-montelukast-salbutamol', drugPair: ['drug-montelukast', 'drug-salbutamol'], riskLevel: 'safe',
    description: '白三烯受体拮抗剂与β2激动剂协同作用，推荐联用于哮喘管理', mechanism: '不同通路协同抗炎和扩张支气管', recommendation: '推荐联用。孟鲁司特预防、沙丁胺醇急救', evidenceLevel: 'A', sources: [{ title: 'GINA哮喘指南' }] },
]
