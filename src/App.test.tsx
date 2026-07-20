import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import App from './App'

const workspaces = [
  { label: '总览', heading: '创新全链路总览' },
  { label: '趋势洞察', heading: '趋势洞察工作台' },
  { label: '产品概念', heading: '产品概念工作台' },
  { label: '营销工坊', heading: '营销工坊工作台' },
  { label: 'AI 陪审团', heading: 'AI 陪审团工作台' },
  { label: '用户验证', heading: '用户验证工作台' },
  { label: '飞书协同', heading: '飞书协同工作台' },
] as const

describe('App shell', () => {
  it('shows all seven workspaces and opens on the overview', () => {
    render(<App />)

    for (const workspace of workspaces) {
      expect(screen.getByRole('button', { name: workspace.label })).toBeInTheDocument()
    }

    expect(screen.getByRole('heading', { name: '创新全链路总览' })).toBeInTheDocument()
    expect(screen.getAllByText('演示数据').length).toBeGreaterThan(0)
  })

  it.each(workspaces.slice(1))('switches to $label', async ({ label, heading }) => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: label }))

    expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: label })).toHaveAttribute('aria-current', 'page')
  })

  it('loads the complete case from the overview and opens the collaboration workspace', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: '一键载入完整案例' }))

    expect(screen.getByRole('heading', { name: '飞书协同工作台' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '青梅盐气泡轻补水 · V1.1' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '飞书协同' })).toHaveAttribute('aria-current', 'page')
  })
})
