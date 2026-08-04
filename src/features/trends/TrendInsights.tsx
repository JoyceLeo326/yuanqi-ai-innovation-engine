import { useState } from 'react'

import { ClimateGlyph } from '../../components/ClimateGlyph'
import { assetUrl } from '../../lib/assets'
import { useAppState } from '../../state/AppStateContext'
import { demoTrends, getTrendById } from './demo-trends'
import {
  getVerifiedSourcesByCategory,
  publicMarketFacts,
  VERIFIED_RESEARCH_DATE,
  verifiedSourceCategories,
  type VerifiedSource,
  type VerifiedSourceCategory,
} from './verified-sources'

const trendVisualStories = [
  {
    alt: '夜间便利店里，通勤者站在冷饮冰柜前挑选饮料',
    copy: '下班路过的人往往只停几秒。颜色先把目光接住，熟悉的口味再给他一个拿起这瓶的理由。',
    eyebrow: '货架的一眼',
    src: '/trends/convenience-fridge-observation.webp',
    title: '冰柜门前，选择已经开始',
  },
  {
    alt: '工作、通勤和朋友聚餐三种年轻人生活场景拼贴',
    copy: '电脑前想清醒一点，路上想透口气，热闹时想把温度降下来。一天里，每个人都会遇见自己的小气候。',
    eyebrow: '一天的三场天气',
    src: '/trends/life-climate-collage.webp',
    title: '情绪跟着场景慢慢换挡',
  },
  {
    alt: '青梅、盐晶、茶样和饮料研发工具组成的食饮研究桌',
    copy: '青梅的酸、盐晶的亮、茶香的回甘都要落回杯中。好看的故事，最后仍要经得起一口一口地试。',
    eyebrow: '回到味道本身',
    src: '/trends/food-research-desk.webp',
    title: '灵感来到桌上，就该动手尝尝',
  },
] as const

function VerifiedResearch() {
  const [activeCategory, setActiveCategory] = useState<VerifiedSourceCategory>('市场')
  const activeSources = getVerifiedSourcesByCategory(activeCategory)

  return (
    <section aria-labelledby="verified-research-title" className="trend-panel verified-research">
      <div className="verified-research-heading">
        <div>
          <p className="eyebrow">想深挖时，再来这里</p>
          <h2 id="verified-research-title">每条公开资料，都能点回原文</h2>
          <p>最后核对：{VERIFIED_RESEARCH_DATE}</p>
        </div>
        <span className="verified-source-label">有出处 · 有日期 · 不冒充实时监测</span>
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
              <a href={source.url} rel="noopener noreferrer" target="_blank">{source.title}</a>
            </div>
            <p className="verified-source-date">{source.publishedOrAccessed}</p>
            <p><strong>我们从中看到了</strong>{source.supports}</p>
            <p className="verified-source-boundary"><strong>但它不能替我们证明</strong>{source.useBoundary}</p>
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
        <p className="eyebrow">说得好听，也要说得负责</p>
        <h2 id="marketing-guardrail-title">三句话，先替这瓶饮料守住</h2>
        <p>创意可以大胆；配方、营养和功效，等检测结果出来再说。</p>
      </div>
      <div className="guardrail-grid">
        <article><span>01</span><h3>普通饮料，安心讲口感</h3><p>把酸甜、茶香和气泡讲清楚；保健、预防或治疗留给有证据的专业产品。</p></article>
        <article><span>02</span><h3>“无糖、低糖”要检测</h3><p>现行 GB 28050-2011：液体低糖 ≤ 5g/100mL；无糖 ≤ 0.5g/100mL。</p></article>
        <article><span>03</span><h3>新标签规则提前准备</h3><p>GB 28050-2025 将于 2027-03-16 实施；现在可以适配，但不能说它已经生效。</p></article>
      </div>
    </section>
  )
}

function getPublicSourcesForTrend(trendId: string): VerifiedSource[] {
  const marketSources = getVerifiedSourcesByCategory('市场')
  const brandSources = getVerifiedSourcesByCategory('品牌')

  if (trendId === 'trend-daily-electrolyte' || trendId === 'trend-tea-fizz') return marketSources.slice(0, 2)
  if (trendId === 'trend-low-caffeine-focus' || trendId === 'trend-emotional-relief') return [marketSources[1], marketSources[0]]
  if (trendId === 'trend-oriental-aroma' || trendId === 'trend-herbal-relaxation') return [marketSources[0], brandSources[0]]
  return marketSources.slice(0, 2)
}

export function TrendInsights() {
  const { selectedTrendId, selectTrend } = useAppState()
  const [showEvidence, setShowEvidence] = useState(false)
  const selectedTrend = getTrendById(selectedTrendId)
  const selectedSources = getPublicSourcesForTrend(selectedTrend.id)

  function handleSelectTrend(trendId: string) {
    selectTrend(trendId)
    setShowEvidence(false)
  }

  return (
    <div className="trend-dashboard">
      <div className="demo-notice real-data-notice">
        <ClimateGlyph name="spark" />
        <strong>这里的市场数字，都能点回原文</strong>
        <p>数字来自公开报告；口味和产品方向由 AI 整理，仍要经过打样和真人测试。</p>
      </div>

      <section aria-labelledby="trend-life-title" className="trend-visual-stories">
        <header>
          <div>
            <p className="eyebrow">先走进生活，再看数字</p>
            <h2 id="trend-life-title">一瓶饮料，先在这些时刻被需要</h2>
          </div>
          <p>画面帮助我们找到场景，公开资料帮助我们判断方向，最后再把答案交给真实试喝。</p>
        </header>
        <div>
          {trendVisualStories.map((story, index) => (
            <article key={story.src}>
              <img alt={story.alt} decoding="async" loading="lazy" src={assetUrl(story.src)} />
              <span>0{index + 1}</span>
              <div>
                <small>{story.eyebrow}</small>
                <h3>{story.title}</h3>
                <p>{story.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="platform-sources-title" className="trend-panel source-panel real-facts-panel">
        <div className="section-heading">
          <div><p className="eyebrow">先看市场，再做创意</p><h2 id="platform-sources-title">六个真数字，把机会讲明白</h2></div>
          <span>公开资料 · 核对至 {VERIFIED_RESEARCH_DATE}</span>
        </div>
        <div className="source-grid real-fact-grid">
          {publicMarketFacts.map((fact) => (
            <article className="source-card real-fact-card" key={`${fact.value}-${fact.label}`}>
              <strong>{fact.value}</strong>
              <h3>{fact.label}</h3>
              <p>{fact.detail}</p>
              <a href={fact.sourceUrl} rel="noopener noreferrer" target="_blank">查看来源</a>
            </article>
          ))}
        </div>
      </section>

      <div className="trend-content-grid">
        <section aria-labelledby="trend-ranking-title" className="trend-panel ranking-panel">
          <div className="section-heading compact">
            <div><p className="eyebrow">把资料变成产品灵感</p><h2 id="trend-ranking-title">10 个值得继续试的方向</h2></div>
            <span>AI 整理 · 非市场排名</span>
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
                <span className="trend-rank-copy"><strong>{trend.name}</strong><small>{trend.category}</small></span>
                <span className="trend-direction-cue">看看</span>
              </button>
            ))}
          </div>
        </section>

        <div className="trend-detail-column">
          <section className="trend-panel trend-hero">
            <div className="trend-hero-heading">
              <div><p className="eyebrow">基于公开资料的产品机会</p><h2>{selectedTrend.name}</h2></div>
              <span className="concept-inference-badge">创意推演 · 等待真人验证</span>
            </div>
            <p className="trend-summary">{selectedTrend.summary}</p>
          </section>

          <div className="insight-grid">
            <section aria-labelledby="scene-distribution-title" className="trend-panel insight-card scene-card">
              <p className="eyebrow">先从这一刻切进去</p>
              <h3 id="scene-distribution-title">它适合出现在哪些时候？</h3>
              <div className="scene-chip-list">
                {selectedTrend.scenes.map((scene) => <span key={scene.label}>{scene.label}</span>)}
              </div>
              <small>这些场景来自创意工作坊，真人偏好占比会在快测后补上。</small>
            </section>

            <section aria-labelledby="pain-points-title" className="trend-panel insight-card pain-card">
              <p className="eyebrow">产品要照顾的犹豫</p><h3 id="pain-points-title">大家可能会在意什么？</h3>
              <ul>{selectedTrend.painPoints.map((painPoint) => <li key={painPoint}>{painPoint}</li>)}</ul>
            </section>

            <section aria-labelledby="competitor-opportunity-title" className="trend-panel insight-card opportunity-card">
              <p className="eyebrow">我们准备这样回应</p><h3 id="competitor-opportunity-title">下一轮打样，先试哪三件事？</h3>
              <ul>{selectedTrend.opportunities.map((opportunity) => <li key={opportunity}>{opportunity}</li>)}</ul>
            </section>
          </div>

          <section className="trend-panel evidence-control">
            <div><p className="eyebrow">不靠“听说”</p><h3>这条创意参考了哪些公开资料？</h3><p>展开就能看到原文、日期，以及我们没有越过的边界。</p></div>
            <button className="evidence-toggle" onClick={() => setShowEvidence((visible) => !visible)} type="button">
              {showEvidence ? '先收起来' : '展开看看出处'}
            </button>
          </section>

          {showEvidence ? (
            <section aria-label={`${selectedTrend.name}公开资料`} className="evidence-list">
              <div className="evidence-list-heading"><span>{selectedSources.length} 条可追溯资料</span><span>核对至 {VERIFIED_RESEARCH_DATE}</span></div>
              {selectedSources.map((source, index) => (
                <article className="evidence-item" key={source.url}>
                  <span className="evidence-index">E{String(index + 1).padStart(2, '0')}</span>
                  <div><h4><a href={source.url} rel="noopener noreferrer" target="_blank">{source.title}</a></h4><p>{source.supports}</p></div>
                  <div className="evidence-meta"><span>{source.publishedOrAccessed}</span></div>
                </article>
              ))}
            </section>
          ) : null}
        </div>
      </div>

      <VerifiedResearch />
      <MarketingComplianceGuardrail />
    </div>
  )
}
