import { useState } from 'react'

import { useAppState } from '../../state/AppStateContext'
import { demoTrends, getTrendById, platformSources } from './demo-trends'
import {
  getVerifiedSourcesByCategory,
  VERIFIED_RESEARCH_DATE,
  verifiedSourceCategories,
  type VerifiedSourceCategory,
} from './verified-sources'

function DemoBadge() {
  return <span className="metric-provenance">演示数据</span>
}

function VerifiedResearch() {
  const [activeCategory, setActiveCategory] = useState<VerifiedSourceCategory>('市场')
  const activeSources = getVerifiedSourcesByCategory(activeCategory)

  return (
    <section aria-labelledby="verified-research-title" className="trend-panel verified-research">
      <div className="verified-research-heading">
        <div>
          <p className="eyebrow">VERIFIED RESEARCH</p>
          <h2 id="verified-research-title">已核验外部证据</h2>
          <p>研究截止 {VERIFIED_RESEARCH_DATE}</p>
        </div>
        <span className="verified-source-label">已核验外部来源 · 非实时抓取</span>
      </div>

      <div aria-label="外部证据分类" className="verified-source-tabs">
        {verifiedSourceCategories.map((category) => (
          <button
            aria-pressed={activeCategory === category}
            key={category}
            onClick={() => setActiveCategory(category)}
            type="button"
          >
            {category}
          </button>
        ))}
      </div>

      <div className="verified-source-grid">
        {activeSources.map((source) => (
          <article className="verified-source-card" key={source.url}>
            <div className="verified-source-card-heading">
              <span>{source.category}</span>
              <a href={source.url} rel="noopener noreferrer" target="_blank">
                {source.title}
              </a>
            </div>
            <p className="verified-source-date">{source.publishedOrAccessed}</p>
            <p>
              <strong>支撑口径</strong>
              {source.supports}
            </p>
            <p className="verified-source-boundary">
              <strong>使用边界</strong>
              {source.useBoundary}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

function MarketingComplianceGuardrail() {
  return (
    <section aria-labelledby="marketing-guardrail-title" className="trend-panel marketing-guardrail">
      <div className="guardrail-heading">
        <p className="eyebrow">MARKETING SAFETY</p>
        <h2 id="marketing-guardrail-title">营销合规护栏</h2>
        <p>把法规约束前置到概念评审与营销文案生成，不把演示数据当作检测结论。</p>
      </div>
      <div className="guardrail-grid">
        <article>
          <span>01</span>
          <h3>普通饮料功效禁区</h3>
          <p>不得明示或暗示保健、疾病预防或治疗功能，也不得使用虚假专家背书或检测数据。</p>
        </article>
        <article>
          <span>02</span>
          <h3>无糖 / 低糖阈值</h3>
          <p>现行 GB 28050-2011：液体低糖 ≤ 5g/100mL；无糖 ≤ 0.5g/100mL，声称须经配方或检测验证。</p>
        </article>
        <article>
          <span>03</span>
          <h3>2027 新标</h3>
          <p>GB 28050-2025 于 2027-03-16 实施；原型可提前适配糖强制标示与盐油糖提示，但不得称为当前规则。</p>
        </article>
      </div>
    </section>
  )
}

export function TrendInsights() {
  const { selectedTrendId, selectTrend } = useAppState()
  const [showEvidence, setShowEvidence] = useState(false)
  const selectedTrend = getTrendById(selectedTrendId)

  function handleSelectTrend(trendId: string) {
    selectTrend(trendId)
    setShowEvidence(false)
  }

  return (
    <div className="trend-dashboard">
      <div className="demo-notice">
        <span aria-hidden="true">SIMULATED SIGNAL STUDIO</span>
        <strong>本页全部指标均为演示数据</strong>
        <p>基于公开内容样本构造，仅用于产品流程演示，不代表真实市场结论。</p>
      </div>

      <section aria-labelledby="platform-sources-title" className="trend-panel source-panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SIGNAL INPUT</p>
            <h2 id="platform-sources-title">平台数据源</h2>
          </div>
          <span>5 类模拟信号源 · 演示周期 30 天</span>
        </div>
        <div className="source-grid">
          {platformSources.map((source) => (
            <article className="source-card" key={source.name}>
              <span className="source-code">{source.code}</span>
              <div>
                <h3>{source.name}</h3>
                <strong>{source.metric}</strong>
                <p>{source.unit}</p>
              </div>
              <DemoBadge />
            </article>
          ))}
        </div>
      </section>

      <VerifiedResearch />

      <MarketingComplianceGuardrail />

      <div className="trend-content-grid">
        <section aria-labelledby="trend-ranking-title" className="trend-panel ranking-panel">
          <div className="section-heading compact">
            <div>
              <p className="eyebrow">SIMULATED RANKING</p>
              <h2 id="trend-ranking-title">趋势 TOP10</h2>
            </div>
            <span>热度 / 周增长</span>
          </div>
          <div className="trend-ranking-list">
            {demoTrends.map((trend, index) => (
              <button
                aria-pressed={selectedTrend.id === trend.id}
                className="trend-rank-item"
                key={trend.id}
                onClick={() => handleSelectTrend(trend.id)}
                type="button"
              >
                <span className="trend-rank">{String(index + 1).padStart(2, '0')}</span>
                <span className="trend-rank-copy">
                  <strong>{trend.name}</strong>
                  <small>{trend.category}</small>
                </span>
                <span className="trend-rank-metrics">
                  <span>
                    热度 {trend.heat} <DemoBadge />
                  </span>
                  <strong>
                    +{trend.growth}% <DemoBadge />
                  </strong>
                </span>
              </button>
            ))}
          </div>
        </section>

        <div className="trend-detail-column">
          <section className="trend-panel trend-hero">
            <div className="trend-hero-heading">
              <div>
                <p className="eyebrow">SELECTED SIGNAL / {selectedTrend.category}</p>
                <h2>{selectedTrend.name}</h2>
              </div>
              <div className="confidence-score">
                <span>可信度 {selectedTrend.confidence}%</span>
                <DemoBadge />
              </div>
            </div>
            <p className="trend-summary">{selectedTrend.summary}</p>
            <div className="heat-track" aria-hidden="true">
              <span style={{ width: `${selectedTrend.heat}%` }} />
            </div>
          </section>

          <div className="insight-grid">
            <section aria-labelledby="scene-distribution-title" className="trend-panel insight-card scene-card">
              <p className="eyebrow">CONTEXT MAP</p>
              <h3 id="scene-distribution-title">场景分布</h3>
              <div className="scene-list">
                {selectedTrend.scenes.map((scene) => (
                  <div className="scene-row" key={scene.label}>
                    <div>
                      <span>{scene.label}</span>
                      <strong>{scene.share}%</strong>
                    </div>
                    <div className="scene-track" aria-hidden="true">
                      <span style={{ width: `${scene.share}%` }} />
                    </div>
                    <DemoBadge />
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="pain-points-title" className="trend-panel insight-card pain-card">
              <p className="eyebrow">UNMET NEEDS</p>
              <h3 id="pain-points-title">消费者痛点</h3>
              <ul>
                {selectedTrend.painPoints.map((painPoint) => (
                  <li key={painPoint}>{painPoint}</li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="competitor-opportunity-title" className="trend-panel insight-card opportunity-card">
              <p className="eyebrow">WHITE SPACE</p>
              <h3 id="competitor-opportunity-title">竞品机会</h3>
              <ul>
                {selectedTrend.opportunities.map((opportunity) => (
                  <li key={opportunity}>{opportunity}</li>
                ))}
              </ul>
            </section>
          </div>

          <section className="trend-panel evidence-control">
            <div>
              <p className="eyebrow">TRACEABLE EVIDENCE</p>
              <h3>趋势证据链</h3>
              <p>查看当前演示趋势的模拟来源样本与信号摘要。</p>
            </div>
            <button className="evidence-toggle" onClick={() => setShowEvidence((visible) => !visible)} type="button">
              {showEvidence ? '收起证据链' : '查看证据链'}
            </button>
          </section>

          {showEvidence ? (
            <section aria-label={`${selectedTrend.name}证据链`} className="evidence-list">
              <div className="evidence-list-heading">
                <span>{selectedTrend.evidence.length} 条来源记录</span>
                <span>可信度 {selectedTrend.confidence}%</span>
                <DemoBadge />
              </div>
              {selectedTrend.evidence.map((item, index) => (
                <article className="evidence-item" key={item.source}>
                  <span className="evidence-index">E{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h4>{item.source}</h4>
                    <p>{item.signal}</p>
                  </div>
                  <div className="evidence-meta">
                    <span>{item.sample}</span>
                    <DemoBadge />
                  </div>
                </article>
              ))}
            </section>
          ) : null}
        </div>
      </div>
    </div>
  )
}
