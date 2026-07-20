import { describe, expect, it } from 'vitest'

import indexHtml from '../index.html?raw'
import conceptWorkspace from './features/concepts/ProductConcept.tsx?raw'
import juryWorkspace from './features/jury/AiJury.tsx?raw'
import marketingWorkspace from './features/marketing/MarketingWorkshop.tsx?raw'
import overviewWorkspace from './features/overview/OverviewDashboard.tsx?raw'
import trendWorkspace from './features/trends/TrendInsights.tsx?raw'
import validationWorkspace from './features/validation/FirstRoundValidation.tsx?raw'
import css from './styles.css?raw'

describe('visual system delivery contracts', () => {
  it('publishes stable competition metadata and the production concept image for link previews', () => {
    expect(indexHtml).toContain('<title>元气森林 AI 饮品创新引擎｜新品闭环决策系统</title>')
    expect(indexHtml).toMatch(/<meta name="description" content="[^"]+" \/>/)
    expect(indexHtml).toContain('<meta name="theme-color" content="#07120f" />')
    expect(indexHtml).toContain('<meta property="og:type" content="website" />')
    expect(indexHtml).toContain('<meta property="og:title" content="元气森林 AI 饮品创新引擎" />')
    expect(indexHtml).toMatch(/<meta property="og:description" content="[^"]+" \/>/)
    expect(indexHtml).toContain(
      '<meta property="og:image" content="https://yuanqi-ai-innovation-engine.vercel.app/concept-drinks-hero.webp" />',
    )
    expect(indexHtml).toContain(
      '<link rel="canonical" href="https://yuanqi-ai-innovation-engine.vercel.app" />',
    )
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

  it('keeps the HTML concept-brand layer on a safe visual rail at jury and phone widths', () => {
    expect(css).toMatch(/\.overview-brand-system\s*\{[\s\S]*?position:\s*absolute[\s\S]*?max-width:/)
    expect(css).toMatch(/\.concept-brand-system\s*\{[\s\S]*?display:\s*grid/)
    expect(css).toMatch(/@media \(max-width: 1280px\)[\s\S]*?\.overview-brand-system\s*\{/)
    expect(css).toMatch(/@media \(max-width: 390px\)[\s\S]*?\.overview-brand-system\s*\{/)
  })

  it('presents a complete competition edition while keeping simulated outputs explicit', () => {
    expect(overviewWorkspace).toContain('COMPETITION EDITION / END-TO-END DECISION OS')
    expect(overviewWorkspace).toContain('FLOW CONTROL')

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

    expect(workspaceSources).toContain('SIMULATED DATA')
    expect(workspaceSources).toContain('AI SIMULATION')
    expect(workspaceSources).toContain('FIXED SAMPLE · NOT LIVE RESEARCH')
  })
})
