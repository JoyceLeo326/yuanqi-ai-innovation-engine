import { describe, expect, it } from 'vitest'

import { publicMarketFacts, VERIFIED_RESEARCH_DATE, verifiedSources } from './verified-sources'

describe('verifiedSources', () => {
  it('keeps the authoritative research pack complete, dated, and traceable', () => {
    expect(VERIFIED_RESEARCH_DATE).toBe('2026-07-21')
    expect(verifiedSources.length).toBeGreaterThanOrEqual(9)

    expect(verifiedSources.map((source) => source.title)).toEqual(
      expect.arrayContaining([
        '2025 解构中国饮料行业增长新势能',
        '2025大食饮行业消费者心智及决策链路研究白皮书',
        '即时零售品牌“美团闪购”正式发布',
        '旗下产品—元气森林',
        '工厂介绍—元气森林',
        '健康中国行动（2019—2030年）',
        '国家卫健委关于推动无糖食品行业发展提案的答复',
        '市场监管总局关于开展网络食品销售虚假宣传专项整治行动的通知',
        'GB 28050-2025《预包装食品营养标签通则》问答',
      ]),
    )

    verifiedSources.forEach((source) => {
      expect(source.url).toMatch(/^https:\/\//)
      expect(source.publishedOrAccessed).toContain('访问 2026-07-21')
      expect(source.supports.length).toBeGreaterThan(20)
      expect(source.useBoundary.length).toBeGreaterThan(10)
      expect(['市场', '品牌', '法规']).toContain(source.category)
    })
  })

  it('publishes only traceable real-number cards on the market overview', () => {
    expect(publicMarketFacts.map((fact) => fact.value)).toEqual(['90%+', '双位数', '182%', '71%', '65%', '26%'])
    publicMarketFacts.forEach((fact) => {
      expect(fact.sourceUrl).toMatch(/^https:\/\//)
      expect(fact.detail.length).toBeGreaterThan(20)
      expect(fact.sourceTitle).toContain('尼尔森IQ')
    })
  })
})
