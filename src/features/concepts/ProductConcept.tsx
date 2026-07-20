import { useAppState } from '../../state/AppStateContext'
import { ConceptBrandSystem } from './ConceptBrandSystem'
import { ProductVisual } from './ProductVisual'

const flavorMarkByCandidateId: Record<string, string> = {
  'candidate-plum-salt': '青梅盐气',
  'candidate-peach-oolong': '白桃乌龙',
  'candidate-lychee-mint': '荔枝薄荷',
}

const comparisonFields = [
  ['目标人群', 'audience'],
  ['使用场景', 'scenario'],
  ['口味方向', 'flavor'],
  ['功能卖点', 'functionalBenefit'],
  ['情绪价值', 'emotionalValue'],
  ['建议价格', 'suggestedPrice'],
] as const

export function ProductConcept() {
  const { candidates, selectedCandidateId, selectCandidate } = useAppState()
  const selectedCandidate = candidates.find((candidate) => candidate.id === selectedCandidateId) ?? candidates[0]

  return (
    <div className="concept-workbench">
      <div className="demo-notice">
        <span aria-hidden="true">DEMO CONCEPT LAB</span>
        <strong>本页全部产品信息均为演示数据</strong>
        <p>候选概念用于流程与评审演示，配方、价格和渠道尚未经过真实商业验证。</p>
      </div>

      <div className="concept-toolbar">
        <div>
          <p className="eyebrow">CONCEPT COMPARISON</p>
          <h2>三款候选并行对比</h2>
        </div>
        <div className="selected-concept-pill">
          <span>已选概念</span>
          <strong>{selectedCandidate.name}</strong>
        </div>
      </div>

      <section aria-label="候选产品对比" className="concept-comparison">
        {candidates.map((candidate) => {
          const selected = candidate.id === selectedCandidateId

          return (
            <article className={selected ? 'concept-card selected' : 'concept-card'} key={candidate.id}>
              <header className="concept-card-header">
                <div>
                  <span className="concept-code">{candidate.code}</span>
                  <span className="metric-provenance">演示数据</span>
                </div>
                <h3>{candidate.name}</h3>
              </header>

              <div className="concept-visual-frame">
                <ProductVisual candidate={candidate} />
                <ConceptBrandSystem
                  className="concept-brand-system"
                  flavorLabels={[flavorMarkByCandidateId[candidate.id] ?? candidate.name]}
                  testId="concept-brand-system"
                />
                <span>{selected ? '当前主推概念' : '候选概念'}</span>
              </div>

              <dl className="concept-fields">
                {comparisonFields.map(([label, key]) => (
                  <div key={key}>
                    <dt>{label}</dt>
                    <dd>{candidate[key]}</dd>
                  </div>
                ))}
                <div>
                  <dt>销售渠道</dt>
                  <dd className="tag-list">
                    {candidate.channels.map((channel) => (
                      <span key={channel}>{channel}</span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt>传播关键词</dt>
                  <dd className="tag-list accent">
                    {candidate.keywords.map((keyword) => (
                      <span key={keyword}>#{keyword}</span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt>趋势证据</dt>
                  <dd className="concept-evidence-list">
                    {candidate.trendEvidence.map((evidence) => (
                      <span key={evidence.trendId}>
                        <strong>{evidence.label}</strong>
                        {evidence.signal}
                      </span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt>潜在风险</dt>
                  <dd className="risk-list">
                    {candidate.risks.map((risk) => (
                      <span key={risk}>{risk}</span>
                    ))}
                  </dd>
                </div>
              </dl>

              <button
                aria-label={`选择${candidate.name}`}
                aria-pressed={selected}
                className="select-concept-button"
                onClick={() => selectCandidate(candidate.id)}
                type="button"
              >
                {selected ? '已选择此概念' : '选择此概念'}
              </button>
            </article>
          )
        })}
      </section>

      <p className="concept-selection-note">已选概念：{selectedCandidate.name}</p>
    </div>
  )
}
