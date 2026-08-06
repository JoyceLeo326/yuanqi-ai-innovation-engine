import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ClimateMissionCard } from './ClimateMissionCard'

describe('ClimateMissionCard', () => {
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

  it('changes the recommended product and visible decision when the user changes priorities', async () => {
    const user = userEvent.setup()
    const onChooseProfile = vi.fn()
    render(<ClimateMissionCard onChooseProfile={onChooseProfile} onOpenValidation={() => undefined} />)

    expect(screen.getByRole('region', { name: '我的今日气候坐标' })).toHaveTextContent('青梅盐气泡轻补水')
    await user.selectOptions(screen.getByLabelText('此刻最需要'), 'focus')

    expect(screen.getByRole('region', { name: '我的今日气候坐标' })).toHaveTextContent('白桃乌龙轻醒气泡茶')
    expect(onChooseProfile).not.toHaveBeenCalled()
    expect(screen.getByText(/细腻耐喝，但在强运动或重口餐后不够直接/)).toBeInTheDocument()
    await user.click(screen.getByRole('radio', { name: '选择白桃乌龙轻醒气泡茶' }))
    expect(onChooseProfile).toHaveBeenLastCalledWith('peach-haze')
  })

  it('offers a direct way to carry the decision into real tasting', async () => {
    const user = userEvent.setup()
    const onOpenValidation = vi.fn()
    render(<ClimateMissionCard onChooseProfile={() => undefined} onOpenValidation={onOpenValidation} />)

    const tastingButton = screen.getByRole('button', { name: '带着确认路线去试喝' })
    expect(tastingButton).toBeDisabled()
    await user.click(screen.getByRole('radio', { name: '选择青梅盐气泡轻补水' }))
    await user.click(screen.getByRole('button', { name: '确认这条路线' }))
    expect(tastingButton).toBeEnabled()
    await user.click(tastingButton)
    expect(onOpenValidation).toHaveBeenCalledTimes(1)
  })

  it('generates the confirmed decision card and reports the download to the user', async () => {
    const user = userEvent.setup()
    const anchorClick = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined)
    render(<ClimateMissionCard onChooseProfile={() => undefined} onOpenValidation={() => undefined} />)

    await user.click(screen.getByRole('radio', { name: '选择青梅盐气泡轻补水' }))
    await user.click(screen.getByRole('button', { name: '确认这条路线' }))
    await user.click(screen.getByRole('button', { name: '下载今日决策卡' }))

    expect(anchorClick).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('status')).toHaveTextContent('决策卡已生成并开始下载')
    anchorClick.mockRestore()
  })

  it('requires a choice and confirmation, then lets feedback change the next round', async () => {
    const user = userEvent.setup()
    render(<ClimateMissionCard onChooseProfile={() => undefined} onOpenValidation={() => undefined} />)

    expect(screen.getByRole('button', { name: '下载今日决策卡' })).toBeDisabled()
    await user.click(screen.getByRole('radio', { name: '选择青梅盐气泡轻补水' }))
    await user.click(screen.getByRole('button', { name: '确认这条路线' }))
    expect(screen.getByRole('button', { name: '下载今日决策卡' })).toBeEnabled()

    await user.click(screen.getByRole('radio', { name: '青梅盐感比预期更有负担' }))
    await user.click(screen.getByRole('button', { name: '让反馈重排下一轮' }))

    expect(screen.getByText('第 2 轮 · 三条路线')).toBeInTheDocument()
    expect(screen.getByText(/当前推荐“白桃乌龙轻醒气泡茶”/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '下载今日决策卡' })).toBeDisabled()
    expect(screen.getByRole('status')).toHaveTextContent('反馈已进入下一轮')
  })
})
