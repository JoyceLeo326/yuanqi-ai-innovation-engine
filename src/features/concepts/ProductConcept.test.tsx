import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { AppStateProvider, useAppState } from '../../state/AppStateContext'
import { ProductConcept } from './ProductConcept'

function SelectedCandidateProbe() {
  const { selectTrend, selectedCandidateId } = useAppState()

  return (
    <>
      <button onClick={() => selectTrend('trend-tea-fizz')} type="button">测试选择真茶气泡趋势</button>
      <output data-testid="selected-candidate-id">{selectedCandidateId}</output>
    </>
  )
}

function renderProductConcept() {
  return render(
    <AppStateProvider>
      <ProductConcept />
      <SelectedCandidateProbe />
    </AppStateProvider>,
  )
}

describe('ProductConcept', () => {
  it('compares three video-aligned candidates with complete demo business fields and original visuals', () => {
    renderProductConcept()

    expect(screen.getByText('本页全部产品信息均为演示数据')).toBeInTheDocument()
    const comparison = screen.getByRole('region', { name: '候选产品对比' })

    for (const candidateName of ['青梅盐气泡轻补水', '白桃乌龙轻醒气泡茶', '荔枝薄荷冰感气泡水']) {
      expect(within(comparison).getByRole('heading', { name: candidateName })).toBeInTheDocument()
      expect(within(comparison).getByRole('img', { name: `${candidateName}原创包装概念视觉` })).toBeInTheDocument()
    }

    const conceptBrandSystems = within(comparison).getAllByTestId('concept-brand-system')
    expect(conceptBrandSystems).toHaveLength(3)
    for (const [brandSystem, flavor] of conceptBrandSystems.map((element, index) => [element, ['青梅盐气', '白桃乌龙', '荔枝薄荷'][index]] as const)) {
      expect(within(brandSystem).getByText('元气森林')).toBeInTheDocument()
      expect(within(brandSystem).getByText('轻气候')).toBeInTheDocument()
      expect(within(brandSystem).getByText('LIGHT CLIMATE')).toBeInTheDocument()
      expect(within(brandSystem).getByText(flavor)).toBeInTheDocument()
      expect(within(brandSystem).getByRole('img', { name: '元气森林母品牌字标' })).toBeInTheDocument()
      expect(within(brandSystem).getByRole('img', { name: '轻气候原创商标图形' })).toBeInTheDocument()
    }

    for (const field of [
      '目标人群',
      '使用场景',
      '口味方向',
      '功能卖点',
      '情绪价值',
      '建议价格',
      '销售渠道',
      '传播关键词',
      '趋势证据',
      '潜在风险',
    ]) {
      expect(within(comparison).getAllByText(field)).toHaveLength(3)
    }

    expect(within(comparison).getByText('青梅酸度与盐感平衡需要感官测试')).toBeInTheDocument()
    expect(within(comparison).getByText('低咖啡因的清醒感知可能弱于咖啡')).toBeInTheDocument()
    expect(within(comparison).getByText('薄荷冰感强度可能造成接受度分化')).toBeInTheDocument()
  })

  it('selects a candidate and writes it to shared state', async () => {
    const user = userEvent.setup()
    renderProductConcept()

    const peachCandidate = screen.getByRole('button', { name: '选择白桃乌龙轻醒气泡茶' })
    await user.click(peachCandidate)

    expect(peachCandidate).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByTestId('selected-candidate-id')).toHaveTextContent('candidate-peach-oolong')
    expect(screen.getByText('已选概念：白桃乌龙轻醒气泡茶')).toBeInTheDocument()
  })

  it('prioritizes and explains the concepts that directly match the selected trend', async () => {
    const user = userEvent.setup()
    renderProductConcept()

    await user.click(screen.getByRole('button', { name: '测试选择真茶气泡趋势' }))

    expect(screen.getByText('当前趋势：真茶气泡化')).toBeInTheDocument()
    expect(screen.getByText('2 款直接匹配')).toBeInTheDocument()
    expect(screen.getAllByText('与当前趋势直接匹配')).toHaveLength(2)
    expect(screen.getByTestId('selected-candidate-id')).toHaveTextContent('candidate-peach-oolong')

    const headings = within(screen.getByRole('region', { name: '候选产品对比' })).getAllByRole('heading', {
      level: 3,
    })
    expect(headings[0]).toHaveTextContent('白桃乌龙轻醒气泡茶')
    expect(headings[1]).toHaveTextContent('荔枝薄荷冰感气泡水')
  })
})
