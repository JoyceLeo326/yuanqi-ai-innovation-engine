import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { ClimateMissionCard } from './ClimateMissionCard'

describe('ClimateMissionCard', () => {
  it('changes the recommended product and visible decision when the user changes priorities', async () => {
    const user = userEvent.setup()
    const onChooseProfile = vi.fn()
    render(<ClimateMissionCard onChooseProfile={onChooseProfile} onOpenValidation={() => undefined} />)

    expect(screen.getByRole('region', { name: '我的今日气候坐标' })).toHaveTextContent('青梅盐气泡轻补水')
    await user.selectOptions(screen.getByLabelText('此刻最需要'), 'focus')

    expect(screen.getByRole('region', { name: '我的今日气候坐标' })).toHaveTextContent('白桃乌龙轻醒气泡茶')
    expect(onChooseProfile).toHaveBeenLastCalledWith('peach-haze')
    expect(screen.getByText(/快速提神与不影响晚间节奏/)).toBeInTheDocument()
  })

  it('offers a direct way to carry the decision into real tasting', async () => {
    const user = userEvent.setup()
    const onOpenValidation = vi.fn()
    render(<ClimateMissionCard onChooseProfile={() => undefined} onOpenValidation={onOpenValidation} />)

    await user.click(screen.getByRole('button', { name: '带着这张卡去试喝' }))
    expect(onOpenValidation).toHaveBeenCalledTimes(1)
  })
})
