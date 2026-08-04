import {
  createContext,
  type MouseEvent,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

import { assetUrl } from '../../lib/assets'

import { chapterBrowserHref, chapterFromLocation } from './gallery-routing'

import {
  getVisualChapters,
  visualChapters,
  type VisualChapter,
  type VisualChapterPlacement,
} from './visual-chapters'

type VisualChapterContextValue = {
  openChapter: (chapter: VisualChapter, origin: HTMLElement) => void
}

const VisualChapterContext = createContext<VisualChapterContextValue | null>(null)

const placementCopy: Record<VisualChapterPlacement, { eyebrow: string; title: string; note: string }> = {
  climate: { eyebrow: '先走进天气里', title: '三种气候，先从一幅画开始', note: '每一张都能打开，慢慢看完它的味道、情绪和设计巧思。' },
  product: { eyebrow: '靠近一点', title: '味道，也有自己的纹理', note: '从果实、茶叶到气泡，看看瓶身上的每一层从哪里长出来。' },
  story: { eyebrow: '生活正在发生', title: '这六个时刻，真的会想起一瓶饮料', note: '通勤、发呆、夜游和散场，每幅画里都有一次自然的情绪转场。' },
  jury: { eyebrow: '把想法说开', title: '好概念，要经得起不同生活的追问', note: 'AI 先把问题找全，消费者再用真实选择告诉我们答案。' },
  collaboration: { eyebrow: '故事继续往前', title: '你说完，我们就接着改', note: '试喝时想到什么，随手写下来。Joyce 和 Jerry 会把它整理好，带进下一版。' },
}

function chapterIndex(chapter: VisualChapter) {
  return visualChapters.findIndex((item) => item.id === chapter.id)
}

export function VisualChapterProvider({ children }: { children: ReactNode }) {
  const [activeChapter, setActiveChapter] = useState<VisualChapter | null>(() =>
    typeof window === 'undefined' ? null : chapterFromLocation(window.location.pathname, window.location.search),
  )
  const originRef = useRef<HTMLElement | null>(null)
  const returnUrlRef = useRef(typeof window === 'undefined' ? '/' : window.location.pathname)

  const restoreOrigin = useCallback(() => {
    originRef.current?.focus()
  }, [])

  const closeChapter = useCallback((restoreUrl = true) => {
    setActiveChapter(null)
    if (restoreUrl && typeof window !== 'undefined') {
      window.history.replaceState({}, '', returnUrlRef.current)
    }
    restoreOrigin()
  }, [restoreOrigin])

  const openChapter = useCallback((next: VisualChapter, origin: HTMLElement) => {
    if (!activeChapter && typeof window !== 'undefined') {
      returnUrlRef.current = `${window.location.pathname}${window.location.search}${window.location.hash}`
    }
    originRef.current = origin
    setActiveChapter(next)
    if (typeof window !== 'undefined') window.history.pushState({ visualChapter: next.id }, '', chapterBrowserHref(next))
  }, [activeChapter])

  const moveChapter = useCallback((direction: -1 | 1) => {
    if (!activeChapter) return
    const nextIndex = (chapterIndex(activeChapter) + direction + visualChapters.length) % visualChapters.length
    const next = visualChapters[nextIndex]
    setActiveChapter(next)
    if (typeof window !== 'undefined') window.history.replaceState({ visualChapter: next.id }, '', chapterBrowserHref(next))
  }, [activeChapter])

  useEffect(() => {
    if (!activeChapter) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeChapter()
      if (event.key === 'ArrowLeft') moveChapter(-1)
      if (event.key === 'ArrowRight') moveChapter(1)
    }
    const onPopState = () => closeChapter(false)
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('popstate', onPopState)
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('popstate', onPopState)
      document.body.style.overflow = originalOverflow
    }
  }, [activeChapter, closeChapter, moveChapter])

  const value = useMemo(() => ({ openChapter }), [openChapter])

  return (
    <VisualChapterContext.Provider value={value}>
      {children}
      {activeChapter ? (
        <section
          aria-label={activeChapter.title}
          aria-modal="true"
          className="visual-chapter-page"
          role="dialog"
          style={{ '--chapter-primary': activeChapter.palette[0], '--chapter-deep': activeChapter.palette[1] } as React.CSSProperties}
        >
          <div aria-hidden="true" className="visual-chapter-page__wash" />
          <header className="visual-chapter-page__topbar">
            <button autoFocus onClick={() => closeChapter()} type="button">返回刚才的位置</button>
            <span>{String(chapterIndex(activeChapter) + 1).padStart(2, '0')} / {visualChapters.length}</span>
            <button onClick={() => closeChapter()} type="button">关闭</button>
          </header>
          <div className="visual-chapter-page__body">
            <figure className="visual-chapter-page__art">
              <img alt={activeChapter.alt} decoding="async" src={assetUrl(activeChapter.image)} />
              <figcaption><span>{activeChapter.climate}</span><strong>{activeChapter.flavor}</strong></figcaption>
            </figure>
            <article className="visual-chapter-page__story">
              <p className="eyebrow">{activeChapter.kicker}</p>
              <h2>{activeChapter.title}</h2>
              <p className="visual-chapter-page__lede">{activeChapter.story}</p>
              <details>
                <summary>这里藏着什么设计巧思？</summary>
                <p>{activeChapter.judgeHighlight}</p>
              </details>
              <nav aria-label="切换视觉故事">
                <button aria-label="上一幅" onClick={() => moveChapter(-1)} type="button"><span>←</span> 上一幅</button>
                <button aria-label="下一幅" onClick={() => moveChapter(1)} type="button">下一幅 <span>→</span></button>
              </nav>
            </article>
          </div>
        </section>
      ) : null}
    </VisualChapterContext.Provider>
  )
}

export function VisualChapterStrip({ placement }: { placement: VisualChapterPlacement }) {
  const context = useContext(VisualChapterContext)
  const chapters = getVisualChapters(placement)
  const copy = placementCopy[placement]

  const handleOpen = (event: MouseEvent<HTMLAnchorElement>, chapterItem: VisualChapter) => {
    if (!context) return
    event.preventDefault()
    context.openChapter(chapterItem, event.currentTarget)
  }

  return (
    <section aria-labelledby={`visual-chapters-${placement}`} className={`visual-chapter-strip visual-chapter-strip--${placement}`}>
      <div className="visual-chapter-strip__heading">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h3 id={`visual-chapters-${placement}`}>{copy.title}</h3>
        <p>{copy.note}</p>
      </div>
      <div className="visual-chapter-strip__rail">
        {chapters.map((chapterItem, index) => (
          <a
            aria-label={`走进画面：${chapterItem.title}`}
            href={chapterBrowserHref(chapterItem)}
            key={chapterItem.id}
            onClick={(event) => handleOpen(event, chapterItem)}
            style={{ '--chapter-primary': chapterItem.palette[0], '--chapter-deep': chapterItem.palette[1] } as React.CSSProperties}
          >
            <img alt="" decoding="async" loading="lazy" src={assetUrl(chapterItem.image)} />
            <span className="visual-chapter-strip__number">{String(index + 1).padStart(2, '0')}</span>
            <span className="visual-chapter-strip__copy"><small>{chapterItem.kicker}</small><strong>{chapterItem.title}</strong><i>点开，走进去</i></span>
          </a>
        ))}
      </div>
    </section>
  )
}
