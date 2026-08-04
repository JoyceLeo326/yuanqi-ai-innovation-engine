import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { AppStateProvider, useAppState } from '../../state/AppStateContext'
import { ClimateJourney } from './ClimateJourney'
import { playClimateTransition } from './climate-audio'

vi.mock('./climate-audio', () => ({
  playClimateTransition: vi.fn().mockResolvedValue(undefined),
}))

function JourneyStateProbe() {
  const { lightMarketingPrototype, selectedCandidateId, selectedTrendId } = useAppState()

  return (
    <output data-testid="journey-state">
      {selectedTrendId}:{selectedCandidateId}:{lightMarketingPrototype.status}
    </output>
  )
}

function renderJourney(onOpenJury = vi.fn()) {
  return {
    onOpenJury,
    ...render(
      <AppStateProvider>
        <ClimateJourney onOpenJury={onOpenJury} onOpenTrends={() => undefined} />
        <JourneyStateProbe />
      </AppStateProvider>,
    ),
  }
}

describe('ClimateJourney', () => {
  it('starts with a visual, novice-friendly three-climate choice instead of a dashboard wall', () => {
    renderJourney()

    expect(screen.getByRole('heading', { name: '把今天的状态，调成一瓶饮料' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: '元气森林' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: '轻气候 Light Climate' })).toBeInTheDocument()
    expect(screen.queryByText('竞赛概念 · 非官方发布 · 非上市产品')).not.toBeInTheDocument()
    expect(screen.getByRole('img', { name: '轻气候三种感官气候原创艺术图' })).toHaveAttribute(
      'src',
      '/light-climate-atlas-v2.webp',
    )
    expect(screen.getByText('好热，想透口气')).toBeInTheDocument()

    const chooser = screen.getByRole('group', { name: '选择今天的气候' })
    for (const climate of ['烈日转清风', '桃雾微晴', '冰感骤雨']) {
      expect(within(chooser).getByRole('button', { name: climate })).toBeInTheDocument()
    }
    expect(within(chooser).getByRole('button', { name: '烈日转清风' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getAllByText('青梅盐气泡轻补水').length).toBeGreaterThanOrEqual(2)
    expect(screen.getByText('AI 感官预判 · 等真人试喝')).toBeInTheDocument()
    expect(screen.queryByRole('region', { name: '三帧气候故事' })).not.toBeInTheDocument()
  })

  it('switches the product, palette, and shared decision context from one climate choice', async () => {
    const user = userEvent.setup()
    renderJourney()

    await user.click(screen.getByRole('button', { name: '桃雾微晴' }))

    expect(screen.getByTestId('climate-journey')).toHaveAttribute('data-climate', 'peach-haze')
    expect(screen.getByText('白桃乌龙轻醒气泡茶')).toBeInTheDocument()
    expect(screen.getByText('22°')).toBeInTheDocument()
    expect(screen.getByTestId('journey-state')).toHaveTextContent(
      'trend-low-caffeine-focus:candidate-peach-oolong:draft',
    )
    expect(playClimateTransition).not.toHaveBeenCalled()
  })

  it('keeps sound opt-in and synchronizes it with the selected climate transition', async () => {
    const user = userEvent.setup()
    renderJourney()

    const soundToggle = screen.getByRole('button', { name: '打开气候声景' })
    expect(soundToggle).toHaveAttribute('aria-pressed', 'false')

    await user.click(soundToggle)
    expect(playClimateTransition).toHaveBeenCalledWith('sunlit-breeze')
    expect(screen.getByRole('button', { name: '先安静一下' })).toHaveAttribute('aria-pressed', 'true')

    await user.click(screen.getByRole('button', { name: '冰感骤雨' }))
    expect(playClimateTransition).toHaveBeenLastCalledWith('ice-shower')
  })

  it('opens a cinematic three-beat story and lets people move through each beat', async () => {
    const user = userEvent.setup()
    const onOpenJury = vi.fn()
    renderJourney(onOpenJury)

    await user.click(screen.getByRole('button', { name: '让这瓶饮料讲个故事' }))

    const story = screen.getByRole('region', { name: '三帧气候故事' })
    expect(within(story).getByRole('img', { name: '晴风青梅的盛夏通勤故事场景' })).toHaveAttribute(
      'src',
      '/stories/qingmei-commute.webp',
    )
    const storyLibrary = within(story).getByRole('group', { name: '选择饮料故事' })
    for (const storyName of [
      '烈日转清风：风从地铁口追上来',
      '桃雾微晴：下午三点，雾散了一点',
      '冰感骤雨：火锅正沸，冰雨刚好落下',
    ]) {
      expect(within(storyLibrary).getByRole('button', { name: storyName })).toBeInTheDocument()
    }

    await user.click(within(storyLibrary).getByRole('button', { name: '桃雾微晴：下午三点，雾散了一点' }))
    expect(within(story).getByRole('img', { name: '桃雾微晴的午后工作故事场景' })).toHaveAttribute(
      'src',
      '/stories/peach-afternoon.webp',
    )

    const storyRail = within(story).getByRole('group', { name: '故事的三个时刻' })
    for (const stage of ['环境张力：午后起雾', '开罐转场：茶光穿透', '情绪落点：微晴继续']) {
      expect(within(storyRail).getByRole('button', { name: stage })).toBeInTheDocument()
    }
    expect(within(storyRail).getByRole('button', { name: '环境张力：午后起雾' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )

    await user.click(within(storyRail).getByRole('button', { name: '开罐转场：茶光穿透' }))
    expect(within(story).getByText('桃香升起，乌龙把雾轻轻拨开。')).toBeInTheDocument()
    expect(story).toHaveAttribute('data-active-stage', '2')
    expect(screen.getByTestId('journey-state')).toHaveTextContent('generated')

    await user.click(screen.getByRole('button', { name: '就这个故事，听听 AI 怎么说' }))
    expect(screen.getByTestId('journey-state')).toHaveTextContent('confirmed')
    expect(onOpenJury).toHaveBeenCalledTimes(1)
  })
})
