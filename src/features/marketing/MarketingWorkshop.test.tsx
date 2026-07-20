import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { AppStateProvider, useAppState } from '../../state/AppStateContext'
import { MarketingWorkshop } from './MarketingWorkshop'
import { playClimateTransition } from '../climate/climate-audio'

vi.mock('../climate/climate-audio', () => ({ playClimateTransition: vi.fn().mockResolvedValue(undefined) }))

function MarketingHarness() {
  const { lightMarketingPrototype, selectedCandidateId } = useAppState()
  return (
    <>
      <MarketingWorkshop />
      <output data-testid="marketing-state">{selectedCandidateId}:{lightMarketingPrototype.status}</output>
    </>
  )
}

function renderMarketing() {
  return render(<AppStateProvider><MarketingHarness /></AppStateProvider>)
}

describe('MarketingWorkshop', () => {
  it('opens as an image-led three-scene story instead of a wall of asset descriptions', () => {
    renderMarketing()

    expect(screen.getByRole('heading', { name: '这瓶，会在哪个时刻被记住？' })).toBeInTheDocument()
    const stagePicker = screen.getByRole('group', { name: '故事的三个画面' })
    for (const scene of ['热浪里的第一眼', '打开以后的一口', '想发给朋友的瞬间']) {
      expect(within(stagePicker).getByRole('button', { name: scene })).toBeInTheDocument()
    }
    expect(screen.getByRole('img', { name: '晴风青梅故事主画面' })).toHaveAttribute('src', '/stories/qingmei-commute.webp')
    expect(screen.getByRole('img', { name: '青梅盐气泡轻补水完整瓶身概念设计' })).toBeInTheDocument()
    expect(screen.queryByText('演示数据')).not.toBeInTheDocument()
  })

  it('moves between genuinely different generated scenes and keeps sound opt-in', async () => {
    const user = userEvent.setup()
    renderMarketing()

    await user.click(screen.getByRole('button', { name: '打开以后的一口' }))
    expect(screen.getByRole('img', { name: '青梅盐气的原料气泡微距' })).toHaveAttribute('src', '/details/qingmei-macro.webp')
    expect(screen.getByText('盐晶闪一下，细气泡把酸香推近。')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: '听听这一幕' }))
    expect(playClimateTransition).toHaveBeenCalledWith('sunlit-breeze')
  })

  it('switches the complete story kit when another flavour is chosen', async () => {
    const user = userEvent.setup()
    renderMarketing()

    await user.click(screen.getByRole('button', { name: '换成桃雾微晴' }))
    expect(screen.getByTestId('marketing-state')).toHaveTextContent('candidate-peach-oolong:draft')
    expect(screen.getByRole('img', { name: '桃雾微晴故事主画面' })).toHaveAttribute('src', '/stories/peach-afternoon.webp')
    expect(screen.getByText('下午三点，雾散了一点')).toBeInTheDocument()
  })

  it('keeps the gentle story action connected to the shared workflow', async () => {
    const user = userEvent.setup()
    renderMarketing()

    await user.click(screen.getByRole('button', { name: '把这段故事收好' }))
    expect(screen.getByTestId('marketing-state')).toHaveTextContent('candidate-plum-salt:generated')
    await user.click(screen.getByRole('button', { name: '就用这版' }))
    expect(screen.getByTestId('marketing-state')).toHaveTextContent('candidate-plum-salt:confirmed')
  })
})
