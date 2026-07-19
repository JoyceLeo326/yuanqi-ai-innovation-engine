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
    projectApproval,
    runAiJuryReview,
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
      <FirstRoundValidation />
      <output data-testid="validation-state">
        {juryReview.status}:{firstRoundQuickTest.status}:{firstRoundQuickTest.sampleSize}:{projectApproval.status}:
        {massProductionUnlocked ? 'unlocked' : 'locked'}:{workflow.currentStage}
      </output>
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
    expect(screen.getByText('演示数据')).toBeInTheDocument()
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

  it('confirms project approval, advances shared workflow, and unlocks Task 5 without rendering mass assets', async () => {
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
})
