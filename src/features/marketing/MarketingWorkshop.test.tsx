import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { AppStateProvider, useAppState } from '../../state/AppStateContext'
import { MarketingWorkshop } from './MarketingWorkshop'

function MarketingHarness() {
  const {
    confirmLightMarketingPrototype,
    confirmProjectApproval,
    generateLightMarketingPrototype,
    juryReview,
    launchFirstRoundQuickTest,
    lightMarketingPrototype,
    massMarketing,
    runAiJuryReview,
    selectCandidate,
    workflow,
  } = useAppState()

  return (
    <>
      <button onClick={() => selectCandidate('candidate-peach-oolong')} type="button">
        测试选择白桃候选
      </button>
      <button onClick={generateLightMarketingPrototype} type="button">测试准备轻量原型</button>
      <button onClick={confirmLightMarketingPrototype} type="button">测试确认轻量原型</button>
      <button onClick={runAiJuryReview} type="button">测试完成陪审</button>
      <button onClick={launchFirstRoundQuickTest} type="button">测试完成首轮验证</button>
      <button onClick={confirmProjectApproval} type="button">测试确认立项</button>
      <MarketingWorkshop />
      <output data-testid="prototype-state">
        {lightMarketingPrototype.candidateId ?? 'none'}:{lightMarketingPrototype.status}
      </output>
      <output data-testid="mass-state">
        {massMarketing.candidateId ?? 'none'}:{massMarketing.status}:{juryReview.status}:{workflow.currentStage}
      </output>
    </>
  )
}

describe('MarketingWorkshop', () => {
  it('shows the selected product validation prototype with all lightweight assets', async () => {
    const user = userEvent.setup()
    render(
      <AppStateProvider>
        <MarketingHarness />
      </AppStateProvider>,
    )

    await user.click(screen.getByRole('button', { name: '测试选择白桃候选' }))

    expect(screen.getByText('验证模式 · 轻量营销原型')).toBeInTheDocument()
    expect(screen.getByText('本页全部营销内容均为演示数据')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '白桃乌龙轻醒气泡茶' })).toBeInTheDocument()
    expect(screen.getByText('桃气轻醒，清醒不紧绷')).toBeInTheDocument()

    const titles = screen.getByRole('region', { name: '小红书种草标题' })
    expect(within(titles).getAllByRole('listitem')).toHaveLength(3)
    expect(within(titles).getByText('下午三点不靠猛咖啡，白桃乌龙轻醒刚刚好')).toBeInTheDocument()

    expect(screen.getByRole('region', { name: '包装视觉方向' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '15 秒口播框架' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '场景话术' })).toBeInTheDocument()
  })

  it('generates and confirms a lightweight prototype through explicit actions in shared state', async () => {
    const user = userEvent.setup()
    render(
      <AppStateProvider>
        <MarketingHarness />
      </AppStateProvider>,
    )

    await user.click(screen.getByRole('button', { name: '测试选择白桃候选' }))
    expect(screen.getByTestId('prototype-state')).toHaveTextContent('none:draft')

    await user.click(screen.getByRole('button', { name: '生成轻量营销原型' }))
    expect(screen.getByText('轻量原型已生成')).toBeInTheDocument()
    expect(screen.getByTestId('prototype-state')).toHaveTextContent('candidate-peach-oolong:generated')

    await user.click(screen.getByRole('button', { name: '确认轻量营销原型' }))
    expect(screen.getByText('轻量原型已确认')).toBeInTheDocument()
    expect(screen.getByTestId('prototype-state')).toHaveTextContent('candidate-peach-oolong:confirmed')
  })

  it('keeps mass-production marketing gated until the selected candidate is approved', async () => {
    const user = userEvent.setup()
    render(
      <AppStateProvider>
        <MarketingHarness />
      </AppStateProvider>,
    )

    await user.click(screen.getByRole('button', { name: '量产版' }))

    expect(screen.getByText('量产营销尚未解锁')).toBeInTheDocument()
    expect(screen.getByText(/需完成当前候选产品的首轮验证与立项审批/)).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: '抖音 / 小红书短视频分镜' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: '生成量产营销素材' })).toBeDisabled()
  })

  it('generates a complete, candidate-coherent mass-production package and advances the workflow', async () => {
    const user = userEvent.setup()
    render(
      <AppStateProvider>
        <MarketingHarness />
      </AppStateProvider>,
    )

    for (const action of ['测试准备轻量原型', '测试确认轻量原型', '测试完成陪审', '测试完成首轮验证', '测试确认立项']) {
      await user.click(screen.getByRole('button', { name: action }))
    }
    await user.click(screen.getByRole('button', { name: '量产版' }))

    expect(screen.getByText('量产模式 · 全渠道素材包')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '青梅盐气泡轻补水' })).toBeInTheDocument()
    expect(screen.getAllByText('演示数据').length).toBeGreaterThan(0)
    for (const heading of [
      '抖音 / 小红书短视频分镜',
      '海报文案',
      '详情页结构',
      '包装正背面文案',
      '渠道话术',
      '人群 × 场景 × 内容矩阵',
    ]) {
      expect(screen.getByRole('region', { name: heading })).toBeInTheDocument()
    }
    expect(screen.getAllByText('酸爽醒一夏，轻补水正好').length).toBeGreaterThan(0)
    expect(screen.getAllByText(/青梅酸香 × 海盐回甘/).length).toBeGreaterThan(0)

    await user.click(screen.getByRole('button', { name: '生成量产营销素材' }))
    expect(screen.getByTestId('mass-state')).toHaveTextContent('candidate-plum-salt:generated:completed:second-validation')
    expect(screen.getByRole('button', { name: '量产营销素材已生成' })).toBeDisabled()
  })
})
