import { visualChapters, type VisualChapter } from './visual-chapters'

export function chapterFromLocation(pathname: string, search: string) {
  const queryId = new URLSearchParams(search).get('visual')
  if (queryId) return visualChapters.find((item) => item.id === queryId) ?? null

  const id = pathname.match(/^\/visual\/([^/]+)\/?$/)?.[1]
  return id ? visualChapters.find((item) => item.id === id) ?? null : null
}

export function chapterBrowserHref(chapter: VisualChapter, base = import.meta.env.BASE_URL) {
  return base === './' ? `?visual=${encodeURIComponent(chapter.id)}` : chapter.href
}
