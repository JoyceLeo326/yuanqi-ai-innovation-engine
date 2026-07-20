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
  it('opens as a visual, shoppable three-bottle shelf with accurate brand layers', () => {
    renderProductConcept()

    expect(screen.getByRole('heading', { name: '冰柜门一打开，哪瓶先被你看见？' })).toBeInTheDocument()
    const experience = screen.getByRole('region', { name: '三款轻气候包装体验' })
    expect(within(experience).getByRole('img', { name: '便利店冰柜场景' })).toHaveAttribute(
      'src',
      '/scenes/convenience-fridge.webp',
    )

    for (const candidateName of ['青梅盐气泡轻补水', '白桃乌龙轻醒气泡茶', '荔枝薄荷冰感气泡水']) {
      expect(within(experience).getByRole('button', { name: `在冰柜里选择${candidateName}` })).toBeInTheDocument()
      expect(within(experience).getByRole('img', { name: `${candidateName}完整瓶身概念设计` })).toBeInTheDocument()
    }

    const modes = within(experience).getByRole('group', { name: '怎么看这组包装' })
    for (const mode of ['冰柜里', '拿近看', '带回家', '发给朋友']) {
      expect(within(modes).getByRole('button', { name: mode })).toBeInTheDocument()
    }
  })

  it('selects a candidate and writes it to shared state', async () => {
    const user = userEvent.setup()
    renderProductConcept()

    const peachCandidate = screen.getByRole('button', { name: '在冰柜里选择白桃乌龙轻醒气泡茶' })
    await user.click(peachCandidate)

    expect(peachCandidate).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByTestId('selected-candidate-id')).toHaveTextContent('candidate-peach-oolong')
    expect(screen.getByText('你选的是：白桃乌龙轻醒气泡茶')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: '拿近看' }))
    expect(screen.getByRole('img', { name: '白桃乌龙的原料与气泡细节' })).toHaveAttribute(
      'src',
      '/details/peach-macro.webp',
    )
    expect(screen.getByText('桃肉的柔，乌龙的焙香，最后落进一层细气泡。')).toBeInTheDocument()
  })

  it('shows the complete take-home pack and keeps exact logo layers out of generated pixels', async () => {
    const user = userEvent.setup()
    renderProductConcept()

    await user.click(screen.getByRole('button', { name: '带回家' }))
    expect(screen.getByRole('img', { name: '轻气候三口味组合装' })).toHaveAttribute(
      'src',
      '/scenes/light-climate-multipack.webp',
    )
    expect(screen.getByRole('img', { name: '元气森林' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: '轻气候 Light Climate' })).toBeInTheDocument()
  })

  it('uses the dedicated social portrait when the bottle is shared with a friend', async () => {
    const user = userEvent.setup()
    renderProductConcept()

    await user.click(screen.getByRole('button', { name: '发给朋友' }))

    expect(screen.getByRole('img', { name: '晴风青梅的生活分享场景' })).toHaveAttribute(
      'src',
      '/social/qingmei-share.webp',
    )
    expect(screen.getByRole('img', { name: '青梅盐气泡轻补水完整瓶身概念设计' })).toBeInTheDocument()
  })
})
