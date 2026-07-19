import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { AppStateProvider, useAppState } from '../../state/AppStateContext'
import { TrendInsights } from './TrendInsights'

function SelectedTrendProbe() {
  const { selectedTrendId } = useAppState()

  return <output data-testid="selected-trend-id">{selectedTrendId}</output>
}

function renderTrendInsights() {
  return render(
    <AppStateProvider>
      <TrendInsights />
      <SelectedTrendProbe />
    </AppStateProvider>,
  )
}

describe('TrendInsights', () => {
  it('shows the complete demo-data trend evidence dashboard', () => {
    renderTrendInsights()

    expect(screen.getByText('本页全部指标均为演示数据')).toBeInTheDocument()

    const sources = screen.getByRole('region', { name: '平台数据源' })
    expect(within(sources).getByText('小红书')).toBeInTheDocument()
    expect(within(sources).getByText('抖音')).toBeInTheDocument()
    expect(within(sources).getByText('电商评论')).toBeInTheDocument()
    expect(within(sources).getAllByText('演示数据')).toHaveLength(5)

    const ranking = screen.getByRole('region', { name: '趋势 TOP10' })
    expect(within(ranking).getAllByRole('button')).toHaveLength(10)
    expect(within(ranking).getByText('+42%')).toBeInTheDocument()
    expect(within(ranking).getByText('热度 96')).toBeInTheDocument()

    expect(screen.getByRole('region', { name: '场景分布' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '消费者痛点' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '竞品机会' })).toBeInTheDocument()
  })

  it('switches trends, updates shared state, and reveals the selected evidence chain', async () => {
    const user = userEvent.setup()
    renderTrendInsights()

    expect(screen.getByTestId('selected-trend-id')).toHaveTextContent('trend-tea-fizz')

    const emotionalReliefTrend = screen.getByRole('button', { name: /夜间情绪疗愈/ })
    await user.click(emotionalReliefTrend)

    expect(emotionalReliefTrend).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByTestId('selected-trend-id')).toHaveTextContent('trend-emotional-relief')
    expect(screen.getByRole('heading', { name: '夜间情绪疗愈' })).toBeInTheDocument()
    expect(screen.getByText('睡前想放松，但担心糖分与刺激性成分')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: '查看证据链' }))

    const evidence = screen.getByRole('region', { name: '夜间情绪疗愈证据链' })
    expect(within(evidence).getByText('小红书夜间仪式感话题样本')).toBeInTheDocument()
    expect(within(evidence).getByText('可信度 90%')).toBeInTheDocument()
    expect(within(evidence).getAllByText('演示数据').length).toBeGreaterThan(0)
  })
})
