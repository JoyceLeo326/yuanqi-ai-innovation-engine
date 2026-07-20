import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { AppStateProvider, useAppState } from '../../state/AppStateContext'
import { AiJury } from './AiJury'

function JuryHarness() {
  const { confirmLightMarketingPrototype, generateLightMarketingPrototype, juryReview } = useAppState()

  return (
    <>
      <button onClick={generateLightMarketingPrototype} type="button">
        准备轻量原型
      </button>
      <button onClick={confirmLightMarketingPrototype} type="button">
        确认轻量原型测试状态
      </button>
      <AiJury />
      <output data-testid="jury-state">
        {juryReview.candidateId ?? 'none'}:{juryReview.status}
      </output>
    </>
  )
}

describe('AiJury', () => {
  it('runs only after the lightweight prototype is confirmed and writes shared review state', async () => {
    const user = userEvent.setup()
    render(
      <AppStateProvider>
        <JuryHarness />
      </AppStateProvider>,
    )

    const runReview = screen.getByRole('button', { name: '运行 AI 新品陪审团' })
    expect(runReview).toBeDisabled()

    await user.click(screen.getByRole('button', { name: '准备轻量原型' }))
    await user.click(screen.getByRole('button', { name: '确认轻量原型测试状态' }))
    expect(runReview).toBeEnabled()

    await user.click(runReview)

    expect(screen.getByTestId('jury-state')).toHaveTextContent('candidate-plum-salt:completed')
    expect(screen.getByText('AI 陪审团评审已完成')).toBeInTheDocument()
    expect(screen.getAllByText('AI 模拟验证').length).toBeGreaterThan(0)
    expect(screen.getByText('本页基础产品与评分数据均为演示数据')).toBeInTheDocument()
  })

  it('shows required consumer and enterprise roles, dual scores, dimensions, opinions, risks, and suggestions', async () => {
    const user = userEvent.setup()
    render(
      <AppStateProvider>
        <JuryHarness />
      </AppStateProvider>,
    )

    await user.click(screen.getByRole('button', { name: '准备轻量原型' }))
    await user.click(screen.getByRole('button', { name: '确认轻量原型测试状态' }))
    await user.click(screen.getByRole('button', { name: '运行 AI 新品陪审团' }))

    const consumers = screen.getByRole('region', { name: 'AI 消费者陪审员' })
    for (const role of ['大学生', '健身用户', '办公白领', '小红书种草用户', '价格敏感用户']) {
      expect(within(consumers).getByText(role)).toBeInTheDocument()
    }

    const enterprise = screen.getByRole('region', { name: 'AI 企业陪审员' })
    for (const role of ['产品经理', '研发', '品牌营销', '渠道运营']) {
      expect(within(enterprise).getByText(role)).toBeInTheDocument()
    }

    expect(screen.getByRole('region', { name: '产品力评分' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '营销力评分' })).toBeInTheDocument()
    expect(screen.getByText('综合立项指数')).toBeInTheDocument()
    for (const dimension of ['趋势热度', '用户吸引力', '研发可行性', '品牌契合度', '营销传播力', '渠道适配度']) {
      expect(screen.getByText(dimension)).toBeInTheDocument()
    }

    expect(screen.getByRole('region', { name: '角色意见' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '评审风险' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '优化建议' })).toBeInTheDocument()
  })
})
