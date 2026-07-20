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

    const runReview = screen.getByRole('button', { name: '请 9 位 AI 来聊聊' })
    expect(runReview).toBeDisabled()

    await user.click(screen.getByRole('button', { name: '准备轻量原型' }))
    await user.click(screen.getByRole('button', { name: '确认轻量原型测试状态' }))
    expect(runReview).toBeEnabled()

    await user.click(runReview)

    expect(screen.getByTestId('jury-state')).toHaveTextContent('candidate-plum-salt:completed')
    expect(screen.getByText('9 位 AI 都聊完了')).toBeInTheDocument()
    expect(screen.getAllByText('AI 角色模拟').length).toBeGreaterThan(0)
    expect(screen.getByRole('img', { name: '九位不同生活视角围坐讨论三款饮料' })).toHaveAttribute(
      'src',
      '/scenes/ai-jury-roundtable.webp',
    )
    const perspectiveGallery = screen.getByRole('region', { name: '一张圆桌，慢慢听完三组声音' })
    expect(within(perspectiveGallery).getByRole('img', { name: /大学生、健身用户和办公白领/ })).toHaveAttribute('src', '/jury/perspectives-life.webp')
    expect(within(perspectiveGallery).getByRole('img', { name: /内容分享者、货架消费者和产品经理/ })).toHaveAttribute('src', '/jury/perspectives-decisions.webp')
    expect(within(perspectiveGallery).getByRole('img', { name: /饮料研发、品牌设计和渠道运营/ })).toHaveAttribute('src', '/jury/perspectives-operations.webp')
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
    await user.click(screen.getByRole('button', { name: '请 9 位 AI 来聊聊' }))

    const consumers = screen.getByRole('region', { name: 'AI 消费者陪审员' })
    for (const role of ['大学生', '健身用户', '办公白领', '小红书种草用户', '价格敏感用户']) {
      expect(within(consumers).getByText(role)).toBeInTheDocument()
    }

    const enterprise = screen.getByRole('region', { name: 'AI 企业陪审员' })
    for (const role of ['产品经理', '研发', '品牌营销', '渠道运营']) {
      expect(within(enterprise).getByText(role)).toBeInTheDocument()
    }

    expect(screen.getByRole('region', { name: '产品本身打几分' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '故事好不好记' })).toBeInTheDocument()
    expect(screen.getByText('值不值得继续')).toBeInTheDocument()
    for (const dimension of ['趋势热度', '用户吸引力', '研发可行性', '品牌契合度', '营销传播力', '渠道适配度']) {
      expect(screen.getByText(dimension)).toBeInTheDocument()
    }

    expect(screen.getByRole('region', { name: '每个人怎么说' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '还要小心这几件事' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '试着这样改一改' })).toBeInTheDocument()
  })
})
