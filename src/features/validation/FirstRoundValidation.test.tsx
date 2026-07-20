import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'

import { AppStateProvider, useAppState } from '../../state/AppStateContext'
import { FirstRoundValidation } from './FirstRoundValidation'

function ValidationHarness() {
  const {
    confirmLightMarketingPrototype,
    firstRoundQuickTest,
    generateLightMarketingPrototype,
    juryReview,
    projectApproval,
    runAiJuryReview,
  } = useAppState()

  return (
    <>
      <button onClick={generateLightMarketingPrototype} type="button">准备验证原型</button>
      <button onClick={confirmLightMarketingPrototype} type="button">确认验证原型</button>
      <button onClick={runAiJuryReview} type="button">完成 AI 评审</button>
      <FirstRoundValidation />
      <output data-testid="validation-state">
        {juryReview.status}:{firstRoundQuickTest.status}:{firstRoundQuickTest.sampleSize}:{projectApproval.status}
      </output>
    </>
  )
}

function renderValidation() {
  return render(<AppStateProvider><ValidationHarness /></AppStateProvider>)
}

async function submitPerfectFeedback(user: ReturnType<typeof userEvent.setup>, note = '气泡很细，青梅香很自然') {
  for (const groupName of ['味道合不合口', '看到包装想不想拿', '如果在冰柜里，会不会买']) {
    const group = screen.getByRole('group', { name: groupName })
    await user.click(within(group).getByRole('radio', { name: '5' }))
  }
  await user.type(screen.getByRole('textbox', { name: '还想说一句' }), note)
  await user.click(screen.getByRole('button', { name: '收下这份真实反馈' }))
}

describe('FirstRoundValidation', () => {
  beforeEach(() => {
    const values = new Map<string, string>()
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      value: {
        clear: () => values.clear(),
        getItem: (key: string) => values.get(key) ?? null,
        removeItem: (key: string) => values.delete(key),
        setItem: (key: string, value: string) => values.set(key, value),
      },
    })
  })

  it('starts from zero and never fills the page with invented respondent counts', () => {
    renderValidation()

    expect(screen.getByRole('heading', { name: '把第一口，交给真的人' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: '轻气候消费者共创试饮现场' })).toHaveAttribute(
      'src',
      '/scenes/consumer-tasting-workshop.webp',
    )
    expect(screen.getByText('第一份反馈，等你来')).toBeInTheDocument()
    expect(screen.getByText('这里不会预填一个漂亮答案')).toBeInTheDocument()
    expect(screen.queryByText(/48 份|240 人|固定演示样本/)).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: '收下这份真实反馈' })).toBeDisabled()
  })

  it('collects an actual form submission, computes live averages, and stores the original comment', async () => {
    const user = userEvent.setup()
    renderValidation()

    await submitPerfectFeedback(user)

    expect(screen.getByText('本机已经收下 1 份')).toBeInTheDocument()
    expect(screen.getAllByText('5.0')).toHaveLength(3)
    expect(screen.getByText('“气泡很细，青梅香很自然”')).toBeInTheDocument()
    expect(JSON.parse(window.localStorage.getItem('light-climate-feedback:candidate-plum-salt') ?? '[]')).toHaveLength(1)
  })

  it('locks exactly the real count after AI review and then enables the next decision', async () => {
    const user = userEvent.setup()
    renderValidation()

    await user.click(screen.getByRole('button', { name: '准备验证原型' }))
    await user.click(screen.getByRole('button', { name: '确认验证原型' }))
    await user.click(screen.getByRole('button', { name: '完成 AI 评审' }))
    await submitPerfectFeedback(user, '包装在冰柜里很醒目')

    const closeRound = screen.getByRole('button', { name: '收好这一轮' })
    expect(closeRound).toBeEnabled()
    await user.click(closeRound)
    expect(screen.getByTestId('validation-state')).toHaveTextContent('completed:completed:1:pending')
    expect(screen.getByText('这一轮收好 1 份真实记录')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: '继续做下去' }))
    expect(screen.getByTestId('validation-state')).toHaveTextContent('completed:completed:1:approved')
  })
})
