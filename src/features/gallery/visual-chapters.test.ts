import { describe, expect, it } from 'vitest'

import { visualChapters } from './visual-chapters'

describe('visualChapters', () => {
  it('ships at least twenty distinct, addressable visual stories', () => {
    expect(visualChapters).toHaveLength(20)
    expect(new Set(visualChapters.map((chapter) => chapter.id)).size).toBe(20)
    expect(new Set(visualChapters.map((chapter) => chapter.image)).size).toBe(20)

    for (const chapter of visualChapters) {
      expect(chapter.href).toBe(`/visual/${chapter.id}`)
      expect(chapter.title.length).toBeGreaterThan(3)
      expect(chapter.story.length).toBeGreaterThan(20)
      expect(chapter.judgeHighlight.length).toBeGreaterThan(12)
      expect(chapter.alt.length).toBeGreaterThan(8)
    }
  })

  it('spreads the visual stories through every meaningful part of the experience', () => {
    const counts = visualChapters.reduce<Record<string, typeof visualChapters[number][]>>((groups, chapter) => {
      groups[chapter.placement] = [...(groups[chapter.placement] ?? []), chapter]
      return groups
    }, {})

    expect(counts.climate).toHaveLength(3)
    expect(counts.product).toHaveLength(6)
    expect(counts.story).toHaveLength(6)
    expect(counts.jury).toHaveLength(3)
    expect(counts.collaboration).toHaveLength(2)
  })
})
