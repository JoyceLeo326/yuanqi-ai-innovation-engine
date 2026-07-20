export type TrendEvidence = {
  source: string
  sample: string
  signal: string
}

export type TrendScene = {
  label: string
  share: number
}

export type TrendInsight = {
  id: string
  name: string
  category: string
  growth: number
  heat: number
  confidence: number
  summary: string
  scenes: TrendScene[]
  painPoints: string[]
  opportunities: string[]
  evidence: TrendEvidence[]
}

export const platformSources = [
  { name: '小红书', metric: '18,420', unit: '篇内容样本', code: 'RED' },
  { name: '抖音', metric: '24,680', unit: '条视频样本', code: 'DY' },
  { name: '电商评论', metric: '62,350', unit: '条评论样本', code: 'EC' },
  { name: '竞品新品', metric: '148', unit: '款上新样本', code: 'SKU' },
  { name: '消费场景', metric: '12', unit: '类场景聚类', code: 'SCN' },
] as const

export const demoTrends: TrendInsight[] = [
  {
    id: 'trend-tea-fizz',
    name: '真茶气泡化',
    category: '风味融合',
    growth: 42,
    heat: 96,
    confidence: 92,
    summary: '真茶的清香与气泡爽感正在合流，成为低糖饮料里兼顾口感与轻负担的新选择。',
    scenes: [
      { label: '午后提神', share: 38 },
      { label: '佐餐解腻', share: 31 },
      { label: '通勤随饮', share: 19 },
      { label: '社交分享', share: 12 },
    ],
    painPoints: ['低糖饮料常有代糖尾韵', '传统茶饮缺少畅快口感', '配料表复杂影响信任'],
    opportunities: ['以真实茶汤建立品质感', '用柑橘香气修饰代糖尾韵', '透明呈现茶源与糖含量'],
    evidence: [
      { source: '小红书公开趋势样本', sample: '3,860 篇', signal: '真茶、气泡、低糖共现率提升 36%' },
      { source: '天猫评论聚合样本', sample: '12,400 条', signal: '清爽与不甜成为高频正向反馈' },
      { source: '抖音风味内容样本', sample: '5,720 条', signal: '柚香与茶感内容互动率高于均值' },
    ],
  },
  {
    id: 'trend-emotional-relief',
    name: '夜间情绪疗愈',
    category: '情绪价值',
    growth: 38,
    heat: 92,
    confidence: 90,
    summary: '消费者正把晚间饮品当作情绪切换的轻仪式，偏好柔和风味、低糖和无咖啡因表达。',
    scenes: [
      { label: '睡前独处', share: 41 },
      { label: '加班收尾', share: 27 },
      { label: '居家追剧', share: 20 },
      { label: '轻社交', share: 12 },
    ],
    painPoints: ['睡前想放松，但担心糖分与刺激性成分', '功能型助眠表达容易带来压力', '草本风味常被认为有药感'],
    opportunities: ['以白桃等熟悉风味降低草本门槛', '用晚间仪式感替代强功能承诺', '突出无咖啡因与轻甜配方'],
    evidence: [
      { source: '小红书夜间仪式感话题样本', sample: '4,120 篇', signal: '晚安饮品搜索热度连续四周上升' },
      { source: '京东低因饮品评论样本', sample: '8,760 条', signal: '无咖啡因与轻甜关注度显著提升' },
      { source: '抖音居家放松内容样本', sample: '6,340 条', signal: '睡前仪式相关互动率提升 31%' },
    ],
  },
  {
    id: 'trend-daily-electrolyte',
    name: '电解质日常化',
    category: '功能补水',
    growth: 34,
    heat: 90,
    confidence: 91,
    summary: '电解质饮品从专业运动走向通勤、户外与日常补水，口味轻盈成为关键。',
    scenes: [
      { label: '通勤补水', share: 34 },
      { label: '轻运动', share: 30 },
      { label: '户外出行', share: 23 },
      { label: '熬夜恢复', share: 13 },
    ],
    painPoints: ['传统产品偏甜偏咸', '专业运动感限制日常饮用', '功能成分难以理解'],
    opportunities: ['降低盐感形成清爽风味', '覆盖日常流汗与通勤场景', '用图形化语言解释补水机制'],
    evidence: [
      { source: '电商电解质评论样本', sample: '15,600 条', signal: '日常、好喝与低糖共现增长 29%' },
      { source: '抖音轻运动内容样本', sample: '4,880 条', signal: '散步与通勤补水内容增长明显' },
    ],
  },
  {
    id: 'trend-herbal-relaxation',
    name: '草本松弛感',
    category: '东方草本',
    growth: 31,
    heat: 87,
    confidence: 86,
    summary: '温和草本被重新包装为年轻化的松弛感体验，消费者更接受轻香与熟悉果味。',
    scenes: [
      { label: '办公间歇', share: 36 },
      { label: '居家放松', share: 32 },
      { label: '下午茶', share: 20 },
      { label: '轻养生', share: 12 },
    ],
    painPoints: ['草本饮料药感重', '养生概念显得老派', '成分功效表达难判断'],
    opportunities: ['用果香软化草本味', '建立年轻松弛视觉', '聚焦可理解的单一草本故事'],
    evidence: [
      { source: '社媒草本饮品样本', sample: '6,210 篇', signal: '松弛、清香、轻养生成为增长词' },
      { source: '竞品上新追踪样本', sample: '36 款', signal: '草本果味组合占比提升' },
    ],
  },
  {
    id: 'trend-protein-refreshment',
    name: '高蛋白轻饮',
    category: '营养轻量化',
    growth: 27,
    heat: 85,
    confidence: 84,
    summary: '蛋白补给正在摆脱浓稠奶昔形态，清爽、便携与低负担成为新诉求。',
    scenes: [
      { label: '运动后', share: 39 },
      { label: '早餐补充', share: 28 },
      { label: '下午加餐', share: 21 },
      { label: '出差随行', share: 12 },
    ],
    painPoints: ['蛋白饮品口感厚重', '乳腥味影响复购', '大包装携带不便'],
    opportunities: ['探索透明清爽蛋白水', '以果味降低乳腥感', '设计小容量即时补充'],
    evidence: [
      { source: '健身社区饮品样本', sample: '3,950 条', signal: '清爽蛋白与便携需求增长 27%' },
      { source: '电商蛋白饮评论样本', sample: '9,420 条', signal: '口感厚重是首要负向主题' },
    ],
  },
  {
    id: 'trend-micro-fermentation',
    name: '果蔬微发酵',
    category: '发酵风味',
    growth: 25,
    heat: 83,
    confidence: 82,
    summary: '微发酵带来的自然酸感和层次感，正在连接果蔬健康印象与成人风味。',
    scenes: [
      { label: '佐餐', share: 37 },
      { label: '下午茶', share: 25 },
      { label: '聚会替酒', share: 22 },
      { label: '早餐', share: 16 },
    ],
    painPoints: ['发酵风味接受度两极', '酸度不稳定', '健康利益点容易过度承诺'],
    opportunities: ['控制轻酸突出果香', '以佐餐解腻切入', '强调风味工艺而非功效'],
    evidence: [
      { source: '餐饮平台饮品样本', sample: '2,780 款', signal: '发酹果饮菜单渗透率持续提升' },
      { source: '社媒发酵风味样本', sample: '3,340 篇', signal: '成人感与替酒场景增长' },
    ],
  },
  {
    id: 'trend-oriental-aroma',
    name: '东方香气风味',
    category: '文化风味',
    growth: 23,
    heat: 80,
    confidence: 85,
    summary: '桂花、竹香与乌龙等东方香气成为饮品差异化语言，兼具记忆点与文化质感。',
    scenes: [
      { label: '下午茶', share: 35 },
      { label: '社交分享', share: 27 },
      { label: '节令限定', share: 22 },
      { label: '礼赠', share: 16 },
    ],
    painPoints: ['香气概念容易停留在包装', '风味辨识度不稳定', '文化表达容易堆砌'],
    opportunities: ['建立单一核心香气记忆', '结合节气讲清风味来源', '用留白视觉提升高级感'],
    evidence: [
      { source: '新品风味追踪样本', sample: '148 款', signal: '东方香气新品同比增加 23%' },
      { source: '小红书新中式饮品样本', sample: '5,130 篇', signal: '桂花与竹香互动表现领先' },
    ],
  },
  {
    id: 'trend-low-caffeine-focus',
    name: '低因清醒',
    category: '温和提神',
    growth: 21,
    heat: 78,
    confidence: 83,
    summary: '用户希望获得清醒感，同时减少心悸与睡眠压力，低咖啡因成为温和提神入口。',
    scenes: [
      { label: '午后办公', share: 43 },
      { label: '长途通勤', share: 24 },
      { label: '夜间学习', share: 19 },
      { label: '会议前', share: 14 },
    ],
    painPoints: ['咖啡容易心悸', '能量饮料刺激感强', '无咖啡因又缺少清醒暗示'],
    opportunities: ['清晰标注低因含量', '以茶香建立温和清醒感', '避开过强功能承诺'],
    evidence: [
      { source: '办公人群调研样本', sample: '1,260 份', signal: '温和提神意愿高于强刺激提神' },
      { source: '低因商品评论样本', sample: '7,880 条', signal: '不心悸与不影响睡眠为核心诉求' },
    ],
  },
  {
    id: 'trend-lactose-free-light',
    name: '轻乳无乳糖',
    category: '乳饮轻量化',
    growth: 18,
    heat: 75,
    confidence: 81,
    summary: '轻乳感与无乳糖表达，让消费者在保留顺滑口感的同时降低身体负担顾虑。',
    scenes: [
      { label: '早餐', share: 40 },
      { label: '下午茶', share: 29 },
      { label: '运动后', share: 18 },
      { label: '夜宵', share: 13 },
    ],
    painPoints: ['乳饮饱腹感过强', '乳糖不耐限制场景', '植物基口感不够顺滑'],
    opportunities: ['打造清透轻乳口感', '明确无乳糖信息', '融合茶或果香提升层次'],
    evidence: [
      { source: '乳饮电商评论样本', sample: '10,240 条', signal: '无乳糖搜索与正向反馈同步增加' },
      { source: '早餐场景内容样本', sample: '3,670 篇', signal: '轻盈和顺滑成为共同偏好' },
    ],
  },
  {
    id: 'trend-mini-portable',
    name: '迷你便携包装',
    category: '包装场景',
    growth: 16,
    heat: 73,
    confidence: 79,
    summary: '小容量包装顺应控量、便携与尝鲜诉求，也为组合装和多口味策略创造空间。',
    scenes: [
      { label: '随身通勤', share: 36 },
      { label: '办公室囤货', share: 28 },
      { label: '户外短途', share: 21 },
      { label: '新品尝鲜', share: 15 },
    ],
    painPoints: ['大瓶喝不完', '随身携带占空间', '尝鲜购买决策成本高'],
    opportunities: ['推出 300ml 以下规格', '设计多口味组合装', '强化一手可握与可回收结构'],
    evidence: [
      { source: '包装评价聚类样本', sample: '8,930 条', signal: '小瓶、便携与控量提及率增长' },
      { source: '便利店货架追踪样本', sample: '420 个陈列面', signal: '小规格新品陈列占比提升' },
    ],
  },
]

export function getTrendById(trendId: string) {
  return demoTrends.find((trend) => trend.id === trendId) ?? demoTrends[0]
}
