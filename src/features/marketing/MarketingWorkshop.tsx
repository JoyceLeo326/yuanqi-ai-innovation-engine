import { ProductVisual } from '../concepts/ProductVisual'
import { getCandidateById } from '../concepts/demo-candidates'
import { useAppState } from '../../state/AppStateContext'

export function MarketingWorkshop() {
  const {
    candidates,
    selectedCandidateId,
    lightMarketingPrototype,
    generateLightMarketingPrototype,
    confirmLightMarketingPrototype,
  } = useAppState()
  const candidate = getCandidateById(candidates, selectedCandidateId)
  const prototype = candidate.marketingPrototype
  const status = lightMarketingPrototype.candidateId === candidate.id ? lightMarketingPrototype.status : 'draft'

  return (
    <div className="marketing-workbench">
      <div className="demo-notice">
        <span aria-hidden="true">DEMO CREATIVE LAB</span>
        <strong>本页全部营销内容均为演示数据</strong>
        <p>当前仅生成首轮验证所需轻量素材，不代表正式发布或量产版本。</p>
      </div>

      <section className="marketing-hero">
        <div className="marketing-mode-copy">
          <span className="marketing-mode">验证模式 · 轻量营销原型</span>
          <p className="eyebrow">SELECTED CONCEPT / {candidate.code}</p>
          <h2>{candidate.name}</h2>
          <blockquote>{prototype.slogan}</blockquote>
          <p>用最小完整创意组合验证概念吸引力、传播语言与包装方向。</p>
        </div>
        <ProductVisual candidate={candidate} compact />
        <div className={`prototype-status ${status}`}>
          <span>原型状态</span>
          <strong>
            {status === 'draft' ? '轻量原型待生成' : status === 'generated' ? '轻量原型已生成' : '轻量原型已确认'}
          </strong>
          <span className="metric-provenance">演示数据</span>
        </div>
      </section>

      <div className="marketing-assets-grid">
        <section aria-labelledby="xiaohongshu-title" className="marketing-asset-card title-asset">
          <div className="asset-card-heading">
            <span>01</span>
            <div>
              <p className="eyebrow">SEEDING COPY</p>
              <h3 id="xiaohongshu-title">小红书种草标题</h3>
            </div>
            <span className="metric-provenance">演示数据</span>
          </div>
          <ol>
            {prototype.xiaohongshuTitles.map((title) => (
              <li key={title}>{title}</li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="packaging-direction-title" className="marketing-asset-card packaging-asset">
          <div className="asset-card-heading">
            <span>02</span>
            <div>
              <p className="eyebrow">PACKAGING DIRECTION</p>
              <h3 id="packaging-direction-title">包装视觉方向</h3>
            </div>
            <span className="metric-provenance">演示数据</span>
          </div>
          <p>{prototype.packagingDirection}</p>
          <ul className="packaging-detail-list">
            {prototype.packagingDetails.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="script-title" className="marketing-asset-card script-asset">
          <div className="asset-card-heading">
            <span>03</span>
            <div>
              <p className="eyebrow">15S VIDEO</p>
              <h3 id="script-title">15 秒口播框架</h3>
            </div>
            <span className="metric-provenance">演示数据</span>
          </div>
          <ol className="script-timeline">
            {prototype.script15Seconds.map((beat) => (
              <li key={beat.time}>
                <time>{beat.time}</time>
                <span>{beat.line}</span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="scenario-talk-title" className="marketing-asset-card talk-asset">
          <div className="asset-card-heading">
            <span>04</span>
            <div>
              <p className="eyebrow">SCENARIO TALK TRACK</p>
              <h3 id="scenario-talk-title">场景话术</h3>
            </div>
            <span className="metric-provenance">演示数据</span>
          </div>
          <div className="talk-track-list">
            {prototype.scenarioTalkTracks.map((talkTrack) => (
              <article key={talkTrack.scenario}>
                <strong>{talkTrack.scenario}</strong>
                <p>{talkTrack.line}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <section className="prototype-action-bar">
        <div>
          <p className="eyebrow">NEXT ACTION</p>
          <strong>{status === 'confirmed' ? '轻量原型已锁定，可供首轮验证使用' : '确认素材组合后写入共享工作流状态'}</strong>
        </div>
        {status === 'draft' ? (
          <button onClick={generateLightMarketingPrototype} type="button">
            生成轻量营销原型
          </button>
        ) : status === 'generated' ? (
          <button onClick={confirmLightMarketingPrototype} type="button">
            确认轻量营销原型
          </button>
        ) : (
          <button disabled type="button">
            轻量营销原型已确认
          </button>
        )}
      </section>
    </div>
  )
}
