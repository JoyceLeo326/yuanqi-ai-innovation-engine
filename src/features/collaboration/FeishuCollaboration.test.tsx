import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { AppStateProvider } from '../../state/AppStateContext'
import { FeishuCollaboration } from './FeishuCollaboration'

describe('FeishuCollaboration', () => {
  it('shows the real shared document, repository, and deployment instead of simulated sync buttons', () => {
    render(<AppStateProvider><FeishuCollaboration /></AppStateProvider>)

    expect(screen.getByRole('heading', { name: '让好想法，在同一份文档里继续长' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: '轻气候共创工作室' })).toHaveAttribute('src', '/scenes/co-creation-studio.webp')
    expect(screen.getByRole('img', { name: '元气森林' }).querySelector('img')).toHaveAttribute(
      'src',
      '/brand/yuanqi-forest-official-transparent.png',
    )
    const links = screen.getByRole('region', { name: '从文档、代码到线上体验' })
    expect(within(links).getByRole('link', { name: '打开共创文档' })).toHaveAttribute(
      'href',
      'https://my.feishu.cn/wiki/Dtq4wRQfViMRFGkbwlFc1lfEnEc?from=from_copylink',
    )
    expect(within(links).getByRole('link', { name: '查看代码' })).toHaveAttribute(
      'href',
      'https://github.com/JoyceLeo326/yuanqi-ai-innovation-engine',
    )
    expect(within(links).getByRole('link', { name: '打开产品' })).toHaveAttribute(
      'href',
      'https://yuanqi-ai-innovation-engine.vercel.app',
    )
    expect(screen.queryByText(/48 人|240 人|流程演示|不会真的写进飞书/)).not.toBeInTheDocument()
  })

  it('keeps Joyce responsibilities and the complete delivery map visible', () => {
    render(<AppStateProvider><FeishuCollaboration /></AppStateProvider>)

    const sharedWork = screen.getByRole('region', { name: 'Joyce，接下来怎么把它继续做下去' })
    expect(within(sharedWork).getByText('JOYCE / RESEARCH')).toBeInTheDocument()
    expect(within(sharedWork).getByText('JOYCE / PRODUCT')).toBeInTheDocument()
    expect(within(sharedWork).getByText('研究、连接、把依据说清楚')).toBeInTheDocument()
    expect(within(sharedWork).getByText('体验、实现、把产品做得好用')).toBeInTheDocument()
    expect(within(sharedWork).getAllByRole('img', { name: /完整瓶身概念设计/ })).toHaveLength(3)

    const map = screen.getByRole('region', { name: '从一口天气，到一套能继续用的产品' })
    for (const item of ['三款完整包装', '三条独立故事', '真实反馈入口', '公开来源可回看', '三端线上体验']) {
      expect(within(map).getByText(item)).toBeInTheDocument()
    }
  })
})
