import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { AppStateProvider, useAppState } from '../../state/AppStateContext'
import { MarketingWorkshop } from './MarketingWorkshop'

function MarketingHarness() {
  const { lightMarketingPrototype, selectCandidate } = useAppState()

  return (
    <>
      <button onClick={() => selectCandidate('candidate-peach-oolong')} type="button">
        测试选择白桃候选
      </button>
      <MarketingWorkshop />
      <output data-testid="prototype-state">
        {lightMarketingPrototype.candidateId ?? 'none'}:{lightMarketingPrototype.status}
      </output>
    </>
  )
}

describe('MarketingWorkshop', () => {
  it('shows the selected product validation prototype with all lightweight assets', async () => {
    const user = userEvent.setup()
    render(
      <AppStateProvider>
        <MarketingHarness />
      </AppStateProvider>,
    )

    await user.click(screen.getByRole('button', { name: '测试选择白桃候选' }))

    expect(screen.getByText('验证模式 · 轻量营销原型')).toBeInTheDocument()
    expect(screen.getByText('本页全部营销内容均为演示数据')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '白桃乌龙轻醒气泡茶' })).toBeInTheDocument()
    expect(screen.getByText('桃气轻醒，清醒不紧绷')).toBeInTheDocument()

    const titles = screen.getByRole('region', { name: '小红书种草标题' })
    expect(within(titles).getAllByRole('listitem')).toHaveLength(3)
    expect(within(titles).getByText('下午三点不靠猛咖啡，白桃乌龙轻醒刚刚好')).toBeInTheDocument()

    expect(screen.getByRole('region', { name: '包装视觉方向' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '15 秒口播框架' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '场景话术' })).toBeInTheDocument()
  })

  it('generates and confirms a lightweight prototype through explicit actions in shared state', async () => {
    const user = userEvent.setup()
    render(
      <AppStateProvider>
        <MarketingHarness />
      </AppStateProvider>,
    )

    await user.click(screen.getByRole('button', { name: '测试选择白桃候选' }))
    expect(screen.getByTestId('prototype-state')).toHaveTextContent('none:draft')

    await user.click(screen.getByRole('button', { name: '生成轻量营销原型' }))
    expect(screen.getByText('轻量原型已生成')).toBeInTheDocument()
    expect(screen.getByTestId('prototype-state')).toHaveTextContent('candidate-peach-oolong:generated')

    await user.click(screen.getByRole('button', { name: '确认轻量营销原型' }))
    expect(screen.getByText('轻量原型已确认')).toBeInTheDocument()
    expect(screen.getByTestId('prototype-state')).toHaveTextContent('candidate-peach-oolong:confirmed')
  })
})
