export type ClimateProfileId = 'sunlit-breeze' | 'peach-haze' | 'ice-shower'
export type ClimateCandidateId = 'candidate-plum-salt' | 'candidate-peach-oolong' | 'candidate-lychee-mint'
export type ClimateTrendId = 'trend-daily-electrolyte' | 'trend-low-caffeine-focus' | 'trend-oriental-aroma'

export type ClimateStoryFrame = {
  stage: '环境张力' | '开罐转场' | '情绪落点'
  title: string
  line: string
}

export type ClimateSoundRecipe = {
  ambient: 'air' | 'mist' | 'rain'
  accent: 'fizz' | 'chime' | 'droplet'
  durationMs: number
  label: string
}

export type ClimateProfile = {
  id: ClimateProfileId
  candidateId: ClimateCandidateId
  trendId: ClimateTrendId
  name: string
  englishName: string
  moment: string
  moodPrompt: string
  moodResult: string
  response: string
  sensoryTemperature: {
    value: number
    unit: '°C'
    qualifier: '感官体感'
  }
  tasteFormula: string
  icon: 'sun' | 'cloud' | 'rain'
  palette: Readonly<{
    primary: string
    secondary: string
    glow: string
  }>
  metrics: Readonly<{
    清爽感: number
    气泡感: number
    情绪转场: number
  }>
  sound: ClimateSoundRecipe
  storyVisual: Readonly<{
    src: string
    alt: string
    title: string
    synopsis: string
  }>
  storyFrames: readonly ClimateStoryFrame[]
}

export const climateProfiles = [
  {
    id: 'sunlit-breeze',
    candidateId: 'candidate-plum-salt',
    trendId: 'trend-daily-electrolyte',
    name: '烈日转清风',
    englishName: 'SUNLIT BREEZE',
    moment: '暴晒通勤',
    moodPrompt: '好热，想透口气',
    moodResult: '从燥热，回到清醒',
    response: '酸香像一阵风，把燥热轻轻切开。',
    sensoryTemperature: { value: 18, unit: '°C', qualifier: '感官体感' },
    tasteFormula: '青梅酸香 × 海盐回甘 × 细气泡',
    icon: 'sun',
    palette: { primary: '#d3f25a', secondary: '#5da86e', glow: '#f0ff9f' },
    metrics: { 清爽感: 94, 气泡感: 78, 情绪转场: 91 },
    sound: { ambient: 'air', accent: 'fizz', durationMs: 1450, label: '清风与细密气泡' },
    storyVisual: {
      src: '/stories/qingmei-commute.webp',
      alt: '晴风青梅的盛夏通勤故事场景',
      title: '风从地铁口追上来',
      synopsis: '鞋底还留着路面的热，青梅的酸香已经顺着开瓶声，先一步钻进树荫。',
    },
    storyFrames: [
      { stage: '环境张力', title: '热浪压近', line: '鞋底发烫，城市像慢了一拍。' },
      { stage: '开罐转场', title: '青梅起风', line: '酸香、盐晶与气泡同时醒来。' },
      { stage: '情绪落点', title: '清醒上线', line: '燥热退后，身体重新变轻。' },
    ],
  },
  {
    id: 'peach-haze',
    candidateId: 'candidate-peach-oolong',
    trendId: 'trend-low-caffeine-focus',
    name: '桃雾微晴',
    englishName: 'PEACH HAZE',
    moment: '午后低气压',
    moodPrompt: '脑子像蒙了层雾',
    moodResult: '从迟钝，回到从容',
    response: '桃香透过茶雾，让思绪慢慢放晴。',
    sensoryTemperature: { value: 22, unit: '°C', qualifier: '感官体感' },
    tasteFormula: '白桃清甜 × 乌龙焙香 × 轻气泡',
    icon: 'cloud',
    palette: { primary: '#ff9f96', secondary: '#c88b6f', glow: '#ffe1cf' },
    metrics: { 清爽感: 82, 气泡感: 62, 情绪转场: 88 },
    sound: { ambient: 'mist', accent: 'chime', durationMs: 1720, label: '柔雾与轻醒铃音' },
    storyVisual: {
      src: '/stories/peach-afternoon.webp',
      alt: '桃雾微晴的午后工作故事场景',
      title: '下午三点，雾散了一点',
      synopsis: '光标停了很久。桃香先轻轻碰到鼻尖，乌龙茶的焙香把思绪一页页翻回来。',
    },
    storyFrames: [
      { stage: '环境张力', title: '午后起雾', line: '光标停住，思绪陷进柔软云层。' },
      { stage: '开罐转场', title: '茶光穿透', line: '桃香升起，乌龙把雾轻轻拨开。' },
      { stage: '情绪落点', title: '微晴继续', line: '清醒回来，但人仍然松弛。' },
    ],
  },
  {
    id: 'ice-shower',
    candidateId: 'candidate-lychee-mint',
    trendId: 'trend-oriental-aroma',
    name: '冰感骤雨',
    englishName: 'MINT SHOWER',
    moment: '热闹升温',
    moodPrompt: '快乐也想降降温',
    moodResult: '从沸腾，回到通透',
    response: '荔枝先甜，薄荷雨随后把情绪降温。',
    sensoryTemperature: { value: 12, unit: '°C', qualifier: '感官体感' },
    tasteFormula: '荔枝甜香 × 薄荷冰感 × 强气泡',
    icon: 'rain',
    palette: { primary: '#67e4d0', secondary: '#df6f87', glow: '#c4fff4' },
    metrics: { 清爽感: 97, 气泡感: 91, 情绪转场: 95 },
    sound: { ambient: 'rain', accent: 'droplet', durationMs: 1320, label: '冷雨与冰晶脆响' },
    storyVisual: {
      src: '/stories/lychee-hotpot.webp',
      alt: '冰雨荔枝的夜晚火锅故事场景',
      title: '火锅正沸，冰雨刚好落下',
      synopsis: '热气和笑声一起冲高。荔枝甜香刚到，薄荷的冷雨就让下一口重新变得清亮。',
    },
    storyFrames: [
      { stage: '环境张力', title: '热闹升温', line: '火锅冒泡，笑声和热气一起上扬。' },
      { stage: '开罐转场', title: '冷锋抵达', line: '荔枝甜香后，薄荷冰雨落下。' },
      { stage: '情绪落点', title: '冰爽碰杯', line: '温度降下，快乐反而更响亮。' },
    ],
  },
] as const satisfies readonly ClimateProfile[]

export function getClimateProfileByIdOrDefault(profileId: string): ClimateProfile {
  return climateProfiles.find((profile) => profile.id === profileId) ?? climateProfiles[0]
}

export function getClimateProfileByCandidateIdOrDefault(candidateId: string): ClimateProfile {
  return climateProfiles.find((profile) => profile.candidateId === candidateId) ?? climateProfiles[0]
}

export function getClimateSoundRecipe(profileId: string) {
  return getClimateProfileByIdOrDefault(profileId).sound
}
