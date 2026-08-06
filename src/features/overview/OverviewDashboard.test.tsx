import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { AppStateProvider, useAppState } from '../../state/AppStateContext'
import { OverviewDashboard } from './OverviewDashboard'

function OverviewHarness({
  onOpenFeishu,
  onOpenJury = () => undefined,
  onOpenTrends = () => undefined,
}: {
  onOpenFeishu: () => void
  onOpenJury?: () => void
  onOpenTrends?: () => void
}) {
  const { firstRoundQuickTest, juryReview, projectApproval, workflow } = useAppState()

  return (
    <>
      <OverviewDashboard
        onOpenFeishu={onOpenFeishu}
        onOpenJury={onOpenJury}
        onOpenTrends={onOpenTrends}
      />
      <output data-testid="case-state">
        {juryReview.status}:{firstRoundQuickTest.status}:{projectApproval.status}:{workflow.currentStage}
      </output>
    </>
  )
}

describe('OverviewDashboard', () => {
  it('leads with the guided climate story and keeps the full system in progressive disclosure', async () => {
    const user = userEvent.setup()
    render(<AppStateProvider><OverviewHarness onOpenFeishu={() => undefined} /></AppStateProvider>)

    expect(screen.getByRole('heading', { name: '把今天的状态，调成一瓶饮料' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: '轻气候三种感官气候原创艺术图' })).toHaveAttribute(
      'src',
      '/light-climate-atlas-v2.webp',
    )
    expect(screen.getByRole('group', { name: '选择今天的气候' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '让这瓶饮料讲个故事' })).toBeInTheDocument()

    const advanced = screen.getByTestId('advanced-system')
    expect(advanced).not.toHaveAttribute('open')
    await user.click(within(advanced).getByText('想看看这段体验是怎么做出来的？'))
    expect(advanced).toHaveAttribute('open')

    const kpiRegion = within(advanced).getByRole('region', { name: '四个数字，刚好看懂' })
    for (const kpi of ['3 款气候产品', '6 个公开市场数字', '9 个 AI 观察视角', '2 轮真人快测方案']) {
      expect(within(kpiRegion).getByText(kpi)).toBeInTheDocument()
    }
    expect(within(advanced).getByRole('region', { name: '九步，把好点子送进真人测试' })).toBeInTheDocument()
    expect(within(advanced).getByRole('region', { name: '四位 AI 搭档，在幕后接力' })).toBeInTheDocument()
    expect(within(advanced).getByRole('region', { name: '还有哪些事，我们不确定？' })).toBeInTheDocument()
  })

  it('opens the honest current collaboration state and resets idempotently', async () => {
    const user = userEvent.setup()
    const onOpenFeishu = vi.fn()
    render(<AppStateProvider><OverviewHarness onOpenFeishu={onOpenFeishu} /></AppStateProvider>)

    await user.click(screen.getByText('想看看这段体验是怎么做出来的？'))
    await user.click(screen.getByRole('button', { name: '查看当前协作记录' }))
    expect(screen.getByTestId('case-state')).toHaveTextContent('not-run:not-started:pending:trend-discovery')
    expect(screen.getByText(/未完成的步骤仍会保持原样/, { selector: '[role="status"]' })).toBeInTheDocument()
    expect(onOpenFeishu).toHaveBeenCalledTimes(1)

    await user.click(screen.getByRole('button', { name: '重新开始这次共创' }))
    await user.click(screen.getByRole('button', { name: '重新开始这次共创' }))
    expect(screen.getByTestId('case-state')).toHaveTextContent('not-run:not-started:pending:trend-discovery')
    expect(screen.getByText(/已经清空本次进度/, { selector: '[role="status"]' })).toBeInTheDocument()
  })
})
