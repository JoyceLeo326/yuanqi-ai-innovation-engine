import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { AppStateProvider, useAppState } from './AppStateContext'

function WorkflowHarness() {
  const state = useAppState()

  return (
    <>
      <button onClick={() => state.selectTrend('trend-tea-fizz')} type="button">选择真茶气泡趋势</button>
      <button onClick={() => state.selectCandidate('candidate-lychee-mint')} type="button">选择荔枝概念</button>
      <button onClick={state.generateLightMarketingPrototype} type="button">生成轻量原型</button>
      <button onClick={state.confirmLightMarketingPrototype} type="button">确认轻量原型</button>
      <button onClick={state.runAiJuryReview} type="button">运行陪审</button>
      <button onClick={() => state.launchFirstRoundQuickTest(1)} type="button">完成首轮快测</button>
      <button onClick={state.confirmProjectApproval} type="button">确认立项</button>
      <button onClick={state.resetJourney} type="button">重新开始</button>

      <output data-testid="decision-state">
        {state.selectedTrendId}:{state.selectedCandidateId}:{state.workflow.currentStage}
      </output>
      <output data-testid="downstream-state">
        {state.lightMarketingPrototype.status}:{state.juryReview.status}:{state.firstRoundQuickTest.status}:
        {state.projectApproval.status}
      </output>
    </>
  )
}

describe('AppStateContext workflow', () => {
  it('turns a trend choice into a recommended concept and opens concept review', async () => {
    const user = userEvent.setup()
    render(<AppStateProvider><WorkflowHarness /></AppStateProvider>)

    await user.click(screen.getByRole('button', { name: '选择真茶气泡趋势' }))

    expect(screen.getByTestId('decision-state')).toHaveTextContent(
      'trend-tea-fizz:candidate-peach-oolong:product-concept',
    )
  })

  it('makes every decision gate an observable active stage', async () => {
    const user = userEvent.setup()
    render(<AppStateProvider><WorkflowHarness /></AppStateProvider>)

    await user.click(screen.getByRole('button', { name: '选择荔枝概念' }))
    expect(screen.getByTestId('decision-state')).toHaveTextContent('candidate-lychee-mint:light-marketing')

    await user.click(screen.getByRole('button', { name: '生成轻量原型' }))
    expect(screen.getByTestId('decision-state')).toHaveTextContent('light-marketing')

    await user.click(screen.getByRole('button', { name: '确认轻量原型' }))
    expect(screen.getByTestId('decision-state')).toHaveTextContent('first-validation')

    await user.click(screen.getByRole('button', { name: '运行陪审' }))
    await user.click(screen.getByRole('button', { name: '完成首轮快测' }))
    expect(screen.getByTestId('decision-state')).toHaveTextContent('project-approval')

    await user.click(screen.getByRole('button', { name: '确认立项' }))
    expect(screen.getByTestId('decision-state')).toHaveTextContent('feishu-collaboration')
  })

  it('resets completed downstream decisions when another concept is selected', async () => {
    const user = userEvent.setup()
    render(<AppStateProvider><WorkflowHarness /></AppStateProvider>)

    await user.click(screen.getByRole('button', { name: '生成轻量原型' }))
    await user.click(screen.getByRole('button', { name: '确认轻量原型' }))
    await user.click(screen.getByRole('button', { name: '选择荔枝概念' }))

    expect(screen.getByTestId('decision-state')).toHaveTextContent('candidate-lychee-mint:light-marketing')
    expect(screen.getByTestId('downstream-state')).toHaveTextContent(
      'draft:not-run:not-started:pending',
    )
  })
})
