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
  it('opens as three complete image-led story chapters', () => {
    renderMarketing()

    expect(screen.getByRole('heading', { name: '这瓶，会在哪个时刻被记住？' })).toBeInTheDocument()
    const stagePicker = screen.getByRole('group', { name: '三段完整饮料故事' })
    for (const scene of ['通勤清风', '运动回气', '分享一阵风']) {
      expect(within(stagePicker).getByRole('button', { name: scene })).toBeInTheDocument()
    }
    expect(screen.getByRole('img', { name: '晴风青梅盛夏通勤故事' })).toHaveAttribute('src', '/campaign/qingmei-transit-gate.webp')
    expect(screen.getByRole('img', { name: '青梅盐气泡轻补水完整瓶身概念设计' })).toBeInTheDocument()
    expect(stagePicker.querySelectorAll('.story-card-product .product-visual')).toHaveLength(3)
    const sceneImages = Array.from(stagePicker.querySelectorAll(':scope > button > img'))
      .map((image) => image.getAttribute('src'))
    expect(sceneImages).toEqual([
      '/campaign/qingmei-transit-gate.webp',
      '/campaign/qingmei-post-workout.webp',
      '/social/qingmei-share.webp',
    ])
    expect(screen.queryByText('演示数据')).not.toBeInTheDocument()
  })

  it('moves between genuinely different generated scenes and keeps sound opt-in', async () => {
    const user = userEvent.setup()
    renderMarketing()

    await user.click(screen.getByRole('button', { name: '运动回气' }))
    expect(screen.getByRole('img', { name: '晴风青梅运动后回气故事' })).toHaveAttribute('src', '/campaign/qingmei-post-workout.webp')
    expect(screen.getAllByText('最后一组结束，青梅的酸和细气泡把呼吸一寸寸放松。')).toHaveLength(2)

    await user.click(screen.getByRole('button', { name: '听听这一幕' }))
    expect(playClimateTransition).toHaveBeenCalledWith('sunlit-breeze')
  })

  it('switches the complete story kit when another flavour is chosen', async () => {
    const user = userEvent.setup()
    renderMarketing()

    await user.click(screen.getByRole('button', { name: '换成桃雾微晴' }))
    expect(screen.getByTestId('marketing-state')).toHaveTextContent('candidate-peach-oolong:draft')
    expect(screen.getByRole('img', { name: '桃雾微晴午后工作故事' })).toHaveAttribute('src', '/campaign/peach-office-afternoon.webp')
    expect(screen.getAllByText('光标停了一会儿，窗边的桃色光先慢慢亮起来。')).toHaveLength(2)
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
