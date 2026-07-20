import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { AppStateProvider, useAppState } from '../../state/AppStateContext'
import { FirstRoundValidation } from './FirstRoundValidation'

function ValidationHarness() {
  const {
    confirmLightMarketingPrototype,
    firstRoundQuickTest,
    generateLightMarketingPrototype,
    juryReview,
    massProductionUnlocked,
    massMarketing,
    projectApproval,
    runAiJuryReview,
    generateMassMarketingAssets,
    launchSecondRoundValidation,
    applyFeedbackLoop,
    secondRoundValidation,
    feedbackLoop,
    workflow,
  } = useAppState()

  return (
    <>
      <button onClick={generateLightMarketingPrototype} type="button">
        准备验证原型
      </button>
      <button onClick={confirmLightMarketingPrototype} type="button">
        确认验证原型
      </button>
      <button onClick={runAiJuryReview} type="button">
        完成 AI 评审
      </button>
      <button onClick={generateMassMarketingAssets} type="button">生成量产素材测试状态</button>
      <FirstRoundValidation />
      <output data-testid="validation-state">
        {juryReview.status}:{firstRoundQuickTest.status}:{firstRoundQuickTest.sampleSize}:{projectApproval.status}:
        {massProductionUnlocked ? 'unlocked' : 'locked'}:{workflow.currentStage}
      </output>
      <output data-testid="round-two-state">
        {massMarketing.status}:{secondRoundValidation.status}:{secondRoundValidation.sampleSize}:{workflow.currentStage}
      </output>
      <output data-testid="feedback-state">
        {feedbackLoop.status}:{feedbackLoop.currentVersion}:{feedbackLoop.scoreHistory.length}:
        {feedbackLoop.trendFeedbackRecords.length}
      </output>
      <button onClick={launchSecondRoundValidation} type="button">测试发起二轮验证</button>
      <button onClick={applyFeedbackLoop} type="button">测试执行反馈回流</button>
    </>
  )
}

describe('FirstRoundValidation', () => {
  it('shows AI simulation feedback and launches a clearly labeled 48-person human quick-test demo', async () => {
    const user = userEvent.setup()
    render(
      <AppStateProvider>
        <ValidationHarness />
      </AppStateProvider>,
    )

    expect(screen.getByText('第一轮 · 立项前轻量验证')).toBeInTheDocument()
    expect(screen.getAllByText('演示数据').length).toBeGreaterThan(0)
    expect(screen.getByRole('button', { name: '发起 48 人真人快测演示' })).toBeDisabled()

    await user.click(screen.getByRole('button', { name: '准备验证原型' }))
    await user.click(screen.getByRole('button', { name: '确认验证原型' }))
    await user.click(screen.getByRole('button', { name: '完成 AI 评审' }))

    const aiFeedback = screen.getByRole('region', { name: 'AI 模拟反馈' })
    expect(within(aiFeedback).getByText('AI 模拟验证')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: '发起 48 人真人快测演示' }))

    const humanResults = screen.getByRole('region', { name: '48 人真人快测演示结果' })
    expect(within(humanResults).getByText('真人验证结果 · 演示样本')).toBeInTheDocument()
    expect(within(humanResults).getByText('非真实调研')).toBeInTheDocument()
    expect(within(humanResults).getByText('样本量 48 人')).toBeInTheDocument()
    expect(within(humanResults).getByText('购买意愿')).toBeInTheDocument()
    expect(within(humanResults).getByText('口味期待')).toBeInTheDocument()
    expect(screen.getByTestId('validation-state')).toHaveTextContent('completed:completed:48:pending:locked:first-validation')
  })

  it('confirms project approval, advances shared workflow, and unlocks mass production without rendering assets early', async () => {
    const user = userEvent.setup()
    render(
      <AppStateProvider>
        <ValidationHarness />
      </AppStateProvider>,
    )

    await user.click(screen.getByRole('button', { name: '准备验证原型' }))
    await user.click(screen.getByRole('button', { name: '确认验证原型' }))
    await user.click(screen.getByRole('button', { name: '完成 AI 评审' }))
    await user.click(screen.getByRole('button', { name: '发起 48 人真人快测演示' }))
    await user.click(screen.getByRole('button', { name: '确认立项并解锁量产阶段' }))

    expect(screen.getByText('已确认立项 · 量产阶段已解锁')).toBeInTheDocument()
    expect(screen.getByTestId('validation-state')).toHaveTextContent('completed:completed:48:approved:unlocked:mass-marketing')
    expect(screen.queryByText('量产短视频分镜')).not.toBeInTheDocument()
    expect(screen.queryByText('第二轮验证结果')).not.toBeInTheDocument()
  })

  it('runs a fixed 240-person second round only after mass assets and shows the required demo results', async () => {
    const user = userEvent.setup()
    render(
      <AppStateProvider>
        <ValidationHarness />
      </AppStateProvider>,
    )

    expect(screen.getByRole('button', { name: '发起第二轮 240 人验证演示' })).toBeDisabled()
    for (const action of ['准备验证原型', '确认验证原型', '完成 AI 评审', '发起 48 人真人快测演示', '确认立项并解锁量产阶段']) {
      await user.click(screen.getByRole('button', { name: action }))
    }
    await user.click(screen.getByRole('button', { name: '生成量产素材测试状态' }))
    await user.click(screen.getByRole('button', { name: '发起第二轮 240 人验证演示' }))

    const results = screen.getByRole('region', { name: '第二轮验证结果' })
    expect(within(results).getByText('240 人固定演示样本')).toBeInTheDocument()
    for (const metric of ['购买意愿', '复购意愿', '分享意愿', '概念记忆']) {
      expect(within(results).getByText(metric)).toBeInTheDocument()
    }
    for (const value of ['78%', '66%', '72%', '84%']) {
      expect(within(results).getByText(value)).toBeInTheDocument()
    }
    expect(within(results).getByText('样本分布')).toBeInTheDocument()
    expect(within(results).getByText('反馈主题')).toBeInTheDocument()
    expect(screen.getByTestId('round-two-state')).toHaveTextContent('generated:completed:240:feedback-loop')
  })

  it('applies the V1.0 to V1.1 feedback loop once, updates score history, and advances to collaboration', async () => {
    const user = userEvent.setup()
    render(
      <AppStateProvider>
        <ValidationHarness />
      </AppStateProvider>,
    )

    expect(screen.getByRole('button', { name: '应用反馈并生成 V1.1' })).toBeDisabled()
    for (const action of ['准备验证原型', '确认验证原型', '完成 AI 评审', '发起 48 人真人快测演示', '确认立项并解锁量产阶段']) {
      await user.click(screen.getByRole('button', { name: action }))
    }
    await user.click(screen.getByRole('button', { name: '生成量产素材测试状态' }))
    await user.click(screen.getByRole('button', { name: '发起第二轮 240 人验证演示' }))
    await user.click(screen.getByRole('button', { name: '应用反馈并生成 V1.1' }))

    const loop = screen.getByRole('region', { name: '反馈回流与版本对比' })
    expect(within(loop).getByText('V1.0')).toBeInTheDocument()
    expect(within(loop).getByText('V1.1')).toBeInTheDocument()
    expect(within(loop).getByText('90')).toBeInTheDocument()
    expect(within(loop).getByText('92')).toBeInTheDocument()
    expect(within(loop).getByText(/青梅盐感下调/)).toBeInTheDocument()
    expect(screen.getByTestId('feedback-state')).toHaveTextContent('applied:V1.1:2:1')
    expect(screen.getByTestId('round-two-state')).toHaveTextContent('generated:completed:240:feishu-collaboration')

    await user.click(screen.getByRole('button', { name: '测试执行反馈回流' }))
    expect(screen.getByTestId('feedback-state')).toHaveTextContent('applied:V1.1:2:1')
  })
})
