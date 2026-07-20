import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { AppStateProvider, useAppState } from '../../state/AppStateContext'
import { FeishuCollaboration } from './FeishuCollaboration'

function CollaborationHarness() {
  const { assignTasks, feishuSync, loadCompleteCase } = useAppState()

  return (
    <>
      <button onClick={loadCompleteCase} type="button">载入协同前置案例</button>
      <button onClick={assignTasks} type="button">重复分派测试</button>
      <FeishuCollaboration />
      <output data-testid="feishu-state">
        {feishuSync.projectDoc.status}:{feishuSync.bitable.status}:{feishuSync.approval.status}:
        {feishuSync.tasks.status}:{feishuSync.reminders.status}:{feishuSync.timeline.length}
      </output>
    </>
  )
}

describe('FeishuCollaboration', () => {
  it('shows a candidate-bound collaboration package without claiming a real Feishu connection', async () => {
    const user = userEvent.setup()
    render(<AppStateProvider><CollaborationHarness /></AppStateProvider>)

    await user.click(screen.getByRole('button', { name: '载入协同前置案例' }))

    expect(screen.getAllByText('飞书连接模拟').length).toBeGreaterThan(0)
    expect(screen.getByText(/不会写入真实飞书/)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '青梅盐气泡轻补水 · V1.1' })).toBeInTheDocument()
    expect(screen.getByText('综合指数 92')).toBeInTheDocument()
    for (const heading of [
      '立项建议书摘要',
      '候选产品多维表',
      '双轮验证记录',
      '审批节点',
      '职责分工',
      '任务看板',
      '自动提醒',
      '执行时间线',
    ]) {
      expect(screen.getByRole('region', { name: heading })).toBeInTheDocument()
    }
    expect(screen.getAllByText('Joyce').length).toBeGreaterThan(0)
    expect(screen.getByText(/技术调研与方案/)).toBeInTheDocument()
    expect(screen.getAllByText('Jerry').length).toBeGreaterThan(0)
    expect(screen.getByText(/产品实现与部署/)).toBeInTheDocument()
    expect(screen.getByText('第一轮 · 48 人')).toBeInTheDocument()
    expect(screen.getByText('第二轮 · 240 人')).toBeInTheDocument()
  })

  it('enforces the simulated collaboration gates and records each idempotent action on a timeline', async () => {
    const user = userEvent.setup()
    render(<AppStateProvider><CollaborationHarness /></AppStateProvider>)

    expect(screen.getByRole('button', { name: '创建立项建议书' })).toBeDisabled()
    expect(screen.getByRole('button', { name: '同步候选产品多维表' })).toBeDisabled()
    await user.click(screen.getByRole('button', { name: '载入协同前置案例' }))
    expect(screen.getByRole('button', { name: '创建立项建议书' })).toBeEnabled()

    await user.click(screen.getByRole('button', { name: '创建立项建议书' }))
    expect(screen.getByRole('button', { name: '同步候选产品多维表' })).toBeEnabled()
    await user.click(screen.getByRole('button', { name: '同步候选产品多维表' }))
    await user.click(screen.getByRole('button', { name: '发起飞书审批模拟' }))
    await user.click(screen.getByRole('button', { name: '分派 Joyce 与 Jerry 任务' }))
    await user.click(screen.getByRole('button', { name: '启用自动提醒模拟' }))

    expect(screen.getByTestId('feishu-state')).toHaveTextContent('created:synced:launched:assigned:enabled:5')
    const timeline = screen.getByRole('region', { name: '执行时间线' })
    expect(within(timeline).getAllByRole('listitem')).toHaveLength(5)
    expect(within(timeline).getAllByText('演示记录')).toHaveLength(5)
    expect(screen.getByText('自动提醒模拟已启用', { selector: '.collaboration-live-status' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: '重复分派测试' }))
    expect(screen.getByTestId('feishu-state')).toHaveTextContent('created:synced:launched:assigned:enabled:5')
  })
})
