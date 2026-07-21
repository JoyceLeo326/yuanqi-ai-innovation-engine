import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { demoCandidates } from './demo-candidates'
import { ProductVisual } from './ProductVisual'

describe('ProductVisual', () => {
  it('uses a dedicated balanced label composition only for the peach bottle', () => {
    const peach = demoCandidates.find((candidate) => candidate.id === 'candidate-peach-oolong')!
    const plum = demoCandidates.find((candidate) => candidate.id === 'candidate-plum-salt')!
    const lychee = demoCandidates.find((candidate) => candidate.id === 'candidate-lychee-mint')!

    const { rerender } = render(<ProductVisual candidate={peach} />)
    expect(screen.getByRole('img', { name: `${peach.name}完整瓶身概念设计` })).toHaveAttribute(
      'data-label-layout',
      'peach-balanced',
    )

    rerender(<ProductVisual candidate={plum} />)
    expect(screen.getByRole('img', { name: `${plum.name}完整瓶身概念设计` })).not.toHaveAttribute(
      'data-label-layout',
    )

    rerender(<ProductVisual candidate={lychee} />)
    expect(screen.getByRole('img', { name: `${lychee.name}完整瓶身概念设计` })).not.toHaveAttribute(
      'data-label-layout',
    )
  })
})
