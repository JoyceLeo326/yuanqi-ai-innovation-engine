import type { CandidateProduct } from '../concepts/demo-candidates'

export type JuryScoreDimension = {
  id: string
  label: string
  group: 'product' | 'marketing'
  score: number
  note: string
}

export type JuryRole = {
  name: string
  code: string
  score: number
  opinion: string
  concern: string
}

export type JuryReview = {
  productPower: number
  marketingPower: number
  projectIndex: number
  recommendation: string
  dimensions: JuryScoreDimension[]
  consumerRoles: JuryRole[]
  enterpriseRoles: JuryRole[]
  risks: string[]
  suggestions: string[]
}

const scoreProfiles: Record<string, number[]> = {
  'candidate-plum-salt': [94, 89, 84, 91, 88, 92],
  'candidate-peach-oolong': [96, 92, 86, 93, 94, 88],
  'candidate-lychee-mint': [86, 90, 82, 84, 93, 89],
}

function average(values: number[]) {
  return Math.round(values.reduce((total, value) => total + value, 0) / values.length)
}

export function getJuryReview(candidate: CandidateProduct): JuryReview {
  const scores = scoreProfiles[candidate.id] ?? scoreProfiles['candidate-plum-salt']
  const dimensions: JuryScoreDimension[] = [
    { id: 'trend-heat', label: '趋势热度', group: 'product', score: scores[0], note: '所选趋势与公开内容演示信号高度匹配' },
    { id: 'user-appeal', label: '用户吸引力', group: 'product', score: scores[1], note: '核心风味与场景利益点易于理解' },
    { id: 'rd-feasibility', label: '研发可行性', group: 'product', score: scores[2], note: '配方方向可行，仍需感官与稳定性验证' },
    { id: 'brand-fit', label: '品牌契合度', group: 'product', score: scores[3], note: '轻负担、气泡感与品牌资产契合' },
    { id: 'marketing-spread', label: '营销传播力', group: 'marketing', score: scores[4], note: 'slogan 与视觉记忆点适合内容传播' },
    { id: 'channel-fit', label: '渠道适配度', group: 'marketing', score: scores[5], note: '便利店与即时零售场景具备陈列潜力' },
  ]
  const productPower = average(dimensions.filter((dimension) => dimension.group === 'product').map((dimension) => dimension.score))
  const marketingPower = average(
    dimensions.filter((dimension) => dimension.group === 'marketing').map((dimension) => dimension.score),
  )
  const projectIndex = Math.round(productPower * 0.6 + marketingPower * 0.4)

  return {
    productPower,
    marketingPower,
    projectIndex,
    recommendation: projectIndex >= 88 ? '建议进入真人快测，验证口味接受度与价格带。' : '建议先优化概念，再进入真人快测。',
    dimensions,
    consumerRoles: [
      {
        name: '大学生',
        code: 'C01',
        score: 91,
        opinion: `${candidate.name}的气泡感和场景表达有尝鲜吸引力。`,
        concern: `希望 ${candidate.suggestedPrice} 在校园渠道有组合优惠。`,
      },
      {
        name: '健身用户',
        code: 'C02',
        score: 88,
        opinion: `${candidate.functionalBenefit}的信息清楚，运动后饮用场景明确。`,
        concern: '需要看到更清晰的糖与功能成分标示。',
      },
      {
        name: '办公白领',
        code: 'C03',
        score: 89,
        opinion: `${candidate.emotionalValue}与高压工作后的情绪需求契合。`,
        concern: '午后连续饮用时，不希望甜感积累。',
      },
      {
        name: '小红书种草用户',
        code: 'C04',
        score: 93,
        opinion: `“${candidate.marketingPrototype.slogan}”具备标题记忆点和拍照传播感。`,
        concern: '包装实物需要延续概念图的高辨识度。',
      },
      {
        name: '价格敏感用户',
        code: 'C05',
        score: 78,
        opinion: '愿意为新口味尝鲜，但复购更看重促销和容量。',
        concern: `${candidate.suggestedPrice} 的价值感需要功能利益支撑。`,
      },
    ],
    enterpriseRoles: [
      {
        name: '产品经理',
        code: 'E01',
        score: 92,
        opinion: '目标人群、消费场景和核心卖点形成了完整概念闭环。',
        concern: '首轮快测需区分风味吸引与功能吸引。',
      },
      {
        name: '研发',
        code: 'E02',
        score: 82,
        opinion: '现有技术路径可支持小样开发，原料组合具备可行性。',
        concern: candidate.risks[0],
      },
      {
        name: '品牌营销',
        code: 'E03',
        score: 91,
        opinion: '轻量原型已覆盖种草、包装与短口播，适合低成本验证。',
        concern: '传播需坚持体验语言，避免将演示利益点表达为功效承诺。',
      },
      {
        name: '渠道运营',
        code: 'E04',
        score: 87,
        opinion: `${candidate.channels.slice(0, 2).join('、')}与核心场景匹配。`,
        concern: '新品冷启动需要明确冰柜陈列和首购机制。',
      },
    ],
    risks: [
      ...candidate.risks,
      'AI 陪审意见来自预设演示画像，不能替代真实消费者研究。',
      '建议价格、渠道与传播效果尚未经过真实市场检验。',
    ],
    suggestions: [
      '以两档风味强度进入 48 人快测，比较接受度与记忆点。',
      '在包装正面强化低糖与核心场景，但避免未经验证的功能承诺。',
      '将价格接受度和复购理由设为真人快测的必答题。',
      '保留当前 slogan，同时准备一版更直接的利益点表达做对照。',
    ],
  }
}
