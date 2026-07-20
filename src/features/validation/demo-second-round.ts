export const secondRoundSample = {
  total: 240,
  provenance: '固定演示样本',
  distributions: [
    { dimension: '年龄', segments: ['18–24 岁 84 人', '25–30 岁 96 人', '31–35 岁 60 人'] },
    { dimension: '城市', segments: ['一线 72 人', '新一线 96 人', '二线 72 人'] },
    { dimension: '核心场景', segments: ['通勤 96 人', '轻运动 72 人', '校园 / 户外 72 人'] },
  ],
  metrics: [
    { label: '购买意愿', value: 78, note: '愿意或非常愿意在上市后购买' },
    { label: '复购意愿', value: 66, note: '体验符合预期时愿意再次购买' },
    { label: '分享意愿', value: 72, note: '愿意分享内容或推荐给朋友' },
    { label: '概念记忆', value: 84, note: '24 小时后能复述核心风味与场景' },
  ],
  themes: [
    { label: '清爽风味', share: '31%', insight: '核心风味形成首要记忆，建议微调刺激强度。' },
    { label: '场景可信', share: '27%', insight: '主要消费场景与使用理由表达明确。' },
    { label: '包装识别', share: '23%', insight: '主色与风味图形具备货架识别度。' },
    { label: '信息顾虑', share: '19%', insight: '期待背标清楚展示配方与营养信息。' },
  ],
} as const
