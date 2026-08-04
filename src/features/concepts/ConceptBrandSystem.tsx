import { assetUrl } from '../../lib/assets'

type ConceptBrandSystemProps = {
  className: string
  flavorLabels: readonly string[]
  testId?: string
}

export function ConceptBrandSystem({ className, flavorLabels, testId }: ConceptBrandSystemProps) {
  return (
    <div aria-label="赛事命题品牌与轻气候概念标识" className={className} data-testid={testId} role="group">
      <div aria-label="命题品牌：元气森林" className="concept-parent-brand" role="img">
        <img alt="" src={assetUrl('/brand/yuanqi-forest-official.png')} />
      </div>
      <div className="concept-family-mark">
        <svg aria-label="轻气候原创商标图形" role="img" viewBox="0 0 64 64">
          <circle cx="32" cy="32" fill="none" r="28" stroke="currentColor" strokeWidth="2.5" />
          <path d="M14 37c6-8 11-8 17 0s12 8 19 0" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
          <path d="M28 27c2-8 9-12 16-9-2 8-8 12-16 9Z" fill="currentColor" opacity=".88" />
          <circle cx="19" cy="24" fill="currentColor" opacity=".75" r="3" />
          <circle cx="48" cy="28" fill="currentColor" opacity=".55" r="2" />
          <circle cx="39" cy="45" fill="currentColor" opacity=".8" r="2.5" />
        </svg>
        <div className="concept-family-wordmark">
          <strong>轻气候</strong>
          <span>LIGHT CLIMATE</span>
        </div>
      </div>
      <ul aria-label="概念口味">
        {flavorLabels.map((flavor) => <li key={flavor}>{flavor}</li>)}
      </ul>
    </div>
  )
}
