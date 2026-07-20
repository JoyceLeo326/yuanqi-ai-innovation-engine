import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { AppStateProvider, useAppState } from '../../state/AppStateContext'
import { OverviewDashboard } from './OverviewDashboard'

function OverviewHarness({ onOpenFeishu }: { onOpenFeishu: () => void }) {
  const { feedbackLoop, firstRoundQuickTest, juryReview, massMarketing, secondRoundValidation, workflow } = useAppState()

  return (
    <>
      <OverviewDashboard onOpenFeishu={onOpenFeishu} />
      <output data-testid="case-state">
        {juryReview.status}:{firstRoundQuickTest.status}:{massMarketing.status}:{secondRoundValidation.status}:
        {feedbackLoop.currentVersion}:{feedbackLoop.scoreHistory.at(-1)?.score}:{workflow.currentStage}
      </output>
    </>
  )
}

describe('OverviewDashboard', () => {
  it('renders a competition-ready first screen with product, KPI, workflow, agents, evidence, risk, and next action', () => {
    render(<AppStateProvider><OverviewHarness onOpenFeishu={() => undefined} /></AppStateProvider>)

    expect(screen.getByText('AI 驱动的饮品新品闭环决策与协同系统')).toBeInTheDocument()
    expect(
      screen.getByRole('img', {
        name: '青梅盐气泡轻补水、白桃乌龙轻醒气泡茶与荔枝薄荷冰感气泡水三款 AI 生成概念饮品组合图',
      }),
    ).toHaveAttribute('src', '/concept-drinks-hero.webp')
    expect(screen.getByText('AI 生成概念图 · 非上市产品')).toBeInTheDocument()
    const brandSystem = screen.getByRole('group', { name: '竞赛概念商标体系' })
    expect(within(brandSystem).getByText('元气森林')).toBeInTheDocument()
    expect(within(brandSystem).getByText('轻气候')).toBeInTheDocument()
    expect(within(brandSystem).getByText('LIGHT CLIMATE')).toBeInTheDocument()
    expect(within(brandSystem).getByText('竞赛概念商标体系')).toBeInTheDocument()
    expect(within(brandSystem).getByRole('img', { name: '元气森林母品牌字标' })).toBeInTheDocument()
    expect(within(brandSystem).getByRole('img', { name: '轻气候原创商标图形' })).toBeInTheDocument()
    for (const flavor of ['青梅盐气', '白桃乌龙', '荔枝薄荷']) {
      expect(within(brandSystem).getByText(flavor)).toBeInTheDocument()
    }
    expect(within(brandSystem).queryByText(/注册商标|已上市包装/)).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '青梅盐气泡轻补水' })).toBeInTheDocument()
    expect(screen.getByText('V1.0')).toBeInTheDocument()
    expect(screen.getByText('综合指数 90')).toBeInTheDocument()
    const kpiRegion = screen.getByRole('region', { name: '关键 KPI' })
    for (const kpi of ['候选产品', 'AI 陪审角色', '首轮快测', '二轮验证']) {
      expect(within(kpiRegion).getByText(kpi)).toBeInTheDocument()
    }
    expect(within(screen.getByRole('region', { name: '九阶段创新闭环' })).getAllByRole('listitem')).toHaveLength(9)
    const agents = screen.getByRole('region', { name: '四类 Agent 编排' })
    for (const agent of ['趋势洞察 Agent', '产品策略 Agent', '消费者陪审 Agent', '项目协同 Agent']) {
      expect(within(agents).getByText(agent)).toBeInTheDocument()
    }
    expect(screen.getByRole('region', { name: '风险与来源' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '下一步行动' })).toBeInTheDocument()
  })

  it('loads the deterministic completed case, opens collaboration, and resets idempotently', async () => {
    const user = userEvent.setup()
    const onOpenFeishu = vi.fn()
    render(<AppStateProvider><OverviewHarness onOpenFeishu={onOpenFeishu} /></AppStateProvider>)

    await user.click(screen.getByRole('button', { name: '一键载入完整案例' }))
    expect(screen.getByTestId('case-state')).toHaveTextContent('completed:completed:generated:completed:V1.1:92:feishu-collaboration')
    expect(screen.getByText(/完整案例已载入/, { selector: '[role="status"]' })).toBeInTheDocument()
    expect(onOpenFeishu).toHaveBeenCalledTimes(1)

    await user.click(screen.getByRole('button', { name: '从头演示' }))
    await user.click(screen.getByRole('button', { name: '从头演示' }))
    expect(screen.getByTestId('case-state')).toHaveTextContent('not-run:not-started:locked:not-started:V1.0:90:trend-discovery')
    expect(screen.getByText(/演示状态已重置/, { selector: '[role="status"]' })).toBeInTheDocument()
  })
})
