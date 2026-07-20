import type { CSSProperties } from 'react'

import { GenkiForestLegacyMark, LightClimateMark } from '../../components/BrandMarks'
import type { CandidateProduct } from './demo-candidates'

const productArt = {
  'candidate-plum-salt': {
    climate: '晴风青梅',
    image: '/products/qingmei-family-v3.webp',
    mood: '从燥热，回到清醒',
    shortFlavor: '青梅盐气',
    volume: '480 mL',
  },
  'candidate-peach-oolong': {
    climate: '桃雾微晴',
    image: '/products/peach-family-v3.webp',
    mood: '从迟钝，回到从容',
    shortFlavor: '白桃乌龙',
    volume: '480 mL',
  },
  'candidate-lychee-mint': {
    climate: '冰雨荔枝',
    image: '/products/lychee-family-v3-normalized.webp',
    mood: '从沸腾，回到通透',
    shortFlavor: '荔枝薄荷',
    volume: '480 mL',
  },
} as const

export function ProductVisual({ candidate, compact = false }: { candidate: CandidateProduct; compact?: boolean }) {
  const art = productArt[candidate.id as keyof typeof productArt] ?? productArt['candidate-plum-salt']

  return (
    <figure
      aria-label={`${candidate.name}完整瓶身概念设计`}
      className={`product-visual${compact ? ' compact' : ''}`}
      data-product={candidate.visual.motif}
      role="img"
      style={{ '--product-accent': candidate.visual.primary } as CSSProperties}
    >
      <img alt="" className="product-photo" decoding="async" src={art.image} />
      <figcaption className="product-label-art" aria-hidden="true">
        <GenkiForestLegacyMark className="product-parent-wordmark" />
        <LightClimateMark className="product-family-lockup" compact />
        <strong className="product-master-symbol">気</strong>
        <strong className="product-flavor-name">{art.shortFlavor}</strong>
        <span className="product-climate-name">{art.climate} · {art.mood}</span>
        <span className="product-volume">{art.volume}</span>
      </figcaption>
    </figure>
  )
}
