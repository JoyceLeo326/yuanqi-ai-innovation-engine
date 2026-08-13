import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'

import App from './App'

const workspaces = [
  { label: '首页', heading: '从今天的感觉开始' },
  { label: '找灵感', heading: '看看大家最近在喝什么' },
  { label: '选产品', heading: '冰柜门一打开，哪瓶先被你看见？' },
  { label: '讲故事', heading: '这瓶，会在哪个时刻被记住？' },
  { label: '听听 AI', heading: '同一瓶，听见九种生活' },
  { label: '去快测', heading: '把第一口，交给真的人' },
  { label: '回到飞书', heading: '让好想法，在同一份文档里继续长' },
] as const

describe('App shell', () => {
  afterEach(() => window.history.replaceState({}, '', '/'))

  it('shows all seven workspaces and opens on the overview', () => {
    render(<App />)

    for (const workspace of workspaces) {
      expect(screen.getByRole('button', { name: workspace.label })).toBeInTheDocument()
    }

    expect(screen.queryByRole('heading', { name: '从今天的感觉开始' })).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '把今天的状态，调成一瓶饮料' })).toBeInTheDocument()
    const banner = screen.getByRole('banner')
    expect(banner).toHaveTextContent('轻气候')
    expect(banner).toHaveTextContent('把今天，调成一瓶饮料')
    expect(screen.getByRole('navigation', { name: '继续探索' })).toBeInTheDocument()
  })

  it.each(workspaces.slice(1))('switches to $label', async ({ label, heading }) => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: label }))

    expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: label })).toHaveAttribute('aria-current', 'page')
  })

  it('opens the current collaboration workspace without inventing completed steps', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByText('想看看这段体验是怎么做出来的？'))
    await user.click(screen.getByRole('button', { name: '查看当前协作记录' }))

    expect(screen.getByRole('heading', { name: '让好想法，在同一份文档里继续长' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '回到飞书' })).toHaveAttribute('aria-current', 'page')
    expect(window.location.hash).toBe('#feishu')
  })

  it('opens a copied workspace link and keeps browser navigation meaningful', async () => {
    window.history.replaceState({}, '', '/#validation')
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getByRole('heading', { name: '把第一口，交给真的人' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: '听听 AI' }))
    expect(window.location.hash).toBe('#jury')
    expect(screen.getByRole('heading', { name: '同一瓶，听见九种生活' })).toBeInTheDocument()

    window.history.back()
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: '把第一口，交给真的人' })).toBeInTheDocument()
    })
  })

  it('hands the climate story to the AI jury without leaving the guided flow early', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: '让这瓶饮料讲个故事' }))
    await user.click(screen.getByRole('button', { name: '就这个故事，听听 AI 怎么说' }))

    expect(screen.getByRole('heading', { name: '同一瓶，听见九种生活' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '听听 AI' })).toHaveAttribute('aria-current', 'page')
  })
})
