import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import { VisualChapterProvider, VisualChapterStrip } from './VisualChapterGallery'
import { chapterBrowserHref } from './gallery-routing'
import { visualChapters } from './visual-chapters'

beforeEach(() => window.history.replaceState({}, '', '/'))
afterEach(() => window.history.replaceState({}, '', '/'))

function renderGallery() {
  return render(
    <VisualChapterProvider>
      <VisualChapterStrip placement="climate" />
    </VisualChapterProvider>,
  )
}

describe('VisualChapterGallery', () => {
  it('uses a refresh-safe query URL inside a nested static mirror', () => {
    expect(chapterBrowserHref(visualChapters[0], './')).toBe(`?visual=${visualChapters[0].id}`)
  })

  it('renders all twenty-four images as real links instead of decorative thumbnails', () => {
    render(
      <VisualChapterProvider>
        <VisualChapterStrip placement="climate" />
        <VisualChapterStrip placement="product" />
        <VisualChapterStrip placement="story" />
        <VisualChapterStrip placement="jury" />
        <VisualChapterStrip placement="collaboration" />
      </VisualChapterProvider>,
    )

    const links = screen.getAllByRole('link')
    expect(links).toHaveLength(24)
    expect(new Set(links.map((link) => link.getAttribute('href')))).toEqual(
      new Set(visualChapters.map((chapter) => chapter.href)),
    )
  })

  it('reopens a shared chapter URL as a complete page after refresh', () => {
    window.history.replaceState({}, '', visualChapters[11].href)
    render(
      <VisualChapterProvider>
        <VisualChapterStrip placement="story" />
      </VisualChapterProvider>,
    )

    expect(screen.getByRole('dialog', { name: visualChapters[11].title })).toBeVisible()
    expect(screen.getByRole('img', { name: visualChapters[11].alt })).toBeVisible()
  })

  it('opens every image as a dedicated, addressable story page', async () => {
    const user = userEvent.setup()
    renderGallery()

    await user.click(screen.getByRole('link', { name: `走进画面：${visualChapters[0].title}` }))

    expect(screen.getByRole('dialog', { name: visualChapters[0].title })).toBeVisible()
    expect(screen.getByRole('img', { name: visualChapters[0].alt })).toBeVisible()
    expect(window.location.pathname).toBe(visualChapters[0].href)
    await user.click(screen.getByText('这里藏着什么设计巧思？'))
    expect(screen.getByText(visualChapters[0].judgeHighlight)).toBeVisible()
  })

  it('moves between chapters and closes with Escape while restoring the original page', async () => {
    const user = userEvent.setup()
    renderGallery()

    await user.click(screen.getByRole('link', { name: `走进画面：${visualChapters[0].title}` }))
    await user.click(screen.getByRole('button', { name: '下一幅' }))
    expect(screen.getByRole('dialog', { name: visualChapters[1].title })).toBeVisible()

    await user.click(screen.getByRole('button', { name: '上一幅' }))
    expect(screen.getByRole('dialog', { name: visualChapters[0].title })).toBeVisible()

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(window.location.pathname).toBe('/')
    expect(screen.getByRole('link', { name: `走进画面：${visualChapters[0].title}` })).toHaveFocus()
  })
})
