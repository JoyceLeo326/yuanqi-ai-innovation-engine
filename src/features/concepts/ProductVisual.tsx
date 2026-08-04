import type { CSSProperties } from 'react'

import { GenkiForestOfficialMark } from '../../components/BrandMarks'
import { assetUrl } from '../../lib/assets'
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

function ProductLightClimateLockup() {
  return (
    <span aria-label="轻气候" className="product-family-lockup" role="img">
      <svg aria-hidden="true" className="product-light-glyph" viewBox="0 0 800 960">
        <g transform="translate(0 880) scale(1 -1)">
          <path d="M70 96 61 177Q97 183 132.5 189Q168 195 205 203L222 371H168Q158 346 147 322L75 363Q146 511 202 694H127L135 779H227Q240 828 252 878L328 865Q318 821 307 779H405L397 694H283Q267 639 249 585H326L312 450H377L370 371H304L288 223Q326 233 366 245L377 169Q324 153 280 141L257 -80H176L196 120Q134 106 70 96ZM413 420 376 500Q457 534 524 603Q591 672 630 763H434L445 853H648Q698 853 717.5 823.5Q737 794 715 747Q698 711 680 678.5Q662 646 641 616Q700 548 754 469L691 417Q642 489 590 552Q554 512 510 479Q466 446 413 420ZM200 450H232L245 572Q224 510 200 450ZM701 21 692 -61H311L320 21H469L497 287H377L386 369H712L703 287H581L553 21Z" />
        </g>
        <path className="product-light-glyph__breeze" d="M92 844C284 790 480 800 724 704" />
        <path className="product-light-glyph__breeze product-light-glyph__breeze--small" d="M318 906C472 878 602 845 758 784" />
      </svg>
      <strong className="light-climate-mark__climate">气候</strong>
    </span>
  )
}

export function ProductVisual({ candidate, compact = false }: { candidate: CandidateProduct; compact?: boolean }) {
  const art = productArt[candidate.id as keyof typeof productArt] ?? productArt['candidate-plum-salt']
  const peachLayout = candidate.id === 'candidate-peach-oolong'

  return (
    <figure
      aria-label={`${candidate.name}完整瓶身概念设计`}
      className={`product-visual${compact ? ' compact' : ''}`}
      data-label-layout={peachLayout ? 'peach-balanced' : undefined}
      data-product={candidate.visual.motif}
      role="img"
      style={{ '--product-accent': candidate.visual.primary } as CSSProperties}
    >
      <img alt="" className="product-photo" decoding="async" src={assetUrl(art.image)} />
      <figcaption className="product-label-art" aria-hidden="true">
        <GenkiForestOfficialMark className="product-parent-wordmark" />
        <div className="product-label-hero">
          <ProductLightClimateLockup />
        </div>
        <div className="product-flavor-block">
          <strong className="product-flavor-name">{art.shortFlavor}</strong>
          <span className="product-climate-name">{art.climate}</span>
        </div>
        <span className="product-mood-line">{art.mood}</span>
        <span className="product-volume">{art.volume}</span>
      </figcaption>
    </figure>
  )
}
