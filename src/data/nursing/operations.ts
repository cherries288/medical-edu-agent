import type { NursingOperation } from '@/types'

const textbookSource = { title: '《基础护理学》第7版（人民卫生出版社）', evidenceLevel: 'A' as const }
const nmpaSource = { title: '国家卫健委《护理操作技术规范》', evidenceLevel: 'A' as const }

export const nursingOperations: NursingOperation[] = [
  // ====================================================================
  // 1. 静脉输液操作
  // ====================================================================
  {
    id: 'nursing-iv-infusion',
    title: '静脉输液操作',
    category: 'injection',
    difficulty: 4,
    estimatedTime: 20,
    description: '将无菌液体药物通过静脉穿刺注入体内，是临床最常用的给药途径之一。需严格无菌操作，掌握穿刺技巧。',
    sourceTextbook: '《基础护理学》第14章',
    indications: {
      content: `静脉输液适用于：\n\n1. **补充血容量**：大出血、休克、严重脱水\n2. **纠正水电解质紊乱**：腹泻、呕吐、高热\n3. **药物治疗**：需快速起效或不宜口服的药物\n4. **营养支持**：无法经口进食的患者`,
      contraindications: ['穿刺部位感染或破损', '严重凝血功能障碍', '对输液药物过敏', '严重心功能不全需严格控制速度'],
      sources: [textbookSource, { title: '《中国药典》2020版', evidenceLevel: 'A' }],
    },
    equipmentChecklist: [
      { id: 'iv-tubing', name: '一次性输液器', quantity: 1, isCritical: true, icon: 'syringe' },
      { id: 'iv-catheter', name: '静脉留置针/头皮针', quantity: 1, specification: '22G/24G', isCritical: true, icon: 'needle' },
      { id: 'iv-fluid', name: '输液液体（按医嘱）', quantity: 1, isCritical: true, icon: 'droplet' },
      { id: 'iv-tourniquet', name: '止血带', quantity: 1, isCritical: true, icon: 'band' },
      { id: 'iv-disinfectant', name: '碘伏消毒液', quantity: 1, isCritical: true, icon: 'spray' },
      { id: 'iv-cotton', name: '无菌棉签', quantity: 5, isCritical: false, icon: 'cotton' },
      { id: 'iv-tape', name: '医用胶带', quantity: 1, isCritical: false, icon: 'tape' },
      { id: 'iv-gloves', name: '一次性手套', quantity: 1, isCritical: true, icon: 'hand' },
      { id: 'iv-sharps', name: '锐器盒', quantity: 1, isCritical: true, icon: 'box' },
      { id: 'iv-rack', name: '输液架', quantity: 1, isCritical: false, icon: 'stand' },
    ],
    procedureSteps: [
      { id: 'iv-step-1', stepNumber: 1, title: '核对医嘱与患者信息', description: '三查七对：床号、姓名、药名、浓度、剂量、用法、时间。核对输液液体与药物配伍禁忌。', voiceScript: '第一步，核对医嘱与患者信息。执行三查七对。', tips: ['至少使用两种方式确认患者身份', '检查药品有效期和外观'], errorRisks: ['患者身份核对错误', '药物配伍禁忌未发现'] },
      { id: 'iv-step-2', stepNumber: 2, title: '准备用物与液体', description: '洗手，戴口罩。检查输液器包装完整性，连接输液管路，排气至无气泡。挂输液瓶于输液架。', voiceScript: '第二步，准备用物。洗手戴口罩，检查输液器，排气。', tips: ['排气管中液体不可回流', '莫菲滴管内液面1/2-2/3'], errorRisks: ['输液管路内有气泡残留', '输液器连接不紧密'] },
      { id: 'iv-step-3', stepNumber: 3, title: '选择穿刺部位', description: '一般选前臂浅静脉（头静脉、贵要静脉、正中静脉），由远心端向近心端选择。避开关节、硬化、炎症部位。', voiceScript: '第三步，选择穿刺部位。选前臂浅静脉，由远端向近端。', tips: ['首选非惯用手', '避免下肢静脉（成人）'], errorRisks: ['穿刺部位选择不当', '忽略了静脉瓣方向'] },
      { id: 'iv-step-4', stepNumber: 4, title: '消毒与扎止血带', description: '碘伏棉签以穿刺点为中心，由内向外螺旋消毒，直径≥5cm。止血带扎在穿刺点上方6-8cm处，松紧适度。', voiceScript: '第四步，消毒。以穿刺点为中心螺旋消毒，直径5厘米以上。扎止血带。', tips: ['消毒后不可再触摸', '止血带末端向上便于解开'], errorRisks: ['消毒范围不足', '止血带过紧或位置不当'] },
      { id: 'iv-step-5', stepNumber: 5, title: '穿刺操作', description: '左手绷紧皮肤固定静脉，右手持针与皮肤呈15-30°角刺入。见回血后降低角度，沿静脉方向推进约2mm，固定针柄。', voiceScript: '第五步，穿刺。15到30度角刺入，见回血后降低角度推进。', tips: ['穿刺角度根据静脉深浅调整', '见回血后推进不宜过多'], errorRisks: ['刺穿血管后壁', '进针角度过大'] },
      { id: 'iv-step-6', stepNumber: 6, title: '固定与调速', description: '松开止血带，打开输液器调速器。用胶带妥善固定针柄和输液管。按医嘱调节滴速。观察穿刺部位有无渗漏。', voiceScript: '第六步，固定与调速。松开止血带，调节滴速，妥善固定。', tips: ['成人常规40-60滴/分钟', '老年人和心功能不全者20-40滴/分钟'], errorRisks: ['滴速过快导致心衰', '固定不牢导致脱出'] },
      { id: 'iv-step-7', stepNumber: 7, title: '记录与观察', description: '记录输液开始时间、滴速、药物名称。观察患者有无不良反应。交代注意事项（勿自行调速、输液侧肢体制动）。', voiceScript: '第七步，记录输液信息并观察患者反应。', tips: ['输液过程中定时巡视', '观察有无渗漏、红肿'], errorRisks: ['未记录输液信息', '未告知患者注意事项'] },
    ],
    commonErrors: [
      { id: 'iv-err-1', description: '未排尽输液管内空气', correction: '排气时将输液管完全充盈液体，莫菲滴管液面保持1/2-2/3高度', severity: 'critical', relatedStepIds: ['iv-step-2'] },
      { id: 'iv-err-2', description: '消毒范围不足或消毒后污染', correction: '以穿刺点为中心，由内向外螺旋消毒≥5cm，消毒后不触摸', severity: 'critical', relatedStepIds: ['iv-step-4'] },
      { id: 'iv-err-3', description: '穿刺角度不当导致失败', correction: '浅表静脉15-20°，深静脉20-30°。根据静脉深浅和粗细调整角度', severity: 'major', relatedStepIds: ['iv-step-5'] },
      { id: 'iv-err-4', description: '输液速度调节错误', correction: '严格按医嘱调节滴速，成人常规40-60滴/分，老年人/心功能不全者20-40滴/分', severity: 'critical', relatedStepIds: ['iv-step-6'] },
      { id: 'iv-err-5', description: '止血带压迫时间过长', correction: '扎止血带时间不超过1分钟，见回血后立即松开', severity: 'major', relatedStepIds: ['iv-step-4', 'iv-step-6'] },
    ],
    assessmentCriteria: [
      { id: 'iv-assess-1', aspect: '患者身份核对', maxScore: 10, description: '正确执行三查七对', failConditions: ['未核对患者身份', '未检查药品'] },
      { id: 'iv-assess-2', aspect: '无菌操作', maxScore: 20, description: '全程无菌，消毒规范', failConditions: ['消毒范围不足', '无菌区污染'] },
      { id: 'iv-assess-3', aspect: '穿刺技术', maxScore: 30, description: '一次穿刺成功，角度正确', failConditions: ['穿刺失败≥3次', '穿透血管后壁'] },
      { id: 'iv-assess-4', aspect: '固定与调速', maxScore: 15, description: '妥善固定，滴速正确', failConditions: ['固定不牢', '滴速严重错误'] },
      { id: 'iv-assess-5', aspect: '操作后处理', maxScore: 10, description: '记录完整，宣教到位', failConditions: ['未记录', '未交代注意事项'] },
    ],
    illustrations: [],
    threeDConfig: {
      bodyRegion: 'arm',
      annotationPoints: [
        { id: 'iv-annot-1', position: [0.35, 0.4, 0], label: '头静脉', description: '前臂桡侧，最常用穿刺静脉', relatedStepId: 'iv-step-3' },
        { id: 'iv-annot-2', position: [0.3, 0.35, 0.05], label: '贵要静脉', description: '前臂尺侧，肘窝上方', relatedStepId: 'iv-step-3' },
        { id: 'iv-annot-3', position: [0.32, 0.3, 0], label: '正中静脉', description: '肘窝正中，血管粗大易穿刺', relatedStepId: 'iv-step-3' },
      ],
      animationSequence: ['iv-step-3', 'iv-step-4', 'iv-step-5'],
    },
  },

  // ====================================================================
  // 2. 无菌技术操作
  // ====================================================================
  {
    id: 'nursing-sterile-technique',
    title: '无菌技术操作',
    category: 'sterile',
    difficulty: 3,
    estimatedTime: 15,
    description: '保持无菌物品及无菌区域不被污染的操作技术，是预防医院感染的基础，适用于所有侵入性操作前。',
    sourceTextbook: '《基础护理学》第6章',
    indications: {
      content: `无菌技术适用于所有需要保持无菌环境的医学操作，包括：\n\n1. **手术操作**：外科手术、清创缝合\n2. **穿刺操作**：静脉穿刺、腰椎穿刺、胸腹腔穿刺\n3. **导管相关操作**：导尿术、留置胃管\n4. **换药**：伤口换药、引流管护理\n\n**无菌原则核心**：凡经灭菌处理的物品和区域，必须保持无菌。`,
      contraindications: ['无菌物品包装破损或过期', '无菌区域已被污染'],
      sources: [textbookSource, { title: '《医院感染管理办法》', evidenceLevel: 'A' }],
    },
    equipmentChecklist: [
      { id: 'sterile-pack', name: '无菌包（含治疗巾）', quantity: 1, isCritical: true, icon: 'package' },
      { id: 'sterile-gloves', name: '无菌手套', quantity: 1, isCritical: true, icon: 'hand' },
      { id: 'sterile-forceps', name: '无菌持物钳', quantity: 1, isCritical: true, icon: 'tool' },
      { id: 'sterile-cotton', name: '无菌棉球', quantity: 10, isCritical: false, icon: 'cotton' },
      { id: 'sterile-drape', name: '无菌洞巾', quantity: 1, isCritical: true, icon: 'sheet' },
      { id: 'sterile-disinfectant', name: '消毒液', quantity: 1, isCritical: true, icon: 'spray' },
      { id: 'sterile-mask', name: '口罩', quantity: 1, isCritical: true, icon: 'mask' },
    ],
    procedureSteps: [
      { id: 'sterile-step-1', stepNumber: 1, title: '环境与个人准备', description: '操作前30分钟停止清扫，保持环境清洁。洗手（七步洗手法），戴口罩、帽子。', voiceScript: '第一步，环境准备和个人准备。洗手、戴口罩。', tips: ['洗手时间不少于15秒', '指甲应剪短，不涂指甲油'], errorRisks: ['洗手不规范', '操作间有扬尘'] },
      { id: 'sterile-step-2', stepNumber: 2, title: '检查无菌物品', description: '检查无菌包名称、灭菌日期、有效期、包装完整性、化学指示带变色是否合格。超过有效期或包装破损不可使用。', voiceScript: '第二步，检查无菌物品的有效期和包装完整性。', tips: ['灭菌后有效期通常为7-14天', '化学指示带变色为灭菌合格标志'], errorRisks: ['使用过期无菌物品', '忽略包装微小破损'] },
      { id: 'sterile-step-3', stepNumber: 3, title: '打开无菌包', description: '按无菌操作原则打开无菌包：先解开外角→左角→右角→内角，手不可触及包布内面。', voiceScript: '第三步，打开无菌包。先外角，后左右角，最后内角。', tips: ['手只接触包布外面', '打开后不能跨越无菌区'], errorRisks: ['手触及包布内面', '跨越无菌区'] },
      { id: 'sterile-step-4', stepNumber: 4, title: '夹取无菌物品', description: '使用无菌持物钳夹取无菌物品，持物钳应始终保持钳端向下。用后立即放回消毒液容器中。', voiceScript: '第四步，用无菌持物钳夹取无菌物品。钳端始终向下。', tips: ['持物钳不可触及容器口边缘', '不可用持物钳直接夹取无菌液体'], errorRisks: ['钳端向上导致消毒液回流污染', '持物钳触碰非无菌区'] },
      { id: 'sterile-step-5', stepNumber: 5, title: '建立无菌区', description: '铺无菌治疗巾于治疗盘上，形成无菌区域。无菌物品放置于无菌区内。', voiceScript: '第五步，铺无菌治疗巾建立无菌区。', tips: ['无菌区边缘2cm以内为相对无菌', '无菌巾潮湿应立即更换'], errorRisks: ['无菌区被浸湿', '物品超出无菌区边缘'] },
      { id: 'sterile-step-6', stepNumber: 6, title: '佩戴无菌手套', description: '按无菌原则戴手套：先戴对侧手，再戴近侧手。戴手套的手不可触及手套外面，未戴手套的手不可触及手套内面。', voiceScript: '第六步，戴无菌手套。先对侧后近侧，注意内外不可交叉接触。', tips: ['选择合适尺寸的手套', '戴手套后发现破损立即更换'], errorRisks: ['手套内外交叉接触', '戴手套时手指穿破手套'] },
    ],
    commonErrors: [
      { id: 'sterile-err-1', description: '未检查无菌物品有效期', correction: '每次操作前必须逐一检查无菌物品的名称、有效期、包装完整性', severity: 'critical', relatedStepIds: ['sterile-step-2'] },
      { id: 'sterile-err-2', description: '跨越无菌区', correction: '操作时身体与无菌区保持一定距离，物品传递从侧面进行', severity: 'critical', relatedStepIds: ['sterile-step-3'] },
      { id: 'sterile-err-3', description: '戴无菌手套时污染', correction: '严格按先对侧后近侧顺序，保持手套外面无菌', severity: 'critical', relatedStepIds: ['sterile-step-6'] },
      { id: 'sterile-err-4', description: '无菌持物钳使用不当', correction: '钳端始终向下，不可夹取油纱布等非棉质物品', severity: 'major', relatedStepIds: ['sterile-step-4'] },
    ],
    assessmentCriteria: [
      { id: 'sterile-assess-1', aspect: '无菌观念', maxScore: 30, description: '全程保持无菌操作原则', failConditions: ['跨越无菌区', '无菌物品被污染'] },
      { id: 'sterile-assess-2', aspect: '物品检查', maxScore: 15, description: '正确检查无菌物品有效期和包装', failConditions: ['未检查有效期'] },
      { id: 'sterile-assess-3', aspect: '操作流程', maxScore: 25, description: '步骤顺序正确，动作规范', failConditions: ['步骤顺序严重错误'] },
      { id: 'sterile-assess-4', aspect: '无菌手套佩戴', maxScore: 20, description: '戴手套方法正确，无污染', failConditions: ['手套内外面交叉接触'] },
    ],
    illustrations: [],
  },

  // ====================================================================
  // 3. 生命体征测量
  // ====================================================================
  {
    id: 'nursing-vital-signs',
    title: '生命体征测量',
    category: 'vital-signs',
    difficulty: 2,
    estimatedTime: 10,
    description: '测量体温、脉搏、呼吸、血压四项基本生命体征，是临床最基础的护理操作。需掌握正确的测量方法和正常值范围。',
    sourceTextbook: '《基础护理学》第9章',
    indications: {
      content: `适用于所有就诊患者及健康体检者：\n\n1. **入院评估**：新入院患者常规测量\n2. **术前评估**：手术前常规评估\n3. **病情观察**：住院患者每日至少一次\n4. **用药前后评估**：某些药物可影响生命体征`,
      contraindications: [],
      sources: [textbookSource],
    },
    equipmentChecklist: [
      { id: 'vs-thermometer', name: '体温计（电子/红外）', quantity: 1, isCritical: true, icon: 'thermometer' },
      { id: 'vs-sphygmo', name: '血压计（电子/汞柱）', quantity: 1, isCritical: true, icon: 'heart' },
      { id: 'vs-stethoscope', name: '听诊器', quantity: 1, isCritical: true, icon: 'ear' },
      { id: 'vs-watch', name: '秒表/手表', quantity: 1, isCritical: true, icon: 'clock' },
      { id: 'vs-alcohol', name: '酒精棉片', quantity: 2, isCritical: false, icon: 'spray' },
    ],
    procedureSteps: [
      { id: 'vs-step-1', stepNumber: 1, title: '评估患者状态', description: '确认患者安静休息至少5分钟。评估有无影响测量的因素（运动、进食、情绪激动、使用血管活性药物等）。', voiceScript: '第一步，确认患者安静休息至少五分钟。', tips: ['运动后需休息30分钟再测量', '饮用咖啡/浓茶后需等30分钟'], errorRisks: ['运动后立即测量'] },
      { id: 'vs-step-2', stepNumber: 2, title: '测量体温', description: '选择测量部位（口腔/腋下/耳温）。腋下测温：擦干腋窝，体温计置于腋窝深处夹紧，电子体温计约1分钟。正常值：36.0-37.0°C。', voiceScript: '第二步，测量体温。擦干腋窝，夹紧体温计。', tips: ['腋下测温前擦干汗液', '口腔测温前30分钟不进食饮水'], errorRisks: ['腋下有汗液影响准确性', '体温计放置位置不当'] },
      { id: 'vs-step-3', stepNumber: 3, title: '测量脉搏', description: '用食指、中指、无名指指腹按于桡动脉搏动处，计数30秒×2。正常成人：60-100次/分。同时评估脉律、脉力。', voiceScript: '第三步，测量脉搏。三指按于桡动脉，数30秒乘以2。', tips: ['勿用拇指（拇指自身有搏动）', '脉律不齐时计数60秒'], errorRisks: ['用拇指测量', '计数时间不足'] },
      { id: 'vs-step-4', stepNumber: 4, title: '测量呼吸', description: '在患者不知情的情况下（手仍放在桡动脉处），观察胸廓起伏，计数30秒×2。正常成人：16-20次/分。同时评估呼吸节律和深度。', voiceScript: '第四步，测量呼吸。不告知患者，观察胸廓起伏。', tips: ['测量时保持自然状态', '同时观察呼吸型态和深度'], errorRisks: ['告知患者后呼吸改变', '将一次呼吸计为两次'] },
      { id: 'vs-step-5', stepNumber: 5, title: '测量血压', description: '选择合适的袖带（宽度为上臂周径的40%）。袖带下缘距肘窝2-3cm，松紧以插入一指为宜。听诊器置于肱动脉搏动处。正常<120/80mmHg。', voiceScript: '第五步，测量血压。袖带下缘距肘窝2到3厘米，松紧以插入一指为宜。', tips: ['袖带与心脏同一水平', '放气速度2-3mmHg/秒'], errorRisks: ['袖带过松或过紧', '袖带位置过高或过低'] },
      { id: 'vs-step-6', stepNumber: 6, title: '记录与报告', description: '记录测量值（T/P/R/BP），标注测量时间和患者状态。异常值及时向医生报告。', voiceScript: '第六步，记录体温、脉搏、呼吸、血压测量值。', tips: ['异常值用红笔标注', '同时报告给主管医生'], errorRisks: ['记录错误', '异常值未及时报告'] },
    ],
    commonErrors: [
      { id: 'vs-err-1', description: '血压袖带位置或松紧不当', correction: '袖带下缘距肘窝2-3cm，松紧以能插入1指为宜，袖带与心脏同高', severity: 'major', relatedStepIds: ['vs-step-5'] },
      { id: 'vs-err-2', description: '测量呼吸时告知患者', correction: '在测量脉搏手势不变的情况下暗中观察呼吸，避免患者刻意控制呼吸', severity: 'minor', relatedStepIds: ['vs-step-4'] },
      { id: 'vs-err-3', description: '未选择合适的袖带', correction: '袖带宽度应为上臂周径的40%，肥胖者用大号袖带', severity: 'major', relatedStepIds: ['vs-step-5'] },
    ],
    assessmentCriteria: [
      { id: 'vs-assess-1', aspect: '测量前准备', maxScore: 15, description: '患者安静休息、物品准备齐全', failConditions: ['运动后立即测量'] },
      { id: 'vs-assess-2', aspect: '测量方法', maxScore: 40, description: '四项测量方法正确', failConditions: ['任一测量方法严重错误'] },
      { id: 'vs-assess-3', aspect: '测量值准确度', maxScore: 25, description: '测量值在复测±允许误差范围内', failConditions: ['误差超过正常允许范围'] },
      { id: 'vs-assess-4', aspect: '记录规范', maxScore: 10, description: '记录格式正确，单位标注清楚', failConditions: ['未记录', '单位错误'] },
    ],
    illustrations: [],
  },

  // ====================================================================
  // 4. 导尿术（女性）
  // ====================================================================
  {
    id: 'nursing-female-catheter',
    title: '导尿术（女性）',
    category: 'catheter',
    difficulty: 4,
    estimatedTime: 20,
    description: '将导尿管经女性尿道插入膀胱引出尿液的操作。用于尿潴留、术前准备、尿量监测等。需严格无菌操作。',
    sourceTextbook: '《基础护理学》第15章',
    indications: {
      content: `导尿术适用于：\n\n1. **尿潴留**：各种原因导致的排尿困难\n2. **术前准备**：盆腔/下腹部手术前排空膀胱\n3. **尿量监测**：危重患者每小时尿量监测\n4. **尿液检查**：无菌尿标本采集\n5. **膀胱冲洗**：膀胱出血或感染的冲洗治疗`,
      contraindications: ['尿道损伤或断裂', '急性尿道炎', '尿道狭窄（相对禁忌）'],
      sources: [textbookSource, nmpaSource],
    },
    equipmentChecklist: [
      { id: 'fc-catheter', name: '一次性导尿管（Foley导管）', quantity: 1, specification: '14-16Fr', isCritical: true, icon: 'tube' },
      { id: 'fc-drainage', name: '一次性引流袋（集尿袋）', quantity: 1, isCritical: true, icon: 'bag' },
      { id: 'fc-lubricant', name: '无菌润滑剂（利多卡因凝胶）', quantity: 1, isCritical: true, icon: 'droplet' },
      { id: 'fc-syringe', name: '注水注射器（预充10mL无菌水）', quantity: 1, isCritical: true, icon: 'syringe' },
      { id: 'fc-sterile-pack', name: '导尿无菌包', quantity: 1, isCritical: true, icon: 'package' },
      { id: 'fc-gloves-sterile', name: '无菌手套', quantity: 1, isCritical: true, icon: 'hand' },
      { id: 'fc-disinfectant', name: '碘伏棉球', quantity: 6, isCritical: true, icon: 'cotton' },
      { id: 'fc-forceps', name: '无菌镊子', quantity: 1, isCritical: false, icon: 'tool' },
      { id: 'fc-drape', name: '洞巾', quantity: 1, isCritical: true, icon: 'sheet' },
    ],
    procedureSteps: [
      { id: 'fc-step-1', stepNumber: 1, title: '核对与解释', description: '核对患者信息、医嘱。向患者解释操作目的和过程，取得配合。拉好隔帘保护隐私。', voiceScript: '第一步，核对患者信息并解释操作目的。拉好隔帘保护隐私。', tips: ['注意保护患者隐私', '解释语言通俗易懂'], errorRisks: ['未充分解释导致患者紧张'] },
      { id: 'fc-step-2', stepNumber: 2, title: '体位摆放', description: '协助患者取屈膝仰卧位，双腿外展，臀下垫一次性中单。', voiceScript: '第二步，协助患者取屈膝仰卧位，双腿外展。', tips: ['注意保暖', '体位以患者舒适且便于操作为准'], errorRisks: ['体位不当导致操作困难'] },
      { id: 'fc-step-3', stepNumber: 3, title: '消毒外阴', description: '戴手套。用碘伏棉球消毒外阴：由内向外，由上到下。顺序：尿道口→小阴唇→大阴唇→阴阜→大腿内侧。', voiceScript: '第三步，戴手套，用碘伏棉球消毒外阴。由内向外消毒。', tips: ['每个棉球只用一次', '消毒后不再重复'], errorRisks: ['消毒顺序错误', '棉球重复使用'] },
      { id: 'fc-step-4', stepNumber: 4, title: '开包与戴无菌手套', description: '打开导尿无菌包，戴无菌手套。铺洞巾暴露尿道口。检查导尿管气囊是否完好。', voiceScript: '第四步，戴无菌手套，铺洞巾。检查导尿管气囊。', tips: ['严格无菌操作', '导尿管前端涂抹润滑剂'], errorRisks: ['无菌操作污染', '未检查气囊完整性'] },
      { id: 'fc-step-5', stepNumber: 5, title: '插入导尿管', description: '左手分开小阴唇暴露尿道口，右手持导尿管前端轻轻插入尿道4-6cm。见尿液流出后再插入1-2cm。', voiceScript: '第五步，分开小阴唇暴露尿道口，插入导尿管4到6厘米。见尿后再插入1到2厘米。', tips: ['插入动作轻柔', '如遇阻力不可强行插入'], errorRisks: ['插入深度不当', '误入阴道'] },
      { id: 'fc-step-6', stepNumber: 6, title: '固定导尿管', description: '向气囊内注入10mL无菌生理盐水，轻轻回拉确认固定。连接引流袋，将引流袋固定于床旁（低于膀胱水平）。', voiceScript: '第六步，向气囊注入10毫升无菌水，连接引流袋。', tips: ['气囊注入无菌水不超过标注容量', '引流袋低于膀胱以防逆流'], errorRisks: ['气囊注入过多', '引流袋位置过高'] },
    ],
    commonErrors: [
      { id: 'fc-err-1', description: '消毒顺序错误或消毒不彻底', correction: '严格由内向外、由上向下消毒，每个棉球只用一次', severity: 'critical', relatedStepIds: ['fc-step-3'] },
      { id: 'fc-err-2', description: '误入阴道', correction: '如误入阴道，应更换导尿管重新插入。左手充分暴露尿道口', severity: 'critical', relatedStepIds: ['fc-step-5'] },
      { id: 'fc-err-3', description: '未正确固定导尿管', correction: '气囊注入无菌水10mL后轻轻回拉确认阻力，确保不会脱出', severity: 'major', relatedStepIds: ['fc-step-6'] },
    ],
    assessmentCriteria: [
      { id: 'fc-assess-1', aspect: '无菌操作', maxScore: 30, description: '全程严格无菌，无污染', failConditions: ['无菌区被污染'] },
      { id: 'fc-assess-2', aspect: '消毒规范', maxScore: 20, description: '消毒顺序、范围正确', failConditions: ['消毒顺序错误'] },
      { id: 'fc-assess-3', aspect: '插入技术', maxScore: 25, description: '一次性成功插入，深度正确', failConditions: ['误入阴道', '插入过深或过浅'] },
      { id: 'fc-assess-4', aspect: '固定与连接', maxScore: 15, description: '气囊固定正确，引流袋位置合理', failConditions: ['未固定', '引流袋高于膀胱'] },
    ],
    illustrations: [],
    threeDConfig: {
      bodyRegion: 'abdomen',
      annotationPoints: [
        { id: 'fc-annot-1', position: [0, -0.1, 0.15], label: '尿道口', description: '位于阴道口上方，距阴道口约1cm', relatedStepId: 'fc-step-5' },
      ],
      animationSequence: ['fc-step-4', 'fc-step-5'],
    },
  },

  // ====================================================================
  // 5. 心肺复苏（成人基础生命支持）
  // ====================================================================
  {
    id: 'nursing-cpr',
    title: '心肺复苏（成人BLS）',
    category: 'emergency',
    difficulty: 5,
    estimatedTime: 30,
    description: '对心跳呼吸骤停患者实施胸外按压和人工呼吸，维持重要器官的血液供应。黄金抢救时间4-6分钟。',
    sourceTextbook: '《急救护理学》第3章 · AHA 2025指南',
    indications: {
      content: `心肺复苏适用于：\n\n1. **心跳骤停**：意识丧失 + 大动脉搏动消失 + 呼吸停止或濒死喘息\n2. **目击倒地**：突发意识丧失，立即启动急救\n\n**黄金4分钟**：心跳骤停后4分钟内开始CPR，存活率可提高2-4倍。\n\n**不适用情况**：\n- 已有不可逆死亡征象（尸僵、尸斑、断头等）\n- 患者有有效DNR（不施行心肺复苏）医嘱`,
      contraindications: ['已出现不可逆死亡征象', '施救环境不安全'],
      sources: [{ title: 'AHA《心肺复苏与心血管急救指南》2025', evidenceLevel: 'A' }, { title: '《急救护理学》第3版', evidenceLevel: 'A' }],
    },
    equipmentChecklist: [
      { id: 'cpr-ppe', name: '个人防护装备（手套等）', quantity: 1, isCritical: true, icon: 'shield' },
      { id: 'cpr-aed', name: 'AED（自动体外除颤器）', quantity: 1, isCritical: true, icon: 'zap' },
      { id: 'cpr-mask', name: '口对口呼吸面罩/球囊面罩', quantity: 1, isCritical: true, icon: 'mask' },
      { id: 'cpr-board', name: '硬板/背板', quantity: 1, isCritical: false, icon: 'board' },
    ],
    procedureSteps: [
      { id: 'cpr-step-1', stepNumber: 1, title: '评估环境与意识', description: '确认现场环境安全。轻拍患者双肩，大声呼喊"你还好吗？"。判断意识状态。', voiceScript: '第一步，确认现场环境安全。轻拍双肩，大声呼喊判断意识。', tips: ['先确保施救者自身安全', '不要过度摇晃患者'], errorRisks: ['忽略环境安全评估'] },
      { id: 'cpr-step-2', stepNumber: 2, title: '呼叫急救', description: '如无反应，立即呼叫周围人拨打120，取AED。指定具体人员：\"您，请拨打120！您，请去取AED！\"', voiceScript: '第二步，立即呼叫120并取AED！指定具体人员帮忙。', tips: ['指定具体人员，避免旁观者效应', '开启手机免提与120通话'], errorRisks: ['未及时呼叫急救', '未指定具体人员'] },
      { id: 'cpr-step-3', stepNumber: 3, title: '判断呼吸与脉搏', description: '同时判断呼吸和颈动脉搏动（5-10秒内完成）。看胸廓有无起伏，触摸同侧颈动脉。无呼吸或仅有濒死喘息即为呼吸停止。', voiceScript: '第三步，5到10秒内判断呼吸和脉搏。观察胸廓起伏，触摸颈动脉。', tips: ['判断时间不超过10秒', '濒死喘息≠正常呼吸'], errorRisks: ['将濒死喘息误判为正常呼吸', '判断时间过长延误按压'] },
      { id: 'cpr-step-4', stepNumber: 4, title: '胸外按压', description: '定位：胸骨下半段（两乳头连线中点）。双手叠扣，掌根着力，手臂伸直。深度5-6cm，频率100-120次/分，充分回弹。按压:通气=30:2。', voiceScript: '第四步，开始胸外按压。定位两乳头连线中点，深度5到6厘米，频率100到120次每分钟。', tips: ['使用身体重量而非手臂力量', '每次按压后确保胸廓完全回弹', '尽量减少按压中断（不超过10秒）'], errorRisks: ['按压深度不足', '按压频率不稳定', '按压间未充分回弹'] },
      { id: 'cpr-step-5', stepNumber: 5, title: '开放气道与人工呼吸', description: '仰头抬颏法开放气道。捏住患者鼻翼，正常吸气后用口唇完全包住患者口部，吹气1秒（可见胸廓隆起）。按压30次后吹气2次。', voiceScript: '第五步，仰头抬颏开放气道。吹气2次，每次1秒钟。', tips: ['吹气时注意胸廓有无隆起', '吹气量不可过大'], errorRisks: ['气道开放不充分', '吹气过量导致胃膨胀'] },
      { id: 'cpr-step-6', stepNumber: 6, title: '使用AED', description: 'AED到达后立即使用。开机→按语音提示粘贴电极片→分析心律→如建议电击，确保无人接触患者→按下电击按钮→立即继续CPR。', voiceScript: '第六步，AED到达，立即使用。按语音提示操作。电击前确保无人接触患者。', tips: ['电极片按图示正确粘贴', '电击后立即恢复CPR不中断'], errorRisks: ['电击时有人接触患者', '电极片位置错误'] },
    ],
    commonErrors: [
      { id: 'cpr-err-1', description: '按压深度不足（<5cm）', correction: '利用身体重量垂直按压，成人深度5-6cm；使用力度反馈装置或目视确保深度', severity: 'critical', relatedStepIds: ['cpr-step-4'] },
      { id: 'cpr-err-2', description: '按压频率过快或过慢', correction: '保持在100-120次/分，可使用节拍器或默念"Stayin\' Alive"节奏', severity: 'critical', relatedStepIds: ['cpr-step-4'] },
      { id: 'cpr-err-3', description: '按压中断时间过长', correction: '按压中断不超过10秒；除颤后立即恢复按压', severity: 'critical', relatedStepIds: ['cpr-step-4', 'cpr-step-6'] },
      { id: 'cpr-err-4', description: '按压位置错误', correction: '准确定位于胸骨下半段（两乳头连线中点），不在剑突或肋骨上', severity: 'critical', relatedStepIds: ['cpr-step-4'] },
      { id: 'cpr-err-5', description: '人工呼吸无效', correction: '仰头抬颏充分开放气道，吹气时观察胸廓隆起，每次吹气持续1秒', severity: 'major', relatedStepIds: ['cpr-step-5'] },
    ],
    assessmentCriteria: [
      { id: 'cpr-assess-1', aspect: '响应时间', maxScore: 10, description: '10秒内完成判断并启动急救', failConditions: ['判断时间>10秒'] },
      { id: 'cpr-assess-2', aspect: '胸外按压', maxScore: 40, description: '深度5-6cm，频率100-120次/分，充分回弹', failConditions: ['按压深度<5cm', '频率<100或>120'] },
      { id: 'cpr-assess-3', aspect: '人工呼吸', maxScore: 20, description: '有效通气，可见胸廓隆起', failConditions: ['两次吹气均无效'] },
      { id: 'cpr-assess-4', aspect: 'AED使用', maxScore: 15, description: '正确粘贴电极片，安全电击', failConditions: ['电击时有人接触'] },
      { id: 'cpr-assess-5', aspect: '团队协作', maxScore: 15, description: '分工明确，流程连贯', failConditions: ['按压中断>10秒', '混乱无分工'] },
    ],
    illustrations: [],
    threeDConfig: {
      bodyRegion: 'chest',
      annotationPoints: [
        { id: 'cpr-annot-1', position: [0, 0.35, 0.15], label: '胸骨下半段', description: '两乳头连线中点，掌根着力点', relatedStepId: 'cpr-step-4' },
      ],
      animationSequence: ['cpr-step-4', 'cpr-step-5'],
    },
  },

  // ====================================================================
  // 6. 肌肉注射
  // ====================================================================
  {
    id: 'nursing-im-injection',
    title: '肌肉注射',
    category: 'injection',
    difficulty: 3,
    estimatedTime: 10,
    description: '将药液注入肌肉组织，利用肌肉丰富的血管吸收药物，是最常用的注射方法之一。常用部位：臀大肌、股外侧肌、三角肌。',
    sourceTextbook: '《基础护理学》第13章',
    indications: {
      content: `肌肉注射适用于：\n\n1. **药物吸收**：需较快吸收但不宜静脉注射的药物\n2. **刺激性药物**：某些刺激性较强不宜皮下注射的药物\n3. **油剂/混悬剂**：长效制剂\n4. **疫苗注射**：多数疫苗采用肌肉注射`,
      contraindications: ['注射部位感染、硬结、瘢痕', '凝血功能障碍（相对禁忌）', '注射部位肌肉萎缩'],
      sources: [textbookSource],
    },
    equipmentChecklist: [
      { id: 'im-syringe', name: '注射器（2-5mL）', quantity: 1, isCritical: true, icon: 'syringe' },
      { id: 'im-needle', name: '注射针头（7号）', quantity: 1, isCritical: true, icon: 'needle' },
      { id: 'im-drug', name: '注射药物', quantity: 1, isCritical: true, icon: 'pill' },
      { id: 'im-disinfectant', name: '碘伏棉签', quantity: 3, isCritical: true, icon: 'cotton' },
      { id: 'im-gloves', name: '一次性手套', quantity: 1, isCritical: true, icon: 'hand' },
    ],
    procedureSteps: [
      { id: 'im-step-1', stepNumber: 1, title: '核对与配药', description: '三查七对，核对药名、剂量、有效期。抽取药液，排尽空气。', voiceScript: '第一步，核对药液信息，抽取药液排尽空气。', tips: ['安瓿瓶掰开前用酒精棉签消毒颈部', '抽药时避免产生过多气泡'], errorRisks: ['抽药剂量不准', '针管内残留空气'] },
      { id: 'im-step-2', stepNumber: 2, title: '定位注射部位', description: '臀大肌注射：十字法（臀裂顶点划水平线，髂嵴最高点划垂直线，外上象限避开内角）或联线法（髂前上棘与尾骨联线外上1/3处）。', voiceScript: '第二步，定位注射部位。十字法或联线法确定臀大肌外上象限。', tips: ['十字法定位安全区域', '避开坐骨神经'], errorRisks: ['坐骨神经损伤（定位错误）'] },
      { id: 'im-step-3', stepNumber: 3, title: '消毒', description: '碘伏棉签以注射点为中心、由内向外螺旋消毒，直径≥5cm。', voiceScript: '第三步，消毒注射部位。由内向外螺旋消毒。', tips: ['待消毒液自然干燥'], errorRisks: ['消毒范围不足'] },
      { id: 'im-step-4', stepNumber: 4, title: '注射', description: '左手绷紧皮肤，右手持针垂直快速刺入2.5-3cm（针头长度的2/3）。回抽无回血后缓慢推注药液。', voiceScript: '第四步，垂直快速进针，回抽无回血后缓慢推药。', tips: ['进针快、推药慢', '推药时间不少于10秒'], errorRisks: ['未回抽确认', '入血管', '推药过快引起疼痛'] },
      { id: 'im-step-5', stepNumber: 5, title: '拔针与按压', description: '推药完毕后用无菌干棉签按压穿刺点，快速拔针，按压至不出血。', voiceScript: '第五步，干棉签按压穿刺点，快速拔针。', tips: ['拔针速度要快', '按压方向与进针方向一致'], errorRisks: ['拔针时药液外渗', '按压不充分导致血肿'] },
    ],
    commonErrors: [
      { id: 'im-err-1', description: '臀大肌注射定位错误', correction: '严格使用十字法或联线法定位，确保在外上象限且避开内角，避免损伤坐骨神经', severity: 'critical', relatedStepIds: ['im-step-2'] },
      { id: 'im-err-2', description: '未回抽或回抽见血仍推药', correction: '进针后必须回抽，见回血则拔出重新穿刺', severity: 'critical', relatedStepIds: ['im-step-4'] },
      { id: 'im-err-3', description: '推药速度过快', correction: '缓慢推注，不少于10秒，减轻患者疼痛和组织损伤', severity: 'minor', relatedStepIds: ['im-step-4'] },
    ],
    assessmentCriteria: [
      { id: 'im-assess-1', aspect: '定位准确', maxScore: 30, description: '注射部位定位正确，安全避开神经血管', failConditions: ['定位错误可能损伤坐骨神经'] },
      { id: 'im-assess-2', aspect: '注射技术', maxScore: 30, description: '进针角度、深度、速度正确，回抽规范', failConditions: ['未回抽', '入血管'] },
      { id: 'im-assess-3', aspect: '无菌操作', maxScore: 20, description: '消毒规范，无污染', failConditions: ['消毒不规范'] },
    ],
    illustrations: [],
  },

  // ====================================================================
  // 7. 鼻饲法
  // ====================================================================
  {
    id: 'nursing-nasogastric-tube',
    title: '鼻饲法',
    category: 'catheter',
    difficulty: 3,
    estimatedTime: 15,
    description: '经鼻腔将胃管插入胃内，用于注入营养液或药物。适用于无法经口进食的患者。需确认胃管位置后方可使用。',
    sourceTextbook: '《基础护理学》第12章',
    indications: {
      content: `鼻饲法适用于：\n\n1. **吞咽困难**：脑血管意外、延髓麻痹等导致吞咽障碍\n2. **意识障碍**：昏迷、麻醉状态\n3. **口腔/食管疾病**：口腔手术、食管狭窄\n4. **营养支持**：严重营养不良需胃肠营养支持`,
      contraindications: ['食管静脉曲张', '食管梗阻', '颅底骨折（经鼻插管禁忌）', '严重凝血功能障碍'],
      sources: [textbookSource],
    },
    equipmentChecklist: [
      { id: 'ng-tube', name: '胃管（硅胶/聚氨酯）', quantity: 1, specification: '14-18Fr', isCritical: true, icon: 'tube' },
      { id: 'ng-lubricant', name: '石蜡油/润滑剂', quantity: 1, isCritical: true, icon: 'droplet' },
      { id: 'ng-syringe', name: '50mL注食器', quantity: 1, isCritical: true, icon: 'syringe' },
      { id: 'ng-stethoscope', name: '听诊器', quantity: 1, isCritical: true, icon: 'ear' },
      { id: 'ng-gloves', name: '一次性手套', quantity: 1, isCritical: true, icon: 'hand' },
      { id: 'ng-tape', name: '固定胶布', quantity: 2, isCritical: true, icon: 'tape' },
      { id: 'ng-basin', name: '弯盘', quantity: 1, isCritical: false, icon: 'bowl' },
      { id: 'ng-towel', name: '治疗巾', quantity: 1, isCritical: false, icon: 'sheet' },
    ],
    procedureSteps: [
      { id: 'ng-step-1', stepNumber: 1, title: '核对与评估', description: '核对患者信息、医嘱。评估鼻腔通畅情况（鼻中隔偏曲？鼻腔炎症？）。清洁鼻腔。', voiceScript: '第一步，核对患者信息，评估鼻腔通畅情况。', tips: ['选择通畅一侧鼻腔', '告知患者配合吞咽动作'], errorRisks: ['鼻腔评估不充分导致插入困难'] },
      { id: 'ng-step-2', stepNumber: 2, title: '测量胃管长度', description: '测量插入长度：鼻尖→耳垂→剑突的距离，标记在胃管上。成人一般45-55cm。', voiceScript: '第二步，测量胃管插入长度。鼻尖到耳垂到剑突，一般45到55厘米。', tips: ['测量三个标志点准确无误', '胃管插入长度个体差异大'], errorRisks: ['长度测量不准确（过短在食管，过长在胃内盘曲）'] },
      { id: 'ng-step-3', stepNumber: 3, title: '润滑与插入', description: '石蜡油润滑胃管前端15-20cm。沿一侧鼻腔缓缓插入，到达咽部时嘱患者做吞咽动作，顺势将胃管送入食管。', voiceScript: '第三步，润滑胃管前端，沿一侧鼻腔缓缓插入。到达咽部时嘱患者吞咽。', tips: ['插入动作轻柔', '如患者出现呛咳、发绀，立即拔出休息'], errorRisks: ['误入气管（呛咳、发绀）', '插入过快引起鼻腔黏膜损伤'] },
      { id: 'ng-step-4', stepNumber: 4, title: '确认胃管位置', description: '三种方法确认：①用注射器回抽，见胃液；②注入10mL空气，听诊器在胃部闻及气过水声；③胃管末端置于水中，无气泡逸出（无呼吸时气泡）。', voiceScript: '第四步，确认胃管位置。回抽见胃液，注气闻气过水声。', tips: ['至少使用两种方法确认', 'X光是金标准（昏迷患者）'], errorRisks: ['未确认位置即灌注（可能进入气管）'] },
      { id: 'ng-step-5', stepNumber: 5, title: '固定胃管', description: '用胶布将胃管固定于鼻翼和面颊部。妥善安置末端。', voiceScript: '第五步，用胶布固定胃管于鼻翼和面颊。', tips: ['胶布固定牢固但不过紧', '防止牵拉脱出'], errorRisks: ['固定不牢导致脱出'] },
      { id: 'ng-step-6', stepNumber: 6, title: '灌注营养液', description: '灌注前先回抽确认无大量残留。每次灌注≤200mL，温度38-40°C。灌注后用20-30mL温开水冲洗管腔。', voiceScript: '第六步，回抽确认，灌注营养液每次不超过200毫升，灌注后用温水冲管。', tips: ['灌注速度均匀缓慢', '灌注过程中观察患者反应'], errorRisks: ['灌注速度过快引起反流误吸', '未冲洗管腔导致堵塞'] },
    ],
    commonErrors: [
      { id: 'ng-err-1', description: '胃管误入气管', correction: '插入后严格使用回抽见胃液+注气听诊两种方法确认位置。昏迷患者建议X光确认', severity: 'critical', relatedStepIds: ['ng-step-3', 'ng-step-4'] },
      { id: 'ng-err-2', description: '未确认位置即灌注', correction: '每次灌注前必须回抽确认胃管在位，并评估胃残留量', severity: 'critical', relatedStepIds: ['ng-step-4', 'ng-step-6'] },
      { id: 'ng-err-3', description: '灌注速度过快', correction: '匀速缓慢灌注，每次≤200mL，间隔不少于2小时', severity: 'major', relatedStepIds: ['ng-step-6'] },
    ],
    assessmentCriteria: [
      { id: 'ng-assess-1', aspect: '长度测量', maxScore: 15, description: '测量方法正确，长度准确', failConditions: ['测量方法错误'] },
      { id: 'ng-assess-2', aspect: '插管技术', maxScore: 25, description: '一次成功，无暴力操作', failConditions: ['误入气管'] },
      { id: 'ng-assess-3', aspect: '位置确认', maxScore: 25, description: '至少两种方法确认位置正确', failConditions: ['未确认位置'] },
      { id: 'ng-assess-4', aspect: '灌注规范', maxScore: 20, description: '速度、量、温度正确，冲管规范', failConditions: ['灌注后未冲管'] },
    ],
    illustrations: [],
  },

  // ====================================================================
  // 8. 伤口换药
  // ====================================================================
  {
    id: 'nursing-wound-care',
    title: '伤口换药',
    category: 'wound-care',
    difficulty: 3,
    estimatedTime: 15,
    description: '更换伤口敷料、清洁伤口、评估愈合情况。是无菌技术和外科护理的基本操作。',
    sourceTextbook: '《外科护理学》第6章',
    indications: {
      content: `伤口换药适用于：\n\n1. **术后伤口**：定期更换敷料观察愈合\n2. **外伤伤口**：擦伤、切割伤等\n3. **感染伤口**：局部感染的清洁消毒\n4. **造口护理**：造瘘口周围皮肤护理`,
      contraindications: ['无特殊禁忌'],
      sources: [{ title: '《外科护理学》第5版', evidenceLevel: 'A' }],
    },
    equipmentChecklist: [
      { id: 'wc-sterile-pack', name: '换药无菌包', quantity: 1, isCritical: true, icon: 'package' },
      { id: 'wc-gloves-sterile', name: '无菌手套', quantity: 1, isCritical: true, icon: 'hand' },
      { id: 'wc-dressing', name: '无菌敷料/纱布', quantity: 3, isCritical: true, icon: 'sheet' },
      { id: 'wc-forceps', name: '无菌镊子（2把）', quantity: 2, isCritical: true, icon: 'tool' },
      { id: 'wc-disinfectant', name: '碘伏/酒精棉球', quantity: 5, isCritical: true, icon: 'cotton' },
      { id: 'wc-tape', name: '医用胶带', quantity: 1, isCritical: false, icon: 'tape' },
      { id: 'wc-scissors', name: '无菌剪刀', quantity: 1, isCritical: false, icon: 'cut' },
    ],
    procedureSteps: [
      { id: 'wc-step-1', stepNumber: 1, title: '核对与准备', description: '核对患者信息、医嘱。环境清洁，洗手戴口罩。评估伤口情况。', voiceScript: '第一步，核对患者信息，洗手戴口罩。', tips: ['操作前先评估伤口大小和状况'], errorRisks: ['未评估伤口情况'] },
      { id: 'wc-step-2', stepNumber: 2, title: '去除旧敷料', description: '戴清洁手套，轻柔揭去外层敷料。内层敷料如与伤口粘连，用生理盐水浸湿软化后再揭除。', voiceScript: '第二步，戴手套轻柔揭除旧敷料。粘连处用盐水浸湿。', tips: ['勿用力撕拉内层敷料', '观察敷料上的渗液性质和量'], errorRisks: ['暴力撕拉导致伤口二次损伤'] },
      { id: 'wc-step-3', stepNumber: 3, title: '清洁伤口', description: '戴无菌手套。用碘伏棉球由内向外清洁伤口，再清洁周围皮肤。每个棉球只用一次。感染伤口由外向内清洁。', voiceScript: '第三步，无菌手套。清洁伤口由内向外。感染伤口由外向内。', tips: ['清洁伤口与感染伤口清洁方向相反', '一个棉球擦拭一次就丢弃'], errorRisks: ['清洁方向错误导致污染扩散'] },
      { id: 'wc-step-4', stepNumber: 4, title: '覆盖敷料', description: '根据伤口大小选择合适敷料，无菌镊子夹取敷料覆盖伤口，敷料边缘超出伤口2-3cm。胶带固定。', voiceScript: '第四步，无菌敷料覆盖伤口，胶带固定。', tips: ['敷料不宜过厚或过薄', '固定时避免张力'], errorRisks: ['敷料未完全覆盖伤口'] },
      { id: 'wc-step-5', stepNumber: 5, title: '处理污物与记录', description: '将污敷料放入医疗废物袋。记录换药时间、伤口情况（大小、颜色、渗液、气味）。', voiceScript: '第五步，处理医疗废物，记录伤口情况。', tips: ['医疗废物分类处理', '详细描述伤口变化'], errorRisks: ['医疗废物混入生活废物'] },
    ],
    commonErrors: [
      { id: 'wc-err-1', description: '清洁伤口与感染伤口未区分清洁方向', correction: '清洁伤口由内向外，感染伤口由外向内，防止感染扩散', severity: 'critical', relatedStepIds: ['wc-step-3'] },
      { id: 'wc-err-2', description: '暴力揭除粘连的内层敷料', correction: '用无菌生理盐水充分浸湿敷料，待软化后轻柔揭除', severity: 'major', relatedStepIds: ['wc-step-2'] },
    ],
    assessmentCriteria: [
      { id: 'wc-assess-1', aspect: '无菌操作', maxScore: 30, description: '全程无菌，物品传递正确', failConditions: ['无菌区污染'] },
      { id: 'wc-assess-2', aspect: '清洁技术', maxScore: 25, description: '清洁方向正确，用物使用规范', failConditions: ['清洁方向错误'] },
      { id: 'wc-assess-3', aspect: '敷料覆盖', maxScore: 20, description: '敷料选择合适，覆盖完全', failConditions: ['伤口未完全覆盖'] },
    ],
    illustrations: [],
  },

  // ====================================================================
  // 9. 皮内注射
  // ====================================================================
  {
    id: 'nursing-id-injection',
    title: '皮内注射',
    category: 'injection',
    difficulty: 3,
    estimatedTime: 8,
    description: '将少量药液注入表皮与真皮之间的注射方法，主要用于药物过敏试验和局部麻醉。',
    sourceTextbook: '《基础护理学》第13章',
    indications: {
      content: `皮内注射适用于：\n\n1. **药物过敏试验**：青霉素、链霉素、TAT等皮试\n2. **结核菌素试验**：PPD试验\n3. **局部麻醉**：局部浸润麻醉的前驱步骤`,
      contraindications: ['注射部位皮肤病变', '已知对该药物严重过敏（不做皮试）'],
      sources: [textbookSource],
    },
    equipmentChecklist: [
      { id: 'id-syringe', name: '1mL注射器（结核菌素注射器）', quantity: 1, isCritical: true, icon: 'syringe' },
      { id: 'id-needle', name: '皮试针头（4.5号）', quantity: 1, isCritical: true, icon: 'needle' },
      { id: 'id-drug', name: '皮试药物', quantity: 1, isCritical: true, icon: 'pill' },
      { id: 'id-disinfectant', name: '75%酒精棉签', quantity: 2, isCritical: true, icon: 'cotton' },
      { id: 'id-epi', name: '肾上腺素（备用）', quantity: 1, isCritical: true, icon: 'zap' },
    ],
    procedureSteps: [
      { id: 'id-step-1', stepNumber: 1, title: '核对与询问', description: '三查七对。详细询问过敏史（药物、食物、其他）。有该药物过敏史者不做皮试。', voiceScript: '第一步，核对药物，详细询问过敏史。', tips: ['认真记录过敏史', '有严重过敏史禁用'], errorRisks: ['未详细询问过敏史'] },
      { id: 'id-step-2', stepNumber: 2, title: '选择注射部位', description: '前臂掌侧中下段（皮肤薄、色浅、易观察）。避开血管、瘢痕、皮肤病变处。', voiceScript: '第二步，选前臂掌侧中下段为注射部位。', tips: ['双侧对照，便于判断结果'], errorRisks: ['部位选择不当（皮肤厚难观察）'] },
      { id: 'id-step-3', stepNumber: 3, title: '消毒', description: '75%酒精（不用碘伏→影响结果判断）棉签从中心向外螺旋消毒。待干。', voiceScript: '第三步，75%酒精消毒，不用碘伏。', tips: ['只用酒精不用碘伏', '充分待干'], errorRisks: ['使用碘伏影响皮试结果判断'] },
      { id: 'id-step-4', stepNumber: 4, title: '注射', description: '左手绷紧皮肤，右手持针与皮肤呈5°角刺入皮内（针尖斜面向上）。推注0.1mL药液，形成皮丘（直径0.5cm）。', voiceScript: '第四步，与皮肤呈5度角刺入皮内，推注0.1毫升形成皮丘。', tips: ['针尖斜面完全进入皮内即可', '推注后有皮丘形成说明成功'], errorRisks: ['进针角度过深进入皮下', '未形成皮丘'] },
      { id: 'id-step-5', stepNumber: 5, title: '观察与记录', description: '注射后20分钟观察局部反应（红晕、硬结大小）。记录皮试结果（阴性/阳性）。如出现胸闷、呼吸困难等全身反应，立即抢救。', voiceScript: '第五步，注射后观察20分钟，记录皮试结果。', tips: ['持续时间严格20分钟', '备好肾上腺素'], errorRisks: ['观察时间不足', '迟发性过敏反应'] },
    ],
    commonErrors: [
      { id: 'id-err-1', description: '未详细询问过敏史', correction: '每次皮试前必须逐项询问药物/食物/其他过敏史，有过敏史者禁用该药', severity: 'critical', relatedStepIds: ['id-step-1'] },
      { id: 'id-err-2', description: '进针角度过大进入皮下', correction: '保持5°角，针尖斜面向上的正确手法', severity: 'critical', relatedStepIds: ['id-step-4'] },
      { id: 'id-err-3', description: '皮试观察时间不足', correction: '严格计时20分钟，不得提前判断', severity: 'major', relatedStepIds: ['id-step-5'] },
    ],
    assessmentCriteria: [
      { id: 'id-assess-1', aspect: '过敏史询问', maxScore: 20, description: '详细询问过敏史', failConditions: ['未询问过敏史'] },
      { id: 'id-assess-2', aspect: '注射技术', maxScore: 30, description: '角度正确，皮丘形成', failConditions: ['进针过深无皮丘'] },
      { id: 'id-assess-3', aspect: '结果判断', maxScore: 25, description: '计时准确，判断标准正确', failConditions: ['观察时间不足'] },
    ],
    illustrations: [],
  },

  // ====================================================================
  // 10. 吸氧术
  // ====================================================================
  {
    id: 'nursing-oxygen-therapy',
    title: '氧气吸入疗法',
    category: 'medication-admin',
    difficulty: 2,
    estimatedTime: 8,
    description: '通过给氧装置为患者提供高于空气氧浓度的气体，用于纠正或预防低氧血症。',
    sourceTextbook: '《基础护理学》第16章',
    indications: {
      content: `氧气吸入适用于：\n\n1. **低氧血症**：PaO₂<60mmHg或SpO₂<90%\n2. **呼吸系统疾病**：COPD、肺炎、肺水肿、哮喘发作\n3. **心血管疾病**：心衰、心梗、休克\n4. **术后**：全麻术后常规氧疗`,
      contraindications: ['无绝对禁忌。注意事项：COPD患者需低流量吸氧（1-2L/min）', '高浓度氧疗需监测血氧'],
      sources: [textbookSource],
    },
    equipmentChecklist: [
      { id: 'o2-flowmeter', name: '氧流量表', quantity: 1, isCritical: true, icon: 'gauge' },
      { id: 'o2-humidifier', name: '湿化瓶（含1/2-2/3无菌蒸馏水）', quantity: 1, isCritical: true, icon: 'droplet' },
      { id: 'o2-cannula', name: '一次性鼻导管/面罩', quantity: 1, isCritical: true, icon: 'tube' },
      { id: 'o2-water', name: '无菌蒸馏水', quantity: 1, isCritical: true, icon: 'cup' },
      { id: 'o2-spo2', name: '脉搏血氧仪', quantity: 1, isCritical: false, icon: 'monitor' },
    ],
    procedureSteps: [
      { id: 'o2-step-1', stepNumber: 1, title: '核对与评估', description: '核对医嘱（氧流量、给氧方式）。评估患者呼吸、SpO₂、鼻腔通畅情况。', voiceScript: '第一步，核对医嘱，评估患者呼吸和血氧。', tips: ['了解医嘱要求的氧流量和目标SpO₂'], errorRisks: ['未评估患者呼吸状况'] },
      { id: 'o2-step-2', stepNumber: 2, title: '安装给氧装置', description: '氧流量表连接氧源。湿化瓶注入无菌蒸馏水至1/2-2/3处。连接鼻导管。', voiceScript: '第二步，安装氧流量表和湿化瓶，连接鼻导管。', tips: ['湿化瓶水量适中', '连接紧密防漏气'], errorRisks: ['未加湿化水导致呼吸道干燥'] },
      { id: 'o2-step-3', stepNumber: 3, title: '调节氧流量', description: '打开氧源，调节流量至医嘱要求：鼻导管1-6L/min（FiO₂约24-44%），面罩5-10L/min（FiO₂约40-60%）。', voiceScript: '第三步，打开氧源，调节至医嘱要求氧流量。', tips: ['先调好流量再给患者佩戴', 'COPD患者1-2L/min'], errorRisks: ['高流量不当用于COPD患者'] },
      { id: 'o2-step-4', stepNumber: 4, title: '佩戴鼻导管', description: '鼻导管末端置于鼻孔内，导管绕过耳后，调节滑扣至下颌处固定。松紧适度。', voiceScript: '第四步，给患者佩戴鼻导管，调节固定。', tips: ['避免鼻导管过紧压迫皮肤', '每4小时检查鼻导管位置'], errorRisks: ['固定过紧导致皮肤压伤'] },
      { id: 'o2-step-5', stepNumber: 5, title: '观察与记录', description: '观察患者呼吸、SpO₂变化。记录开始时间、氧流量。告知注意事项（防火、防油、防震，勿自行调整流量）。', voiceScript: '第五步，观察患者反应，记录给氧信息。交代安全注意事项。', tips: ['防火防油防震（氧气助燃）', '定时监测SpO₂'], errorRisks: ['未告知防火防油', '未监测SpO₂'] },
    ],
    commonErrors: [
      { id: 'o2-err-1', description: 'COPD患者高流量吸氧', correction: 'COPD患者常规1-2L/min低流量，高流量可能抑制呼吸中枢', severity: 'critical', relatedStepIds: ['o2-step-3'] },
      { id: 'o2-err-2', description: '湿化瓶未加水或水量不当', correction: '无菌蒸馏水至1/2-2/3处，长期吸氧无水可致呼吸道黏膜干燥', severity: 'major', relatedStepIds: ['o2-step-2'] },
    ],
    assessmentCriteria: [
      { id: 'o2-assess-1', aspect: '氧流量设置', maxScore: 30, description: '按医嘱和病情正确设置氧流量', failConditions: ['COPD患者高流量'] },
      { id: 'o2-assess-2', aspect: '装置安装', maxScore: 20, description: '装置连接正确，湿化瓶水位合适', failConditions: ['未装湿化水'] },
      { id: 'o2-assess-3', aspect: '安全宣教', maxScore: 20, description: '防火防油防震告知到位', failConditions: ['未做安全告知'] },
    ],
    illustrations: [],
  },

  // ====================================================================
  // 11. 口腔护理
  // ====================================================================
  {
    id: 'nursing-oral-care',
    title: '口腔护理',
    category: 'sterile',
    difficulty: 2,
    estimatedTime: 10,
    description: '为无法自行清洁口腔的患者进行口腔卫生护理，预防口腔感染、口臭和口腔并发症。',
    sourceTextbook: '《基础护理学》第10章',
    indications: {
      content: `口腔护理适用于：\n\n1. **意识障碍/昏迷患者**：无法自行清洁口腔\n2. **禁食/鼻饲患者**：口腔自洁功能减弱\n3. **高热/术后患者**：口腔干燥、易感染\n4. **口腔疾病**：口腔溃疡、牙龈炎辅助护理\n5. **长期卧床患者**：预防吸入性肺炎`,
      contraindications: ['口腔大出血', '颌面部骨折', '牙关紧闭'],
      sources: [textbookSource],
    },
    equipmentChecklist: [
      { id: 'oc-tray', name: '口腔护理包', quantity: 1, isCritical: true, icon: 'package' },
      { id: 'oc-solution', name: '口腔护理液（生理盐水/漱口水）', quantity: 1, isCritical: true, icon: 'droplet' },
      { id: 'oc-swabs', name: '棉球/海绵棒', quantity: 10, isCritical: true, icon: 'cotton' },
      { id: 'oc-forceps', name: '弯钳/镊子', quantity: 1, isCritical: true, icon: 'tool' },
      { id: 'oc-gloves', name: '一次性手套', quantity: 1, isCritical: true, icon: 'hand' },
      { id: 'oc-flashlight', name: '手电筒', quantity: 1, isCritical: false, icon: 'light' },
    ],
    procedureSteps: [
      { id: 'oc-step-1', stepNumber: 1, title: '核对与解释', description: '核对患者信息。解释操作目的。评估口腔状况（黏膜、牙龈、舌苔、有无义齿）。', voiceScript: '第一步，核对信息，评估口腔状况。', tips: ['注意查看口腔溃疡、白斑、出血点'], errorRisks: ['未检查口腔状况'] },
      { id: 'oc-step-2', stepNumber: 2, title: '体位准备', description: '协助患者取侧卧位或头偏向一侧。颌下铺治疗巾，弯盘置于口角旁。', voiceScript: '第二步，取侧卧位或头偏一侧，铺治疗巾。', tips: ['头偏向一侧防止液体流入气管'], errorRisks: ['平卧位导致液体误吸'] },
      { id: 'oc-step-3', stepNumber: 3, title: '清洁口腔', description: '用棉球蘸护理液，弯钳夹持棉球。依次擦拭：唇→牙齿外侧面→牙齿内侧面→咬合面→颊部→上颚→舌面→舌下。换棉球每部位一次。', voiceScript: '第三步，按顺序清洁口腔各部位。每部位换新棉球。', tips: ['棉球不宜过湿', '勿将棉球遗留口腔内'], errorRisks: ['棉球遗留口腔', '擦拭力度过大损伤黏膜'] },
      { id: 'oc-step-4', stepNumber: 4, title: '漱口与整理', description: '协助用清水漱口（昏迷患者不漱口，用吸引器吸出）。擦干口周。涂润唇膏保护口唇。', voiceScript: '第四步，协助漱口，擦干口周。', tips: ['昏迷患者用吸引器吸净液体', '口唇干燥者涂润唇膏'], errorRisks: ['昏迷患者漱口引起误吸'] },
    ],
    commonErrors: [
      { id: 'oc-err-1', description: '昏迷患者漱口导致误吸', correction: '昏迷患者严禁漱口，用吸引器吸出口腔液体', severity: 'critical', relatedStepIds: ['oc-step-2', 'oc-step-4'] },
      { id: 'oc-err-2', description: '棉球遗留在口腔内', correction: '操作前后清点棉球数量，确保无遗留', severity: 'critical', relatedStepIds: ['oc-step-3'] },
    ],
    assessmentCriteria: [
      { id: 'oc-assess-1', aspect: '患者安全', maxScore: 30, description: '体位正确，无误吸风险', failConditions: ['昏迷患者漱口'] },
      { id: 'oc-assess-2', aspect: '清洁质量', maxScore: 30, description: '各部位清洁到位，无遗漏', failConditions: ['棉球遗留'] },
      { id: 'oc-assess-3', aspect: '操作温和', maxScore: 20, description: '动作轻柔，无黏膜损伤', failConditions: ['牙龈出血'] },
    ],
    illustrations: [],
  },

  // ====================================================================
  // 12. 皮下注射
  // ====================================================================
  {
    id: 'nursing-sc-injection',
    title: '皮下注射',
    category: 'injection',
    difficulty: 2,
    estimatedTime: 7,
    description: '将药液注入皮下组织，药物吸收较肌肉注射慢。常用于胰岛素、肝素、疫苗等的注射。',
    sourceTextbook: '《基础护理学》第13章',
    indications: {
      content: `皮下注射适用于：\n\n1. **胰岛素注射**：糖尿病治疗\n2. **抗凝治疗**：低分子肝素\n3. **疫苗注射**：部分疫苗\n4. **局部麻醉**：局部浸润麻醉`,
      contraindications: ['注射部位感染、硬结、瘢痕', '严重水肿', '休克患者（吸收不良）'],
      sources: [textbookSource],
    },
    equipmentChecklist: [
      { id: 'sc-syringe', name: '1mL注射器', quantity: 1, isCritical: true, icon: 'syringe' },
      { id: 'sc-needle', name: '针头（5.5号）', quantity: 1, isCritical: true, icon: 'needle' },
      { id: 'sc-drug', name: '注射药物', quantity: 1, isCritical: true, icon: 'pill' },
      { id: 'sc-disinfectant', name: '75%酒精/碘伏棉签', quantity: 2, isCritical: true, icon: 'cotton' },
    ],
    procedureSteps: [
      { id: 'sc-step-1', stepNumber: 1, title: '核对与评估', description: '三查七对。评估注射部位皮肤状况。选择部位：上臂三角肌下缘、腹部（距脐5cm外）、大腿前外侧。', voiceScript: '第一步，核对药物，评估注射部位。', tips: ['胰岛素注射需轮换部位', '腹部吸收最快'], errorRisks: ['长期固定同一部位导致硬结'] },
      { id: 'sc-step-2', stepNumber: 2, title: '消毒', description: '75%酒精或碘伏棉签由内向外螺旋消毒，直径≥5cm。', voiceScript: '第二步，消毒注射部位。', tips: ['待消毒液自然干燥'], errorRisks: ['消毒范围过小'] },
      { id: 'sc-step-3', stepNumber: 3, title: '注射', description: '捏起皮肤形成皮褶。针尖斜面向上，呈30-40°角快速刺入皮下。回抽无回血后缓慢推注。一般注射深度为针头的1/2-2/3。', voiceScript: '第三步，捏起皮肤，30到40度角刺入皮下。回抽无回血后缓慢推注。', tips: ['捏皮不可过紧', '推注后停留10秒再拔针'], errorRisks: ['进针过深入肌肉', '未捏起皮肤'] },
      { id: 'sc-step-4', stepNumber: 4, title: '拔针与按压', description: '用干棉签轻按压穿刺点，快速拔针。按压至不出血（肝素注射需按压5-10分钟）。不按摩。', voiceScript: '第四步，干棉签按压，快速拔针。不按摩注射部位。', tips: ['皮下注射不按摩（不同于肌肉注射）', '肝素注射后按压时间延长'], errorRisks: ['按摩导致皮下出血'] },
    ],
    commonErrors: [
      { id: 'sc-err-1', description: '进针角度过大进入肌肉', correction: '保持30-40°角，捏起皮肤增加皮下深度', severity: 'major', relatedStepIds: ['sc-step-3'] },
      { id: 'sc-err-2', description: '胰岛素注射部位不轮换', correction: '每次更换注射部位，同一部位至少间隔1个月', severity: 'major', relatedStepIds: ['sc-step-1'] },
    ],
    assessmentCriteria: [
      { id: 'sc-assess-1', aspect: '部位选择', maxScore: 20, description: '部位正确，有轮换计划', failConditions: ['胰岛素未轮换部位'] },
      { id: 'sc-assess-2', aspect: '注射技术', maxScore: 35, description: '角度正确，捏皮规范', failConditions: ['进针角度严重错误'] },
      { id: 'sc-assess-3', aspect: '拔针处理', maxScore: 15, description: '按压方法正确', failConditions: ['按摩注射部位'] },
    ],
    illustrations: [],
  },

  // ====================================================================
  // 13. 导尿术（男性）
  // ====================================================================
  {
    id: 'nursing-male-catheter',
    title: '导尿术（男性）',
    category: 'catheter',
    difficulty: 4,
    estimatedTime: 20,
    description: '经男性尿道将导尿管插入膀胱。男性尿道长约18-20cm，有两个弯曲和三个狭窄，需掌握插入技巧。',
    sourceTextbook: '《基础护理学》第15章',
    indications: {
      content: `与女性导尿术相同：\n\n1. **尿潴留**\n2. **术前准备**\n3. **尿量监测**\n4. **无菌尿标本采集**`,
      contraindications: ['尿道断裂', '尿道狭窄（严重时）', '急性前列腺炎（相对禁忌）'],
      sources: [textbookSource],
    },
    equipmentChecklist: [
      { id: 'mc-catheter', name: '一次性导尿管', quantity: 1, specification: '16-18Fr', isCritical: true, icon: 'tube' },
      { id: 'mc-drainage', name: '一次性引流袋', quantity: 1, isCritical: true, icon: 'bag' },
      { id: 'mc-lubricant', name: '无菌润滑剂（利多卡因凝胶）', quantity: 2, isCritical: true, icon: 'droplet' },
      { id: 'mc-syringe', name: '注水注射器', quantity: 1, isCritical: true, icon: 'syringe' },
      { id: 'mc-sterile-pack', name: '导尿无菌包', quantity: 1, isCritical: true, icon: 'package' },
      { id: 'mc-gloves-sterile', name: '无菌手套', quantity: 1, isCritical: true, icon: 'hand' },
    ],
    procedureSteps: [
      { id: 'mc-step-1', stepNumber: 1, title: '核对与体位', description: '核对患者信息。协助取仰卧位，双腿稍分开。', voiceScript: '第一步，核对患者信息，取仰卧位。', tips: ['注意保护患者隐私'], errorRisks: ['未充分保护隐私'] },
      { id: 'mc-step-2', stepNumber: 2, title: '消毒', description: '戴无菌手套。用碘伏棉球消毒尿道口及周围。尿道口→冠状沟→龟头→阴茎体→阴囊。', voiceScript: '第二步，戴无菌手套，消毒尿道口及周围。', tips: ['每个棉球只用一次', '翻转包皮彻底消毒'], errorRisks: ['包皮内未彻底消毒'] },
      { id: 'mc-step-3', stepNumber: 3, title: '插入导尿管', description: '充分润滑导尿管。左手提起阴茎与腹部呈60°角（拉直尿道耻骨前弯）。右手持导尿管从尿道口插入。插入约18-20cm见尿液后再插入2cm。', voiceScript: '第三步，提起阴茎与腹部呈60度角，插入导尿管18到20厘米。', tips: ['尿道膜部有阻力时稍停，嘱深呼吸', '勿强行插入'], errorRisks: ['未充分上提阴茎', '插入深度不够', '强行插入导致尿道损伤'] },
      { id: 'mc-step-4', stepNumber: 4, title: '固定', description: '气囊注水10mL。轻轻回拉确认固定。连接引流袋。将引流袋固定于床旁低于膀胱水平。', voiceScript: '第四步，气囊注水固定，连接引流袋。', tips: ['确认固定牢固', '防止牵拉'], errorRisks: ['未确认固定即放开', '引流袋位置错误'] },
    ],
    commonErrors: [
      { id: 'mc-err-1', description: '未充分上提阴茎拉直尿道弯曲', correction: '左手将阴茎提起与腹部呈60°角，充分拉直耻骨前弯', severity: 'critical', relatedStepIds: ['mc-step-3'] },
      { id: 'mc-err-2', description: '强行插入导致尿道损伤', correction: '遇到阻力时暂停5-10秒，嘱患者深呼吸放松后轻柔推进', severity: 'critical', relatedStepIds: ['mc-step-3'] },
      { id: 'mc-err-3', description: '包皮内未彻底消毒', correction: '翻转包皮彻底暴露龟头和尿道口，由内向外消毒', severity: 'critical', relatedStepIds: ['mc-step-2'] },
    ],
    assessmentCriteria: [
      { id: 'mc-assess-1', aspect: '无菌操作', maxScore: 30, description: '全程严格无菌，消毒彻底', failConditions: ['无菌区污染'] },
      { id: 'mc-assess-2', aspect: '插入技术', maxScore: 30, description: '角度正确，深度准确，无暴力操作', failConditions: ['强行插入'] },
      { id: 'mc-assess-3', aspect: '固定正确', maxScore: 20, description: '气囊固定正确，引流系统完好', failConditions: ['未固定'] },
    ],
    illustrations: [],
  },

  // ====================================================================
  // 14. 压疮预防护理
  // ====================================================================
  {
    id: 'nursing-pressure-ulcer',
    title: '压疮预防护理',
    category: 'wound-care',
    difficulty: 3,
    estimatedTime: 12,
    description: '通过体位管理、皮肤护理和减压措施预防压疮（压力性损伤）的发生。是长期卧床患者护理的核心内容。',
    sourceTextbook: '《基础护理学》第11章',
    indications: {
      content: `压疮预防适用于：\n\n1. **长期卧床患者**：>24小时无法自行移动\n2. **活动受限患者**：脊髓损伤、骨折、术后\n3. **感觉障碍患者**：糖尿病神经病变、截瘫\n4. **营养不良/消瘦患者**\n5. **老年患者**：皮肤脆弱、弹性差`,
      contraindications: ['脊柱不稳定（翻身前需评估）'],
      sources: [textbookSource, { title: 'NPUAP压疮预防指南', evidenceLevel: 'A' }],
    },
    equipmentChecklist: [
      { id: 'pu-mattress', name: '减压床垫/气垫床', quantity: 1, isCritical: true, icon: 'bed' },
      { id: 'pu-pillow', name: '体位垫/翻身枕', quantity: 3, isCritical: true, icon: 'pillow' },
      { id: 'pu-lotion', name: '皮肤保护霜/润肤露', quantity: 1, isCritical: false, icon: 'droplet' },
      { id: 'pu-sheet', name: '清洁床单', quantity: 2, isCritical: false, icon: 'sheet' },
    ],
    procedureSteps: [
      { id: 'pu-step-1', stepNumber: 1, title: '压疮风险评估', description: '使用Braden量表评估：感觉、潮湿度、活动度、移动能力、营养、摩擦力/剪切力。总分6-23分，≤12分为高风险。', voiceScript: '第一步，使用Braden量表进行压疮风险评估。', tips: ['入院24小时内完成首次评估', '病情变化时重新评估'], errorRisks: ['未进行评估', '低估风险'] },
      { id: 'pu-step-2', stepNumber: 2, title: '皮肤检查', description: '检查全身骨突部位皮肤：枕部、肩胛、肘部、骶尾部、坐骨结节、大转子、足跟。记录有无发红、破损、水疱。', voiceScript: '第二步，检查全身骨突部位皮肤状况。', tips: ['特别关注骶尾部和足跟', '皮肤发红不褪色=Ⅰ期压疮'], errorRisks: ['遗漏骨突部位的检查'] },
      { id: 'pu-step-3', stepNumber: 3, title: '定时翻身', description: '每2小时翻身一次，建立翻身计划。侧卧30°角（非90°），避免直接压迫骨突。使用体位垫支撑。', voiceScript: '第三步，每两小时翻身一次。侧卧30度角。使用体位垫支撑。', tips: ['30°侧卧减压效果最好', '记录每次翻身时间和体位'], errorRisks: ['90°侧卧压迫大转子', '拖延翻身时间'] },
      { id: 'pu-step-4', stepNumber: 4, title: '皮肤护理', description: '保持皮肤清洁干燥。每日用温水清洁皮肤，涂抹润肤霜（不按摩骨突部位）。大小便失禁者及时更换尿布。', voiceScript: '第四步，保持皮肤清洁干燥。温水清洁，涂抹润肤霜。', tips: ['避免用力摩擦皮肤', '骨突部位不可按摩'], errorRisks: ['按摩骨突部位增加损伤风险', '皮肤潮湿浸渍'] },
      { id: 'pu-step-5', stepNumber: 5, title: '减压措施', description: '使用减压床垫。足跟悬空（小腿下垫软枕使足跟离开床面）。保持床单平整干燥无碎屑。', voiceScript: '第五步，使用减压措施。足跟悬空，保持床单平整。', tips: ['不要使用环形减压圈（可能加重损伤）', '床头抬高不超过30°'], errorRisks: ['使用环形圈（已被证明无效且有潜在危害）'] },
    ],
    commonErrors: [
      { id: 'pu-err-1', description: '骨突部位按摩', correction: '骨突部位禁止按摩！按摩可能增加组织损伤。应采用减压和保湿', severity: 'critical', relatedStepIds: ['pu-step-4'] },
      { id: 'pu-err-2', description: '使用环形垫圈减压', correction: '环形圈可导致局部血液循环受阻，加重压疮风险。应使用全身减压床垫', severity: 'major', relatedStepIds: ['pu-step-5'] },
      { id: 'pu-err-3', description: '翻身不及时', correction: '严格每2小时翻身，建立翻身时间表并记录', severity: 'major', relatedStepIds: ['pu-step-3'] },
    ],
    assessmentCriteria: [
      { id: 'pu-assess-1', aspect: '风险评估', maxScore: 20, description: '正确使用Braden量表评估', failConditions: ['未评估'] },
      { id: 'pu-assess-2', aspect: '翻身计划', maxScore: 25, description: '翻身频率、角度正确', failConditions: ['>2小时未翻身'] },
      { id: 'pu-assess-3', aspect: '皮肤护理', maxScore: 20, description: '皮肤清洁保湿规范', failConditions: ['按摩骨突'] },
    ],
    illustrations: [],
  },

  // ====================================================================
  // 15. 静脉采血
  // ====================================================================
  {
    id: 'nursing-venipuncture',
    title: '静脉采血',
    category: 'specimen',
    difficulty: 3,
    estimatedTime: 8,
    description: '经外周静脉穿刺采集血液标本，用于实验室检查。需掌握正确的采血顺序和标本处理。',
    sourceTextbook: '《基础护理学》第14章',
    indications: {
      content: `静脉采血适用于所有需要血液标本的医学检查：\n\n1. **常规检查**：血常规、生化、凝血功能\n2. **特殊检查**：血培养、免疫学检查、药物浓度监测\n3. **健康体检**：预防性体检采血`,
      contraindications: ['穿刺部位感染', '严重凝血功能障碍（评估后决定）', '患侧肢体（乳腺切除术、AV瘘侧）'],
      sources: [textbookSource],
    },
    equipmentChecklist: [
      { id: 'vp-tubes', name: '真空采血管', quantity: 3, isCritical: true, icon: 'tube' },
      { id: 'vp-needle', name: '采血针/蝶翼针', quantity: 1, isCritical: true, icon: 'needle' },
      { id: 'vp-holder', name: '持针器', quantity: 1, isCritical: true, icon: 'tool' },
      { id: 'vp-tourniquet', name: '止血带', quantity: 1, isCritical: true, icon: 'band' },
      { id: 'vp-disinfectant', name: '碘伏/酒精棉签', quantity: 3, isCritical: true, icon: 'cotton' },
      { id: 'vp-gloves', name: '一次性手套', quantity: 1, isCritical: true, icon: 'hand' },
    ],
    procedureSteps: [
      { id: 'vp-step-1', stepNumber: 1, title: '核对与准备', description: '核对患者、检验申请单、采血管（类型、有效期）。贴好标签。洗手戴口罩。', voiceScript: '第一步，核对患者信息和采血管。贴好标签。', tips: ['核对采血管是否与检验项目匹配', '标签勿遮盖采血管刻度'], errorRisks: ['采血管类型错误', '患者身份核对错误'] },
      { id: 'vp-step-2', stepNumber: 2, title: '选择穿刺部位', description: '首选肘窝静脉（正中静脉、头静脉、贵要静脉）。避开血肿、硬结、输液侧肢体。', voiceScript: '第二步，选择肘窝静脉。避开输液侧肢体。', tips: ['不要在输液侧采血', '避开瘢痕和炎症部位'], errorRisks: ['在输液同侧采血'] },
      { id: 'vp-step-3', stepNumber: 3, title: '消毒与穿刺', description: '消毒直径≥5cm。扎止血带（穿刺点上方7-10cm）。嘱患者握拳。持针15-30°穿刺入静脉。', voiceScript: '第三步，消毒，扎止血带，穿刺入静脉。', tips: ['止血带使用时间不超过1分钟'], errorRisks: ['止血带时间过长导致血液浓缩'] },
      { id: 'vp-step-4', stepNumber: 4, title: '采血', description: '见回血后按顺序插入采血管：血培养瓶→蓝管（凝血）→红管/黄管（生化）→绿管（肝素）→紫管（血常规）→灰管（血糖）。每管混匀8次。', voiceScript: '第四步，按顺序插入采血管。每管混匀。', tips: ['采血顺序关系到结果准确性', '添加剂管需充分混匀但勿剧烈'], errorRisks: ['采血顺序错误导致添加剂交叉污染', '未混匀导致凝集'] },
      { id: 'vp-step-5', stepNumber: 5, title: '拔针与按压', description: '先拔管再松止血带。用干棉签按压穿刺点，快速拔针。嘱患者屈肘按压3-5分钟（不要揉）。', voiceScript: '第五步，先拔管松止血带，干棉签按压拔针。', tips: ['凝血功能异常者按压5-10分钟', '不要揉搓（防止皮下血肿）'], errorRisks: ['按压时间不足导致血肿', '揉搓导致皮下出血'] },
    ],
    commonErrors: [
      { id: 'vp-err-1', description: '采血顺序错误', correction: '严格按血培养→凝血→生化→肝素→血常规→血糖的顺序，防止添加剂交叉污染', severity: 'critical', relatedStepIds: ['vp-step-4'] },
      { id: 'vp-err-2', description: '止血带使用超过1分钟', correction: '穿刺成功后立即松开止血带，总使用时间不超过1分钟', severity: 'major', relatedStepIds: ['vp-step-3'] },
      { id: 'vp-err-3', description: '在输液侧采血', correction: '禁止在正在输液的同侧肢体采血，应选对侧肢体', severity: 'critical', relatedStepIds: ['vp-step-2'] },
    ],
    assessmentCriteria: [
      { id: 'vp-assess-1', aspect: '患者核对', maxScore: 15, description: '身份核对正确无误', failConditions: ['身份核对错误'] },
      { id: 'vp-assess-2', aspect: '采血顺序', maxScore: 30, description: '采血管顺序正确', failConditions: ['顺序错误'] },
      { id: 'vp-assess-3', aspect: '穿刺技术', maxScore: 25, description: '一次成功，标本合格', failConditions: ['穿刺失败≥3次'] },
    ],
    illustrations: [],
  },
]
