import type { AssessmentScale } from '@/types'

export const assessmentScales: AssessmentScale[] = [
  {
    id: 'scale-flu-risk',
    name: '流感感染风险评估（校园版）',
    description: '基于校园环境和学生行为特点的流感感染风险评估量表，评估结果仅供参考。',
    questions: [
      {
        id: 'flu-q1', text: '您最近7天内是否接触过确诊流感患者？', type: 'single',
        options: [
          { value: 'no', label: '否', score: 0 },
          { value: 'yes-casual', label: '是，一般接触（同教室/同楼层）', score: 3 },
          { value: 'yes-close', label: '是，密切接触（同宿舍/同桌）', score: 5 },
        ], required: true,
      },
      {
        id: 'flu-q2', text: '您目前是否有以下症状？（多选-选最高分项）', type: 'single',
        options: [
          { value: 'none', label: '无任何症状', score: 0 },
          { value: 'mild', label: '流鼻涕、打喷嚏', score: 1 },
          { value: 'moderate', label: '发热（≥37.3°C）+ 咳嗽或咽痛', score: 4 },
          { value: 'severe', label: '高热（≥39°C）+ 严重全身症状', score: 7 },
        ], required: true,
      },
      {
        id: 'flu-q3', text: '您本学期是否接种过流感疫苗？', type: 'single',
        options: [
          { value: 'yes', label: '是，已接种当季流感疫苗', score: -2 },
          { value: 'no', label: '否，未接种', score: 2 },
        ], required: true,
      },
      {
        id: 'flu-q4', text: '您所在班级/宿舍近期是否有流感病例？', type: 'single',
        options: [
          { value: 'no', label: '没有', score: 0 },
          { value: 'one', label: '有1例', score: 2 },
          { value: 'multiple', label: '有2例及以上', score: 4 },
        ], required: true,
      },
      {
        id: 'flu-q5', text: '您的日常防护习惯如何？', type: 'single',
        options: [
          { value: 'good', label: '勤洗手、戴口罩、保持社交距离', score: 0 },
          { value: 'fair', label: '偶尔注意防护', score: 1 },
          { value: 'poor', label: '很少注意防护', score: 3 },
        ], required: true,
      },
    ],
    scoringRules: {
      thresholds: [
        { min: -2, max: 3, level: 'low', color: '#00B42A', label: '低风险' },
        { min: 4, max: 8, level: 'medium', color: '#FF7D00', label: '中风险' },
        { min: 9, max: 20, level: 'high', color: '#FF4D4F', label: '高风险' },
      ],
    },
    recommendations: {
      'low': [
        '继续保持良好的个人卫生习惯',
        '按时接种流感疫苗',
        '教室和宿舍保持定期通风',
        '均衡饮食、适量运动增强免疫力',
      ],
      'medium': [
        '建议佩戴口罩，减少前往人群密集场所',
        '每天测量体温，做好自我健康监测',
        '如出现发热、咳嗽等流感样症状，及时就医并报告校医',
        '注意与有流感症状的同学保持距离',
      ],
      'high': [
        '⚠️ 建议立即到校医室或医院就诊，进行流感病毒检测',
        '就医途中佩戴口罩，避免乘坐公共交通工具',
        '如确诊流感，严格居家隔离，至体温正常后48小时',
        '通知近期密切接触的同学进行健康监测',
        '宿舍和教室进行彻底消毒通风',
      ],
    },
  },
  {
    id: 'scale-infectious-risk',
    name: '校园传染病风险筛查表',
    description: '综合性传染病风险快速筛查，适用于校园环境中常见传染病的初步风险评估。',
    questions: [
      {
        id: 'inf-q1', text: '您最近24小时内是否测量体温？体温是多少？', type: 'single',
        options: [
          { value: 'normal', label: '<37.3°C（正常）', score: 0 },
          { value: 'low-fever', label: '37.3-38.0°C（低热）', score: 3 },
          { value: 'high-fever', label: '>38.0°C（发热）', score: 5 },
          { value: 'unknown', label: '未测量', score: 1 },
        ], required: true,
      },
      {
        id: 'inf-q2', text: '您是否有以下消化道症状？', type: 'single',
        options: [
          { value: 'none', label: '无', score: 0 },
          { value: 'mild', label: '轻度恶心/食欲减退', score: 1 },
          { value: 'moderate', label: '呕吐或腹泻（1-3次/天）', score: 3 },
          { value: 'severe', label: '频繁呕吐或腹泻（>3次/天）', score: 5 },
        ], required: true,
      },
      {
        id: 'inf-q3', text: '您是否有皮肤相关症状？', type: 'single',
        options: [
          { value: 'none', label: '无', score: 0 },
          { value: 'rash-only', label: '仅有皮疹（无发热）', score: 2 },
          { value: 'rash-fever', label: '皮疹伴发热', score: 5 },
          { value: 'blister', label: '出现水疱', score: 5 },
        ], required: true,
      },
      {
        id: 'inf-q4', text: '您的宿舍或班级近期是否有人患传染病？', type: 'single',
        options: [
          { value: 'no', label: '否', score: 0 },
          { value: 'yes-same-class', label: '是，同班级', score: 3 },
          { value: 'yes-same-dorm', label: '是，同宿舍', score: 5 },
        ], required: true,
      },
    ],
    scoringRules: {
      thresholds: [
        { min: 0, max: 4, level: 'low', color: '#00B42A', label: '低风险' },
        { min: 5, max: 9, level: 'medium', color: '#FF7D00', label: '中风险' },
        { min: 10, max: 20, level: 'high', color: '#FF4D4F', label: '高风险' },
      ],
    },
    recommendations: {
      'low': [
        '保持个人卫生，勤洗手',
        '保持教室和宿舍通风',
        '注意饮食卫生，不共用餐具',
      ],
      'medium': [
        '建议到校医室进行初步评估',
        '佩戴口罩，减少与他人密切接触',
        '加强症状监测，如症状加重及时就医',
      ],
      'high': [
        '⚠️ 请立即前往校医室或医院就诊',
        '告知校医您所在班级/宿舍的传染病情况',
        '就医途中全程佩戴口罩',
        '根据校医评估可能需要隔离观察',
        '通知辅导员或班主任',
      ],
    },
  },
]
