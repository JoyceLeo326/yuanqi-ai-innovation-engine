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

    expect(screen.getByTestId('selected-trend-id')).toHaveTextContent('trend-daily-electrolyte')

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

  it('separates dated external research from demo signals and exposes safe source links', async () => {
    const user = userEvent.setup()
    renderTrendInsights()

    const research = screen.getByRole('region', { name: '已核验外部证据' })
    expect(within(research).getByText('研究截止 2026-07-20')).toBeInTheDocument()
    expect(within(research).getByText('已核验外部来源 · 非实时抓取')).toBeInTheDocument()
    expect(within(research).queryByRole('img')).not.toBeInTheDocument()

    expect(within(research).getByRole('link', { name: /2025 解构中国饮料行业增长新势能/ })).toBeInTheDocument()
    expect(within(research).getByRole('link', { name: /2025大食饮行业消费者心智/ })).toBeInTheDocument()
    expect(within(research).getByRole('link', { name: /美团闪购/ })).toBeInTheDocument()
    expect(within(research).getAllByText('支撑口径')).toHaveLength(3)
    expect(within(research).getAllByText('使用边界')).toHaveLength(3)

    function verifyVisibleLinks() {
      const links = within(research).getAllByRole('link')

      links.forEach((link) => {
        expect(link).toHaveAttribute('target', '_blank')
        expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'))
        expect(link).toHaveAttribute('rel', expect.stringContaining('noreferrer'))
      })

      return links.length
    }

    let verifiedLinkCount = verifyVisibleLinks()

    await user.click(within(research).getByRole('button', { name: '品牌' }))
    expect(within(research).getByRole('link', { name: '旗下产品—元气森林' })).toBeInTheDocument()
    expect(within(research).getByRole('link', { name: '工厂介绍—元气森林' })).toBeInTheDocument()
    verifiedLinkCount += verifyVisibleLinks()

    await user.click(within(research).getByRole('button', { name: '法规' }))
    expect(within(research).getByRole('link', { name: /健康中国行动/ })).toBeInTheDocument()
    expect(within(research).getByRole('link', { name: /无糖食品行业发展/ })).toBeInTheDocument()
    expect(within(research).getByRole('link', { name: /网络食品销售虚假宣传/ })).toBeInTheDocument()
    expect(within(research).getByRole('link', { name: /GB 28050-2025/ })).toBeInTheDocument()
    verifiedLinkCount += verifyVisibleLinks()
    expect(verifiedLinkCount).toBeGreaterThanOrEqual(6)

    expect(screen.getByText('本页全部指标均为演示数据')).toBeInTheDocument()
  })

  it('shows the marketing compliance guardrail with current thresholds and the future standard date', () => {
    renderTrendInsights()

    const guardrail = screen.getByRole('region', { name: '营销合规护栏' })
    expect(within(guardrail).getByText('普通饮料功效禁区')).toBeInTheDocument()
    expect(within(guardrail).getByText(/不得明示或暗示保健、疾病预防或治疗功能/)).toBeInTheDocument()
    expect(within(guardrail).getByText('无糖 / 低糖阈值')).toBeInTheDocument()
    expect(within(guardrail).getByText(/低糖 ≤ 5g\/100mL；无糖 ≤ 0.5g\/100mL/)).toBeInTheDocument()
    expect(within(guardrail).getByText('2027 新标')).toBeInTheDocument()
    expect(within(guardrail).getByText(/2027-03-16/)).toBeInTheDocument()
  })
})
