import { describe, expect, it } from 'vitest'

import { joinAssetBase } from './assets'

describe('joinAssetBase', () => {
  it('keeps assets inside both a root deployment and a nested static mirror', () => {
    expect(joinAssetBase('/stories/qingmei.webp', '/')).toBe('/stories/qingmei.webp')
    expect(joinAssetBase('/stories/qingmei.webp', './')).toBe('./stories/qingmei.webp')
    expect(joinAssetBase('/stories/qingmei.webp', '/liujiarui-product-lab/mirrors/yuanqi-ai-innovation-engine/'))
      .toBe('/liujiarui-product-lab/mirrors/yuanqi-ai-innovation-engine/stories/qingmei.webp')
  })
})
