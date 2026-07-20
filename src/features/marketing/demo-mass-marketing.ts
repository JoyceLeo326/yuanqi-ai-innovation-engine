import type { CandidateProduct } from '../concepts/demo-candidates'

export type VideoStoryboard = {
  platform: '抖音' | '小红书'
  duration: '15 秒' | '20 秒'
  objective: string
  shots: Array<{ time: string; visual: string; audio: string; overlay: string }>
}

export type MassMarketingPackage = {
  id: string
  candidateId: string
  version: 'V1.0'
  provenance: 'demo'
  generatedFrom: {
    candidateCode: string
    slogan: string
    audience: string
    scenario: string
  }
  videoStoryboards: VideoStoryboard[]
  posterCopy: { headline: string; subhead: string; proof: string; cta: string }
  detailPageSections: Array<{ order: number; title: string; content: string }>
  packagingCopy: { front: string[]; back: string[] }
  channelTalkTracks: Array<{ channel: string; role: string; script: string }>
  contentMatrix: Array<{ audience: string; scene: string; content: string; format: string; cta: string }>
}

export function getMassMarketingPackage(candidate: CandidateProduct): MassMarketingPackage {
  const [primaryChannel, secondaryChannel, thirdChannel] = candidate.channels
  const [primaryScene, secondaryScene, thirdScene] = candidate.scenario.split('、')

  return {
    id: `mass-package-${candidate.id}-v1-0`,
    candidateId: candidate.id,
    version: 'V1.0',
    provenance: 'demo',
    generatedFrom: {
      candidateCode: candidate.code,
      slogan: candidate.marketingPrototype.slogan,
      audience: candidate.audience,
      scenario: candidate.scenario,
    },
    videoStoryboards: [
      {
        platform: '抖音',
        duration: '15 秒',
        objective: `用强节奏演示${primaryScene ?? candidate.scenario}中的即时体验`,
        shots: candidate.marketingPrototype.script15Seconds.map((beat, index) => ({
          time: beat.time,
          visual: beat.line,
          audio: index === 0 ? `${candidate.flavor}的环境音切入` : index === 3 ? candidate.marketingPrototype.slogan : '开罐气泡与轻快鼓点',
          overlay: index === 3 ? `${candidate.suggestedPrice}｜现在尝鲜` : candidate.keywords[index % candidate.keywords.length],
        })),
      },
      {
        platform: '小红书',
        duration: '20 秒',
        objective: `以真实口吻解释为什么${candidate.audience}会选择这款饮品`,
        shots: [
          { time: '0–4s', visual: `${primaryScene ?? '目标场景'}桌面或随身包开场，产品自然入镜。`, audio: `“${candidate.marketingPrototype.xiaohongshuTitles[0]}”`, overlay: '#真实饮用场景' },
          { time: '4–10s', visual: '近景展示包装、开盖气泡与杯中颜色。', audio: `“第一口是${candidate.flavor}。”`, overlay: candidate.keywords.join(' · ') },
          { time: '10–16s', visual: '人物回到通勤、工作或运动节奏。', audio: `“我看中的是${candidate.functionalBenefit}。”`, overlay: '体验描述｜非功效承诺' },
          { time: '16–20s', visual: '产品与场景物件定格，保留收藏提示。', audio: `“${candidate.marketingPrototype.slogan}”`, overlay: '收藏这份新品尝鲜清单' },
        ],
      },
    ],
    posterCopy: {
      headline: candidate.marketingPrototype.slogan,
      subhead: `${candidate.flavor}，为${candidate.scenario}而来。`,
      proof: `${candidate.functionalBenefit}｜${candidate.suggestedPrice}｜${primaryChannel}首发建议`,
      cta: '冰镇更好喝 · 扫码查看完整饮用场景',
    },
    detailPageSections: [
      { order: 1, title: '首屏记忆', content: `${candidate.name} + “${candidate.marketingPrototype.slogan}” + 冰镇产品主视觉。` },
      { order: 2, title: '风味拆解', content: `${candidate.flavor}，以三段式风味动线解释入口、回甘和气泡感。` },
      { order: 3, title: '场景证据', content: `${candidate.scenario}三场景轮播，逐一对应${candidate.emotionalValue}。` },
      { order: 4, title: '配方信息', content: `${candidate.functionalBenefit}；所有成分与营养信息以最终合规标签为准。` },
      { order: 5, title: '购买决策', content: `${candidate.suggestedPrice}，推荐渠道：${candidate.channels.join('、')}。` },
    ],
    packagingCopy: {
      front: [candidate.name, candidate.marketingPrototype.slogan, candidate.functionalBenefit, '净含量 480ml｜演示包装文案'],
      back: [
        `风味说明：${candidate.flavor}。`,
        `推荐场景：${candidate.scenario}，冰镇后饮用口感更佳。`,
        `品牌短句：${candidate.emotionalValue}。`,
        '配料、营养成分、生产信息与合规声明待真实产品定稿后补充，不以本演示文案为准。',
      ],
    },
    channelTalkTracks: [
      { channel: primaryChannel, role: '店员 / 冰柜卡', script: `${candidate.marketingPrototype.scenarioTalkTracks[0]?.line} 新品建议零售价 ${candidate.suggestedPrice}。` },
      { channel: secondaryChannel, role: '导购 / 场景推荐', script: `${secondaryScene ?? primaryScene}想喝点清爽的，可以试试${candidate.name}：${candidate.flavor}。` },
      { channel: thirdChannel, role: '详情页 / 客服', script: `适合${candidate.audience}；核心体验是${candidate.emotionalValue}，具体配方信息请以商品标签为准。` },
    ],
    contentMatrix: [
      { audience: candidate.audience.split('、')[0], scene: primaryScene ?? candidate.scenario, content: candidate.marketingPrototype.scenarioTalkTracks[0]?.line ?? candidate.marketingPrototype.slogan, format: '抖音 15 秒强节奏视频', cta: `前往${primaryChannel}冰柜尝鲜` },
      { audience: candidate.audience.split('、')[1] ?? candidate.audience, scene: secondaryScene ?? candidate.scenario, content: candidate.marketingPrototype.xiaohongshuTitles[0], format: '小红书场景笔记 + 20 秒视频', cta: '收藏并分享给同场景伙伴' },
      { audience: candidate.audience, scene: thirdScene ?? candidate.scenario, content: `${candidate.functionalBenefit}，${candidate.emotionalValue}`, format: '海报 + 商品详情页', cta: `在${thirdChannel}查看组合装` },
    ],
  }
}
