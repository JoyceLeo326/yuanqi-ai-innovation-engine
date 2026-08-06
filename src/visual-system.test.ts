import { describe, expect, it } from 'vitest'

import indexHtml from '../index.html?raw'
import brandMarks from './components/BrandMarks.tsx?raw'
import climateJourney from './features/climate/ClimateJourney.tsx?raw'
import conceptWorkspace from './features/concepts/ProductConcept.tsx?raw'
import productVisual from './features/concepts/ProductVisual.tsx?raw'
import juryWorkspace from './features/jury/AiJury.tsx?raw'
import marketingWorkspace from './features/marketing/MarketingWorkshop.tsx?raw'
import overviewWorkspace from './features/overview/OverviewDashboard.tsx?raw'
import trendWorkspace from './features/trends/TrendInsights.tsx?raw'
import validationWorkspace from './features/validation/FirstRoundValidation.tsx?raw'
import visualChapterGallery from './features/gallery/VisualChapterGallery.tsx?raw'
import css from './styles.css?raw'

const normalizedCss = css.replace(/\r\n/g, '\n')

describe('visual system delivery contracts', () => {
  it('publishes stable competition metadata and the production concept image for link previews', () => {
    expect(indexHtml).toContain('<title>轻气候｜把今天调成一瓶饮料</title>')
    expect(indexHtml).toMatch(/<meta name="description" content="[^"]+" \/>/)
    expect(indexHtml).toContain('<meta name="theme-color" content="#07120f" />')
    expect(indexHtml).toContain('<meta property="og:type" content="website" />')
    expect(indexHtml).toContain('<meta property="og:title" content="轻气候 · 三种生活里的天气" />')
    expect(indexHtml).toMatch(/<meta property="og:description" content="[^"]+" \/>/)
    expect(indexHtml).toContain(
      '<meta property="og:image" content="https://yuanqi-ai-innovation-engine.vercel.app/light-climate-atlas-v2.webp" />',
    )
    expect(indexHtml).toContain(
      '<link rel="canonical" href="https://yuanqi-ai-innovation-engine.vercel.app" />',
    )
    expect(indexHtml).not.toContain('竞赛概念')
    expect(indexHtml).not.toContain('非官方发布')
  })

  it('defines shared typography, spacing, surface, border, shadow, status, and touch tokens', () => {
    for (const token of [
      '--font-sans',
      '--font-size-data: 0.75rem',
      '--font-size-body: 0.875rem',
      '--font-size-title',
      '--font-weight-medium',
      '--line-height-body',
      '--space-1',
      '--space-6',
      '--border-subtle',
      '--shadow-panel',
      '--color-success',
      '--color-warning',
      '--color-danger',
      '--touch-target: 44px',
    ]) {
      expect(css).toContain(token)
    }
  })

  it('codifies keyboard, reduced-motion, readable data tables, and four responsive breakpoints', () => {
    expect(css).toContain(':focus-visible')
    expect(css).toContain('@media (prefers-reduced-motion: reduce)')
    for (const breakpoint of ['1280px', '1024px', '768px', '390px']) {
      expect(css).toContain(`@media (max-width: ${breakpoint})`)
    }
    expect(css).toMatch(/\.bitable-row > \*[\s\S]*?font-size:\s*var\(--font-size-data\)/)
    expect(css).toMatch(/\.matrix-row > \*[\s\S]*?font-size:\s*var\(--font-size-data\)/)
    expect(css).toMatch(/\.sidebar[\s\S]*?overflow-x:\s*auto/)
    expect(css).toMatch(/button[\s\S]*?min-height:\s*var\(--touch-target\)/)
  })

  it('keeps the narrow-screen navigation, delivery CTA, and chapter close control at least 44px', () => {
    expect(normalizedCss).toContain(`.nav-item,
.complete-case-card button {
  min-height: var(--touch-target);
}`)
    expect(normalizedCss).toContain(`.visual-chapter-page__topbar button {
  min-width: var(--touch-target);
  min-height: var(--touch-target);
}`)
  })

  it('keeps the climate art, motion, official parent brand, and stacked family logo responsive', () => {
    expect(climateJourney).toContain('/light-climate-atlas-v2.webp')
    expect(climateJourney).toContain('GenkiForestOfficialMark')
    expect(climateJourney).toContain('LightClimateMark')
    expect(brandMarks).toContain('元气森林')
    expect(brandMarks).toContain('light-climate-mark__light')
    expect(conceptWorkspace).toContain('light-climate-multipack.webp')
    expect(css).toContain('.climate-art-stage')
    expect(css).toContain('@keyframes climate-product-float')
    expect(css).toContain('@keyframes climate-rain-fall')
    expect(css).toMatch(/@media \(max-width: 820px\)[\s\S]*?\.climate-art-stage/)
    expect(css).toMatch(/@media \(max-width: 390px\)[\s\S]*?\.climate-art-stage/)
  })

  it('uses a dedicated airy light glyph on every bottle without moving the climate signature', () => {
    expect(productVisual).toContain('ProductLightClimateLockup')
    expect(productVisual).toContain('className="product-light-glyph"')
    expect(productVisual).toContain('className="light-climate-mark__climate">气候</strong>')
    expect(productVisual).not.toContain('<LightClimateMark className="product-family-lockup"')
    expect(css).toContain('.product-light-glyph__breeze')
  })

  it('keeps all nine story scenes distinct and hides the obsolete lychee bottle below the live product layer', () => {
    const storySources = [...marketingWorkspace.matchAll(/src: '([^']+)'/g)].map((match) => match[1])

    expect(storySources).toHaveLength(9)
    expect(new Set(storySources).size).toBe(9)
    expect(css).toContain(
      '.story-stage-picker button:nth-child(3):has(.product-visual[data-product="lychee"]) > img',
    )
    expect(css).toMatch(/data-product="lychee"[\s\S]*?clip-path:\s*inset\(0 0 47% 0\)/)
  })

  it('keeps the friend-share photo complete and limits the dark support to the copy area', () => {
    const shareImageRule = css.match(/\.package-share-stage > img\s*\{([^}]*)\}/)?.[1] ?? ''
    const shareOverlayRules = [...css.matchAll(/\.package-share-stage::after\s*\{([^}]*)\}/g)]
    const shareOverlayRule = shareOverlayRules.find((rule) => rule[1].includes('width: min(54%, 36rem)'))?.[1] ?? ''

    expect(shareImageRule).not.toContain('clip-path')
    expect(shareImageRule).not.toContain('mask-image')
    expect(shareOverlayRule).toContain('inset: auto auto 14% 3%')
    expect(shareOverlayRule).toContain('width: min(54%, 36rem)')
    expect(shareOverlayRule).toContain('pointer-events: none')
  })

  it('uses human, conversational language when inviting people to leave feedback', () => {
    expect(visualChapterGallery).toContain('你说完，我们就接着改')
    expect(visualChapterGallery).not.toContain('每一次反馈，都有人接住')
  })

  it('leads with friendly story language while keeping AI and human evidence separate', () => {
    expect(climateJourney).toContain('把今天的状态，调成一瓶饮料')
    expect(climateJourney).toContain('七月的城市晒得发亮')
    expect(overviewWorkspace).toContain('想看看这段体验是怎么做出来的？')
    expect(overviewWorkspace).toContain('你只管感受故事，繁琐的事交给它们')

    const workspaceSources = [
      overviewWorkspace,
      trendWorkspace,
      conceptWorkspace,
      marketingWorkspace,
      juryWorkspace,
      validationWorkspace,
    ].join('\n')

    for (const demoOnlyLabel of [
      'COMPETITION DEMO',
      'DEMO CONTROL',
      'DEMO SIGNAL LAB',
      'DEMO CONCEPT LAB',
      'DEMO CREATIVE LAB',
      'DEMO JURY LAB',
      'HUMAN QUICK TEST DEMO',
      'DEMO HUMAN SAMPLE RESULT',
      'DETERMINISTIC DEMO',
    ]) {
      expect(workspaceSources).not.toContain(demoOnlyLabel)
    }

    expect(workspaceSources).toContain('这里的市场数字，都能点回原文')
    expect(workspaceSources).toContain('AI 角色模拟')
    expect(workspaceSources).toContain('这里还在等第一份真人反馈')
    expect(workspaceSources).not.toMatch(/48 人|240 人|固定体验结果/)
  })
})
