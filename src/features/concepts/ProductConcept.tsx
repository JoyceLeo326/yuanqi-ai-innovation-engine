import { useState } from 'react'

import { GenkiForestLegacyMark, LightClimateMark } from '../../components/BrandMarks'
import { useAppState } from '../../state/AppStateContext'
import { ProductVisual } from './ProductVisual'

type PackageView = 'shelf' | 'close' | 'pack' | 'share'

const packageViews: readonly { id: PackageView; label: string }[] = [
  { id: 'shelf', label: '冰柜里' },
  { id: 'close', label: '拿近看' },
  { id: 'pack', label: '带回家' },
  { id: 'share', label: '发给朋友' },
]

const presentationByCandidateId = {
  'candidate-plum-salt': {
    shortName: '晴风青梅',
    macro: '/details/qingmei-macro.webp',
    macroAlt: '青梅盐气的原料与气泡细节',
    macroLine: '青梅的酸，盐晶的亮，风从细气泡之间穿过去。',
    share: '/stories/qingmei-commute.webp',
    shareLine: '地铁口的热还没散，树荫先替你留了一阵风。',
  },
  'candidate-peach-oolong': {
    shortName: '桃雾微晴',
    macro: '/details/peach-macro.webp',
    macroAlt: '白桃乌龙的原料与气泡细节',
    macroLine: '桃肉的柔，乌龙的焙香，最后落进一层细气泡。',
    share: '/stories/peach-afternoon.webp',
    shareLine: '下午三点，光标停了一会儿，桃色的雾先散了。',
  },
  'candidate-lychee-mint': {
    shortName: '冰雨荔枝',
    macro: '/details/lychee-macro.webp',
    macroAlt: '荔枝薄荷的原料与气泡细节',
    macroLine: '荔枝甜香刚冒头，薄荷与冰裂把温度拉低。',
    share: '/stories/lychee-hotpot.webp',
    shareLine: '锅里正沸，窗外下雨，碰杯声反而更清亮。',
  },
} as const

function LightClimatePackMark() {
  return (
    <div className="package-brand-mark">
      <GenkiForestLegacyMark className="package-parent-wordmark" />
      <LightClimateMark className="package-light-climate" />
      <b>青梅 · 白桃乌龙 · 荔枝薄荷</b>
    </div>
  )
}

export function ProductConcept() {
  const { candidates, selectedCandidateId, selectCandidate } = useAppState()
  const [packageView, setPackageView] = useState<PackageView>('shelf')
  const selectedCandidate = candidates.find((candidate) => candidate.id === selectedCandidateId) ?? candidates[0]
  const presentation = presentationByCandidateId[selectedCandidate.id as keyof typeof presentationByCandidateId]
    ?? presentationByCandidateId['candidate-plum-salt']

  return (
    <div className="package-showcase">
      <header className="package-showcase-heading">
        <p className="eyebrow">轻气候 · 三种口味</p>
        <h2>冰柜门一打开，哪瓶先被你看见？</h2>
        <p>先凭感觉拿一瓶。想看包装细节，再把它转到手里。</p>
      </header>

      <section aria-label="三款轻气候包装体验" className="package-experience" data-view={packageView}>
        <div aria-label="怎么看这组包装" className="package-view-switch" role="group">
          {packageViews.map((view) => (
            <button
              aria-pressed={packageView === view.id}
              key={view.id}
              onClick={() => setPackageView(view.id)}
              type="button"
            >
              {view.label}
            </button>
          ))}
        </div>

        {packageView === 'shelf' ? (
          <div className="package-shelf-stage">
            <img alt="便利店冰柜场景" src="/scenes/convenience-fridge.webp" />
            <div aria-hidden="true" className="package-cold-mist" />
            <div className="package-shelf-products">
              {candidates.map((candidate) => {
                const selected = candidate.id === selectedCandidateId
                const item = presentationByCandidateId[candidate.id as keyof typeof presentationByCandidateId]
                return (
                  <button
                    aria-label={`在冰柜里选择${candidate.name}`}
                    aria-pressed={selected}
                    key={candidate.id}
                    onClick={() => selectCandidate(candidate.id)}
                    type="button"
                  >
                    <ProductVisual candidate={candidate} compact />
                    <span><strong>{item?.shortName ?? candidate.name}</strong><small>{selected ? '先拿这瓶' : '看看这瓶'}</small></span>
                  </button>
                )
              })}
            </div>
          </div>
        ) : null}

        {packageView === 'close' ? (
          <div className="package-close-stage">
            <img alt={presentation.macroAlt} src={presentation.macro} />
            <div className="package-close-product"><ProductVisual candidate={selectedCandidate} /></div>
            <div className="package-close-copy">
              <span>拿近一点</span>
              <h3>{presentation.shortName}</h3>
              <p>{presentation.macroLine}</p>
              <ul aria-label="包装上能看到的气候线索">
                {selectedCandidate.keywords.slice(0, 3).map((keyword) => <li key={keyword}>{keyword}</li>)}
              </ul>
            </div>
          </div>
        ) : null}

        {packageView === 'pack' ? (
          <figure className="package-pack-stage">
            <img alt="轻气候三口味组合装" src="/scenes/light-climate-multipack.webp" />
            <figcaption><LightClimatePackMark /></figcaption>
          </figure>
        ) : null}

        {packageView === 'share' ? (
          <div className="package-share-stage">
            <img alt={`${presentation.shortName}的生活分享场景`} src={presentation.share} />
            <div className="package-share-product"><ProductVisual candidate={selectedCandidate} compact /></div>
            <blockquote><span>“</span>{presentation.shareLine}</blockquote>
          </div>
        ) : null}

        <div aria-label="选择口味" className="package-flavor-switch" role="group">
          {candidates.map((candidate) => (
            <button
              aria-label={`选择口味${candidate.name}`}
              aria-pressed={candidate.id === selectedCandidateId}
              key={candidate.id}
              onClick={() => selectCandidate(candidate.id)}
              type="button"
            >
              {presentationByCandidateId[candidate.id as keyof typeof presentationByCandidateId]?.shortName}
            </button>
          ))}
        </div>
      </section>

      <details className="package-back-label">
        <summary>翻到背面，再看一眼</summary>
        <div>
          <p><span>谁会喜欢</span>{selectedCandidate.audience}</p>
          <p><span>什么时候喝</span>{selectedCandidate.scenario}</p>
          <p><span>喝起来</span>{selectedCandidate.flavor}</p>
          <p><span>还要试试</span>{selectedCandidate.risks[0]}</p>
        </div>
      </details>

      <p className="concept-selection-note">你选的是：{selectedCandidate.name}</p>
    </div>
  )
}
