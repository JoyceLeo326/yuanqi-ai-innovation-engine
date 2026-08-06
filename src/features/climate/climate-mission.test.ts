import { describe, expect, it } from 'vitest'

import { buildClimateMissionMarkdown, createClimateMission } from './climate-mission'

describe('climate mission', () => {
  it('turns a specific person, moment and tension into a complete decision story', () => {
    const mission = createClimateMission({
      name: '林澈',
      scene: 'morning-commute',
      priority: 'recover',
      company: 'solo',
    })

    expect(mission.recommendedProfileId).toBe('sunlit-breeze')
    expect(mission.recommendedCandidateId).toBe('candidate-plum-salt')
    expect(mission.story).toContain('林澈')
    expect(mission.story).toContain('07:48')
    expect(mission.conflict).toContain('口干发热')
    expect(mission.tradeoff).not.toBe('')
    expect(mission.choice).toContain('青梅')
    expect(mission.outcome).not.toBe('')
    expect(mission.reviewPrompt).not.toBe('')
  })

  it('lets scene, priority and company change the winning product rather than decorate copy', () => {
    const commute = createClimateMission({ scene: 'morning-commute', priority: 'recover', company: 'solo' })
    const focus = createClimateMission({ scene: 'morning-commute', priority: 'focus', company: 'solo' })
    const gathering = createClimateMission({ scene: 'night-gathering', priority: 'cool-down', company: 'friends' })

    expect(commute.recommendedProfileId).toBe('sunlit-breeze')
    expect(focus.recommendedProfileId).toBe('peach-haze')
    expect(gathering.recommendedProfileId).toBe('ice-shower')
    expect(new Set([commute.choice, focus.choice, gathering.choice]).size).toBe(3)
  })

  it('exports the same decision, result and review loop shown in the interface', () => {
    const markdown = buildClimateMissionMarkdown({
      name: '林澈',
      scene: 'afternoon-focus',
      priority: 'focus',
      company: 'teammates',
    })

    expect(markdown).toContain('# 轻气候 · 今日饮用决策卡')
    expect(markdown).toContain('林澈')
    expect(markdown).toContain('白桃乌龙')
    expect(markdown).toContain('选择与取舍')
    expect(markdown).toContain('喝后复盘')
  })

  it('turns structured feedback into a different next-round order and reason', () => {
    const firstRound = createClimateMission({ scene: 'morning-commute', priority: 'recover', company: 'solo' })
    const secondRound = createClimateMission(
      { scene: 'morning-commute', priority: 'recover', company: 'solo' },
      ['too-salty'],
    )

    expect(firstRound.recommendedProfileId).toBe('sunlit-breeze')
    expect(secondRound.recommendedProfileId).toBe('peach-haze')
    expect(secondRound.candidates[0].reason).toContain('上一轮')
    expect(secondRound.candidates.map((candidate) => candidate.fit)).not.toEqual(
      firstRound.candidates.map((candidate) => candidate.fit),
    )
  })

  it('exports the human-confirmed route rather than silently replacing it with the recommendation', () => {
    const markdown = buildClimateMissionMarkdown(
      { name: '林澈', scene: 'morning-commute', priority: 'recover', company: 'solo' },
      'ice-shower',
      ['needs-sharing'],
    )

    expect(markdown).toContain('人工确认：荔枝薄荷冰感气泡水')
    expect(markdown).toContain('三条候选，同尺比较')
    expect(markdown).toContain('已进入下一轮的反馈')
  })

  it('normalizes invalid or empty values to a usable default', () => {
    const mission = createClimateMission({ name: '   ', scene: 'other' as never, priority: null as never })

    expect(mission.profile.name).toBe('林澈')
    expect(mission.profile.scene).toBe('morning-commute')
    expect(mission.profile.priority).toBe('recover')
    expect(mission.profile.company).toBe('solo')
  })
})
