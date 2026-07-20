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
  it('leads with traceable public market facts and keeps concept directions qualitative', () => {
    renderTrendInsights()

    expect(screen.getByText('这里的市场数字，都能点回原文')).toBeInTheDocument()

    const lifeStories = screen.getByRole('region', { name: '一瓶饮料，先在这些时刻被需要' })
    expect(within(lifeStories).getByRole('img', { name: /通勤者站在冷饮冰柜前/ })).toHaveAttribute('src', '/trends/convenience-fridge-observation.webp')
    expect(within(lifeStories).getByRole('img', { name: /工作、通勤和朋友聚餐/ })).toHaveAttribute('src', '/trends/life-climate-collage.webp')
    expect(within(lifeStories).getByRole('img', { name: /食饮研究桌/ })).toHaveAttribute('src', '/trends/food-research-desk.webp')

    const sources = screen.getByRole('region', { name: '六个真数字，把机会讲明白' })
    for (const value of ['90%+', '双位数', '182%', '71%', '65%', '26%']) {
      expect(within(sources).getByText(value)).toBeInTheDocument()
    }
    expect(within(sources).getAllByRole('link', { name: '查看来源' })).toHaveLength(6)

    const ranking = screen.getByRole('region', { name: '10 个值得继续试的方向' })
    expect(within(ranking).getAllByRole('button')).toHaveLength(10)
    expect(within(ranking).getByText('AI 整理 · 非市场排名')).toBeInTheDocument()
    expect(within(ranking).queryByText(/热度/)).not.toBeInTheDocument()

    expect(screen.getByRole('region', { name: '它适合出现在哪些时候？' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '大家可能会在意什么？' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '下一轮打样，先试哪三件事？' })).toBeInTheDocument()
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

    await user.click(screen.getByRole('button', { name: '展开看看出处' }))

    const evidence = screen.getByRole('region', { name: '夜间情绪疗愈公开资料' })
    expect(within(evidence).getByRole('link', { name: /2025大食饮行业消费者心智/ })).toBeInTheDocument()
    expect(within(evidence).getByText('2 条可追溯资料')).toBeInTheDocument()
    expect(within(evidence).getByText('核对至 2026-07-21')).toBeInTheDocument()
  })

  it('exposes the full dated research pack and safe source links', async () => {
    const user = userEvent.setup()
    renderTrendInsights()

    const research = screen.getByRole('region', { name: '每条公开资料，都能点回原文' })
    expect(within(research).getByText('最后核对：2026-07-21')).toBeInTheDocument()
    expect(within(research).getByText('有出处 · 有日期 · 不冒充实时监测')).toBeInTheDocument()
    expect(within(research).queryByRole('img')).not.toBeInTheDocument()

    expect(within(research).getByRole('link', { name: /2025 解构中国饮料行业增长新势能/ })).toBeInTheDocument()
    expect(within(research).getByRole('link', { name: /2025大食饮行业消费者心智/ })).toBeInTheDocument()
    expect(within(research).getByRole('link', { name: /美团闪购/ })).toBeInTheDocument()
    expect(within(research).getAllByText('我们从中看到了')).toHaveLength(3)
    expect(within(research).getAllByText('但它不能替我们证明')).toHaveLength(3)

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

    expect(screen.getByText('这里的市场数字，都能点回原文')).toBeInTheDocument()
  })

  it('shows the marketing compliance guardrail with current thresholds and the future standard date', () => {
    renderTrendInsights()

    const guardrail = screen.getByRole('region', { name: '三句话，先替这瓶饮料守住' })
    expect(within(guardrail).getByText('普通饮料，安心讲口感')).toBeInTheDocument()
    expect(within(guardrail).getByText(/保健、预防或治疗留给有证据的专业产品/)).toBeInTheDocument()
    expect(within(guardrail).getByText('“无糖、低糖”要检测')).toBeInTheDocument()
    expect(within(guardrail).getByText(/低糖 ≤ 5g\/100mL；无糖 ≤ 0.5g\/100mL/)).toBeInTheDocument()
    expect(within(guardrail).getByText('新标签规则提前准备')).toBeInTheDocument()
    expect(within(guardrail).getByText(/2027-03-16/)).toBeInTheDocument()
  })
})
