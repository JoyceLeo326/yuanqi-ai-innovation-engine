import type { ClimateProfileId } from './climate-system'

export type ClimateMissionScene = 'morning-commute' | 'afternoon-focus' | 'night-gathering'
export type ClimateMissionPriority = 'recover' | 'focus' | 'cool-down'
export type ClimateMissionCompany = 'solo' | 'teammates' | 'friends'

export type ClimateMissionProfile = {
  name: string
  scene: ClimateMissionScene
  priority: ClimateMissionPriority
  company: ClimateMissionCompany
}

const defaultProfile: ClimateMissionProfile = {
  name: '林澈',
  scene: 'morning-commute',
  priority: 'recover',
  company: 'solo',
}

const scenes = {
  'morning-commute': {
    label: '早高峰通勤',
    moment: '07:48 · 地铁换乘口',
    target: 'sunlit-breeze',
    conflict: '一路赶车后口干发热，又不想被过甜的味道拖慢。',
    outcome: '在下一站到来前，把燥热压低一点，让呼吸和注意力重新跟上。',
  },
  'afternoon-focus': {
    label: '午后工作',
    moment: '15:20 · 第三封邮件前',
    target: 'peach-haze',
    conflict: '注意力像蒙了一层雾，但猛烈提神又可能打乱晚上的休息。',
    outcome: '在下一项任务开始前恢复清晰，同时保留从容的节奏。',
  },
  'night-gathering': {
    label: '朋友聚餐',
    moment: '21:40 · 火锅散场前',
    target: 'ice-shower',
    conflict: '热气和甜味都在累积，想继续聊天，又需要一口真正清透的转场。',
    outcome: '把口腔温度和情绪一起降下来，让最后一轮聊天仍然轻快。',
  },
} as const satisfies Record<ClimateMissionScene, {
  label: string
  moment: string
  target: ClimateProfileId
  conflict: string
  outcome: string
}>

const priorities = {
  recover: {
    label: '先把汗和燥热接住',
    target: 'sunlit-breeze',
    tradeoff: '在强甜强刺激与轻酸盐感之间，选择更耐喝的清醒。',
    review: '喝后 10 分钟，记下口渴感、酸度接受度和是否还想继续喝。',
  },
  focus: {
    label: '清醒，但不想紧绷',
    target: 'peach-haze',
    tradeoff: '在快速提神与不影响晚间节奏之间，选择温和的茶香转场。',
    review: '完成下一项任务后，记下清醒感、心情变化和茶香是否太重。',
  },
  'cool-down': {
    label: '给热闹降温再继续',
    target: 'ice-shower',
    tradeoff: '在浓甜满足与薄荷冰感之间，选择更利落的餐后清爽。',
    review: '聚餐结束时，记下冰感强度、甜度和是否愿意把它递给朋友。',
  },
} as const satisfies Record<ClimateMissionPriority, {
  label: string
  target: ClimateProfileId
  tradeoff: string
  review: string
}>

const companies = {
  solo: { label: '独自赶路', target: 'peach-haze', relation: '给自己留一小段安静的转场' },
  teammates: { label: '和同事 / 同学一起', target: 'sunlit-breeze', relation: '不耽误接下来的共同任务' },
  friends: { label: '和朋友一起', target: 'ice-shower', relation: '让一瓶饮料成为可以分享的话题' },
} as const satisfies Record<ClimateMissionCompany, {
  label: string
  target: ClimateProfileId
  relation: string
}>

const products: Record<ClimateProfileId, { candidateId: string; trendId: string; name: string; climate: string }> = {
  'sunlit-breeze': {
    candidateId: 'candidate-plum-salt',
    trendId: 'trend-daily-electrolyte',
    name: '青梅盐气泡轻补水',
    climate: '烈日转清风',
  },
  'peach-haze': {
    candidateId: 'candidate-peach-oolong',
    trendId: 'trend-low-caffeine-focus',
    name: '白桃乌龙轻醒气泡茶',
    climate: '桃雾微晴',
  },
  'ice-shower': {
    candidateId: 'candidate-lychee-mint',
    trendId: 'trend-oriental-aroma',
    name: '荔枝薄荷冰感气泡水',
    climate: '冰感骤雨',
  },
}

function validKey<T extends string>(value: unknown, source: Record<T, unknown>, fallback: T): T {
  return typeof value === 'string' && Object.hasOwn(source, value) ? value as T : fallback
}

export function normalizeClimateMissionProfile(input?: Partial<ClimateMissionProfile>): ClimateMissionProfile {
  const name = typeof input?.name === 'string' ? input.name.replace(/\s+/g, ' ').trim().slice(0, 20) : ''
  return {
    name: name || defaultProfile.name,
    scene: validKey(input?.scene, scenes, defaultProfile.scene),
    priority: validKey(input?.priority, priorities, defaultProfile.priority),
    company: validKey(input?.company, companies, defaultProfile.company),
  }
}

export function createClimateMission(input?: Partial<ClimateMissionProfile>) {
  const profile = normalizeClimateMissionProfile(input)
  const scene = scenes[profile.scene]
  const priority = priorities[profile.priority]
  const company = companies[profile.company]
  const profileIds = Object.keys(products) as ClimateProfileId[]
  const recommendedProfileId = profileIds
    .map((profileId, index) => ({
      profileId,
      index,
      score:
        (scene.target === profileId ? 5 : 0) +
        (priority.target === profileId ? 4 : 0) +
        (company.target === profileId ? 2 : 0),
    }))
    .sort((left, right) => right.score - left.score || left.index - right.index)[0].profileId
  const product = products[recommendedProfileId]

  return {
    profile,
    moment: scene.moment,
    sceneLabel: scene.label,
    priorityLabel: priority.label,
    companyLabel: company.label,
    recommendedProfileId,
    recommendedCandidateId: product.candidateId,
    recommendedTrendId: product.trendId,
    recommendedProductName: product.name,
    recommendedClimateName: product.climate,
    story: `${profile.name}在${scene.moment}，正${company.label}。${scene.conflict}`,
    conflict: scene.conflict,
    tradeoff: priority.tradeoff,
    choice: `先选 ${product.name}，用「${product.climate}」回应“${priority.label}”，也${company.relation}。`,
    outcome: scene.outcome,
    reviewPrompt: priority.review,
  }
}

export function buildClimateMissionMarkdown(input?: Partial<ClimateMissionProfile>) {
  const mission = createClimateMission(input)
  return [
    '# 轻气候 · 今日饮用决策卡',
    '',
    `- 今天的人：${mission.profile.name}`,
    `- 具体时刻：${mission.moment}`,
    `- 身边的人：${mission.companyLabel}`,
    `- 此刻需要：${mission.priorityLabel}`,
    `- 推荐产品：${mission.recommendedProductName}`,
    '',
    '## 当下冲突',
    mission.conflict,
    '',
    '## 选择与取舍',
    mission.choice,
    mission.tradeoff,
    '',
    '## 期待结果',
    mission.outcome,
    '',
    '## 喝后复盘',
    mission.reviewPrompt,
    '',
    '> 概念饮料的口味、配方与感官描述仍需通过实际打样和真人试喝验证。',
    '',
  ].join('\n')
}

export const climateMissionOptions = {
  scenes: Object.entries(scenes).map(([value, item]) => ({ value: value as ClimateMissionScene, label: `${item.moment} · ${item.label}` })),
  priorities: Object.entries(priorities).map(([value, item]) => ({ value: value as ClimateMissionPriority, label: item.label })),
  companies: Object.entries(companies).map(([value, item]) => ({ value: value as ClimateMissionCompany, label: item.label })),
}
