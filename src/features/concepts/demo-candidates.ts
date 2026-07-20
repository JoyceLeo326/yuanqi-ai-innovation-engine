export type ProductVisualTheme = {
  primary: string
  secondary: string
  accent: string
  motif: 'plum' | 'peach' | 'lychee'
}

export type MarketingPrototype = {
  slogan: string
  xiaohongshuTitles: string[]
  packagingDirection: string
  packagingDetails: string[]
  script15Seconds: Array<{ time: string; line: string }>
  scenarioTalkTracks: Array<{ scenario: string; line: string }>
}

export type CandidateProduct = {
  id: string
  name: string
  code: string
  audience: string
  scenario: string
  flavor: string
  functionalBenefit: string
  emotionalValue: string
  suggestedPrice: string
  channels: string[]
  keywords: string[]
  risks: string[]
  trendEvidence: Array<{ trendId: string; label: string; signal: string }>
  visual: ProductVisualTheme
  marketingPrototype: MarketingPrototype
}

export const demoCandidates: CandidateProduct[] = [
  {
    id: 'candidate-plum-salt',
    name: '青梅盐气泡轻补水',
    code: 'A01 / PLUM SALT',
    audience: '都市通勤、校园与轻运动人群',
    scenario: '高温通勤、午后轻运动、户外补水',
    flavor: '青梅酸香 × 海盐回甘 × 细腻气泡',
    functionalBenefit: '电解质轻补水、0 脂肪、低糖配方',
    emotionalValue: '一口找回夏日清醒与松弛',
    suggestedPrice: '¥5.5 / 480ml',
    channels: ['便利店', '校园店', '健身房', '即时零售'],
    keywords: ['青梅盐汽水', '轻补水', '夏日清醒'],
    risks: ['青梅酸度与盐感平衡需要感官测试', '电解质含量表达需进行合规审查'],
    trendEvidence: [
      { trendId: 'trend-daily-electrolyte', label: '电解质日常化', signal: '热度 90 · 周增长 +34%' },
      { trendId: 'trend-mini-portable', label: '通勤便携场景', signal: '随身补水占比 36%' },
    ],
    visual: {
      primary: '#d3f25a',
      secondary: '#587b31',
      accent: '#edf8cb',
      motif: 'plum',
    },
    marketingPrototype: {
      slogan: '酸爽醒一夏，轻补水正好',
      xiaohongshuTitles: [
        '通勤暴汗也不慌，这瓶青梅盐气泡水太会了',
        '运动后不想喝齁甜？试试清爽青梅盐',
        '夏日冰箱常驻：一口酸香，一身轻松',
      ],
      packagingDirection: '雾银罐身叠加青梅绿渐变，以盐晶颗粒和上扬气泡轨迹表达轻补水。',
      packagingDetails: ['主色：青梅荧光绿', '图形：盐晶与气泡轨迹', '触感：局部磨砂银'],
      script15Seconds: [
        { time: '0–3s', line: '烈日通勤，镜头定格额角汗珠。' },
        { time: '3–8s', line: '开罐气泡声放大，青梅与盐晶动效交汇。' },
        { time: '8–12s', line: '大口饮用，画面从燥热切换为清凉绿色。' },
        { time: '12–15s', line: '产品定格：酸爽醒一夏，轻补水正好。' },
      ],
      scenarioTalkTracks: [
        { scenario: '便利店冰柜', line: '今天流的汗，用一口青梅盐清爽补回来。' },
        { scenario: '轻运动后', line: '不齁甜的气泡轻补水，运动后的快乐续上了。' },
        { scenario: '校园通勤', line: '酸香醒脑，赶早八也能清爽上线。' },
      ],
    },
  },
  {
    id: 'candidate-peach-oolong',
    name: '白桃乌龙轻醒气泡茶',
    code: 'B02 / PEACH OOLONG',
    audience: '需要温和提神的学生与办公人群',
    scenario: '午后犯困、会议前、夜间学习',
    flavor: '白桃清甜 × 乌龙焙香 × 轻盈气泡',
    functionalBenefit: '低咖啡因温和提神、低糖清爽',
    emotionalValue: '清醒不紧绷，找回从容节奏',
    suggestedPrice: '¥5.5 / 480ml',
    channels: ['便利店', '校园店', '自动售货机', '电商组合装'],
    keywords: ['白桃乌龙', '轻醒', '不心慌'],
    risks: ['低咖啡因的清醒感知可能弱于咖啡', '白桃香气需避免香精感过强'],
    trendEvidence: [
      { trendId: 'trend-tea-fizz', label: '真茶气泡化', signal: '热度 96 · 可信度 92%' },
      { trendId: 'trend-low-caffeine-focus', label: '低因清醒', signal: '午后办公场景占比 43%' },
    ],
    visual: {
      primary: '#ffb7b2',
      secondary: '#9b6856',
      accent: '#ffe8dc',
      motif: 'peach',
    },
    marketingPrototype: {
      slogan: '桃气轻醒，清醒不紧绷',
      xiaohongshuTitles: [
        '下午三点不靠猛咖啡，白桃乌龙轻醒刚刚好',
        '怕心慌星人找到了：有茶香的温和清醒气泡',
        '开会前来一口桃气，脑子上线但人不紧绷',
      ],
      packagingDirection: '柔雾白桃粉叠加深焙茶褐，用半透明桃瓣与细线气泡营造克制的东方轻盈感。',
      packagingDetails: ['主色：雾桃粉', '图形：桃瓣与乌龙茶线', '工艺：半透明局部光膜'],
      script15Seconds: [
        { time: '0–3s', line: '下午三点，光标停住，主角揉眼睛。' },
        { time: '3–8s', line: '拉开白桃乌龙气泡茶，桃瓣与茶香线条展开。' },
        { time: '8–12s', line: '屏幕任务顺畅推进，人物神态轻松。' },
        { time: '12–15s', line: '产品定格：桃气轻醒，清醒不紧绷。' },
      ],
      scenarioTalkTracks: [
        { scenario: '办公室下午茶', line: '茶香把状态拉回来，低因轻醒不抢走今晚睡意。' },
        { scenario: '会议开始前', line: '给脑子一点桃气，清醒上线但不紧绷。' },
        { scenario: '夜间学习', line: '想再专注一会儿，又不想被猛咖啡推着走。' },
      ],
    },
  },
  {
    id: 'candidate-lychee-mint',
    name: '荔枝薄荷冰感气泡水',
    code: 'C03 / LYCHEE MINT',
    audience: '追求强口感与新鲜体验的 Z 世代',
    scenario: '夏日逛街、火锅佐餐、朋友聚会',
    flavor: '荔枝甜香 × 薄荷冰感 × 强劲气泡',
    functionalBenefit: '0 脂肪、低糖配方、瞬时清凉口感',
    emotionalValue: '冰感直达，给情绪快速降温',
    suggestedPrice: '¥5.0 / 480ml',
    channels: ['便利店', '餐饮渠道', '潮流零售', '即时零售'],
    keywords: ['荔枝薄荷', '冰感气泡', '火锅搭子'],
    risks: ['薄荷冰感强度可能造成接受度分化', '荔枝甜香与低糖感知需要进一步平衡'],
    trendEvidence: [
      { trendId: 'trend-tea-fizz', label: '气泡强口感', signal: '社交分享场景占比 12%' },
      { trendId: 'trend-oriental-aroma', label: '东方香气风味', signal: '风味内容周增长 +23%' },
    ],
    visual: {
      primary: '#9df2df',
      secondary: '#df6f87',
      accent: '#e8fff9',
      motif: 'lychee',
    },
    marketingPrototype: {
      slogan: '荔刻降温，冰爽冒泡',
      xiaohongshuTitles: [
        '火锅局的新搭子！荔枝甜香下一秒薄荷降温',
        '38℃逛街续命水，荔枝薄荷真的会降情绪温度',
        '气泡要够劲才快乐，这瓶荔枝冰感太上头',
      ],
      packagingDirection: '冰川薄荷绿与荔枝红撞色，以切片果肉、冰晶和高密度气泡制造强烈货架记忆。',
      packagingDetails: ['主色：冰川薄荷绿', '撞色：荔枝果肉红', '图形：冰晶爆破气泡'],
      script15Seconds: [
        { time: '0–3s', line: '火锅热气升腾，主角扇风寻找降温。' },
        { time: '3–8s', line: '开瓶瞬间，荔枝与薄荷冰晶炸开。' },
        { time: '8–12s', line: '冰感波纹扫过画面，朋友们举瓶碰杯。' },
        { time: '12–15s', line: '产品定格：荔刻降温，冰爽冒泡。' },
      ],
      scenarioTalkTracks: [
        { scenario: '火锅佐餐', line: '荔枝先甜香，薄荷再降温，下一口继续涮。' },
        { scenario: '夏日逛街', line: '给身体和情绪一起按下冰爽键。' },
        { scenario: '朋友聚会', line: '强气泡碰杯，今晚的快乐要冰一点。' },
      ],
    },
  },
]

export function getCandidateById(candidates: CandidateProduct[], candidateId: string) {
  return candidates.find((candidate) => candidate.id === candidateId) ?? candidates[0]
}

export function rankCandidatesByTrend(candidates: CandidateProduct[], trendId: string) {
  return candidates
    .map((candidate, index) => ({
      candidate,
      index,
      directlyMatches: candidate.trendEvidence.some((evidence) => evidence.trendId === trendId),
    }))
    .sort((left, right) => Number(right.directlyMatches) - Number(left.directlyMatches) || left.index - right.index)
    .map(({ candidate }) => candidate)
}

export function getRecommendedCandidateIdForTrend(
  candidates: CandidateProduct[],
  trendId: string,
  fallbackCandidateId: string,
) {
  return candidates.find((candidate) =>
    candidate.trendEvidence.some((evidence) => evidence.trendId === trendId),
  )?.id ?? fallbackCandidateId
}
