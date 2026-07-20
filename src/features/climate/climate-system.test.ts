import { describe, expect, it } from 'vitest'

import { demoCandidates } from '../concepts/demo-candidates'
import { demoTrends } from '../trends/demo-trends'
import {
  climateProfiles,
  getClimateProfileByCandidateIdOrDefault,
  getClimateProfileByIdOrDefault,
  getClimateSoundRecipe,
} from './climate-system'

describe('light climate system', () => {
  it('maps the three product concepts to three distinct sensory climates', () => {
    expect(climateProfiles).toHaveLength(3)
    expect(new Set(climateProfiles.map((profile) => profile.id))).toHaveLength(3)
    expect(new Set(climateProfiles.map((profile) => profile.candidateId))).toHaveLength(3)
    expect(new Set(climateProfiles.map((profile) => profile.trendId))).toHaveLength(3)

    expect(getClimateProfileByCandidateIdOrDefault('candidate-plum-salt')).toMatchObject({
      id: 'sunlit-breeze',
      name: '烈日转清风',
      candidateId: 'candidate-plum-salt',
      trendId: 'trend-daily-electrolyte',
    })
    expect(getClimateProfileByCandidateIdOrDefault('candidate-peach-oolong').name).toBe('桃雾微晴')
    expect(getClimateProfileByCandidateIdOrDefault('candidate-lychee-mint').name).toBe('冰感骤雨')

    const candidateIds = new Set(demoCandidates.map((candidate) => candidate.id))
    const trendIds = new Set(demoTrends.map((trend) => trend.id))
    expect(climateProfiles.every((profile) => candidateIds.has(profile.candidateId))).toBe(true)
    expect(climateProfiles.every((profile) => trendIds.has(profile.trendId))).toBe(true)
  })

  it('keeps every climate story visual, short, and grounded as a sensory metaphor', () => {
    for (const profile of climateProfiles) {
      expect(profile.storyFrames.map((frame) => frame.stage)).toEqual(['环境张力', '开罐转场', '情绪落点'])
      expect(profile.storyFrames).toHaveLength(3)
      expect(profile.storyFrames.every((frame) => frame.line.length <= 24)).toBe(true)
      expect(profile.response.length).toBeLessThanOrEqual(28)
      expect(profile.disclaimer).toBe('感官气候演示 · 非实时天气')
      expect(profile.sensoryTemperature.unit).toBe('°C')
      expect(profile.sensoryTemperature.qualifier).toBe('感官体感')
      expect(profile.palette.primary).toMatch(/^#[0-9a-f]{6}$/i)
      expect(profile.palette.secondary).toMatch(/^#[0-9a-f]{6}$/i)
      expect(profile.palette.glow).toMatch(/^#[0-9a-f]{6}$/i)

      for (const score of Object.values(profile.metrics)) {
        expect(score).toBeGreaterThanOrEqual(0)
        expect(score).toBeLessThanOrEqual(100)
      }
    }
  })

  it('provides deterministic sound recipes without external audio URLs', () => {
    expect(getClimateSoundRecipe('sunlit-breeze')).toEqual({
      ambient: 'air',
      accent: 'fizz',
      durationMs: 1450,
      label: '清风与细密气泡',
    })
    expect(getClimateSoundRecipe('peach-haze').accent).toBe('chime')
    expect(getClimateSoundRecipe('ice-shower').accent).toBe('droplet')
    expect(JSON.stringify(climateProfiles)).not.toMatch(/https?:\/\//)
  })

  it('falls back to the lead climate for unknown ids', () => {
    expect(getClimateProfileByIdOrDefault('unknown')).toBe(climateProfiles[0])
    expect(getClimateProfileByCandidateIdOrDefault('unknown')).toBe(climateProfiles[0])
  })
})
