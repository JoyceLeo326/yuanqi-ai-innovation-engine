import { existsSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import appState from './state/app-state.ts?raw'
import appShell from './App.tsx?raw'
import missionCard from './features/climate/ClimateMissionCard.tsx?raw'
import overview from './features/overview/OverviewDashboard.tsx?raw'
import styles from './styles.css?raw'
import { visualChapters } from './features/gallery/visual-chapters'

const root = process.cwd()

describe('Light Climate product v2 contract', () => {
  it('ships 24 substantial local story images with preserved source files', () => {
    expect(visualChapters).toHaveLength(24)
    for (const chapter of visualChapters) {
      const webp = join(root, 'public', chapter.image.replace(/^\//, ''))
      const source = join(root, 'docs', 'assets', 'chapters', `${chapter.id}-source.png`)
      expect(existsSync(webp), chapter.image).toBe(true)
      expect(existsSync(source), `${chapter.id} source`).toBe(true)
      expect(statSync(webp).size, chapter.image).toBeGreaterThan(30_000)
      expect(statSync(source).size, `${chapter.id} source`).toBeGreaterThan(100_000)
      expect(readFileSync(webp, 'ascii').slice(0, 4)).toBe('RIFF')
      expect(readFileSync(webp, 'ascii').slice(8, 12)).toBe('WEBP')
    }
  })

  it('requires comparison, human confirmation, a real download, and causal reranking', () => {
    for (const phrase of [
      '选择一条路线',
      '代价：',
      '确认这条路线',
      '下载今日决策卡',
      '让反馈重排下一轮',
      'new Blob',
    ]) expect(missionCard).toContain(phrase)

    expect(missionCard).toContain('disabled={!journey.confirmed}')
    expect(missionCard).toContain('round: current.round + 1')
  })

  it('contains no synthetic completed-case path or fabricated respondent batch', () => {
    expect(appState).not.toContain('createCompleteCaseState')
    expect(appState).not.toContain('sampleSize: 240')
    expect(appState).not.toContain('概念记忆 84%')
    expect(overview).not.toContain('loadCompleteCase')
  })

  it('keeps product UI concise and does not expose implementation constraints', () => {
    const userFacing = [appShell, missionCard, overview].join('\n')
    for (const banned of [
      '零成本',
      '无需登录',
      '账号稍后再说',
      '本地起步',
      '按需同步',
      '直接看完整交付',
      '完整体验',
      '评委模式',
      'MVP',
      '演示版',
    ]) expect(userFacing).not.toContain(banned)
  })

  it('codifies mobile safe areas, keyboard clearance, local fonts, and 44px controls', () => {
    expect(styles).toContain('env(safe-area-inset-bottom, 0px)')
    expect(styles).toContain('@media (max-width: 768px) and (max-height: 500px)')
    expect(styles).toContain('--touch-target: 44px')
    expect(styles).not.toMatch(/fonts\.(googleapis|gstatic)\.com/)
    expect(existsSync(join(root, 'public', 'brand', 'light-climate-symbol.svg'))).toBe(true)
    expect(existsSync(join(root, 'public', 'brand', 'light-climate-lockup.svg'))).toBe(true)
  })
})
