import { useState } from 'react'

import { useAppState } from '../../state/AppStateContext'
import { ProductVisual } from '../concepts/ProductVisual'
import { getCandidateById, type CandidateProduct } from '../concepts/demo-candidates'
import { getMassMarketingPackage } from './demo-mass-marketing'

function DemoBadge() {
  return <span className="metric-provenance">演示数据</span>
}

function AssetHeading({ index, eyebrow, id, title }: { index: string; eyebrow: string; id: string; title: string }) {
  return (
    <div className="asset-card-heading">
      <span>{index}</span>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h3 id={id}>{title}</h3>
      </div>
      <DemoBadge />
    </div>
  )
}

function ValidationMarketing({ candidate }: { candidate: CandidateProduct }) {
  const { confirmLightMarketingPrototype, generateLightMarketingPrototype, lightMarketingPrototype } = useAppState()
  const prototype = candidate.marketingPrototype
  const status = lightMarketingPrototype.candidateId === candidate.id ? lightMarketingPrototype.status : 'draft'

  return (
    <>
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
          <DemoBadge />
        </div>
      </section>

      <div className="marketing-assets-grid">
        <section aria-labelledby="xiaohongshu-title" className="marketing-asset-card title-asset">
          <AssetHeading eyebrow="SEEDING COPY" id="xiaohongshu-title" index="01" title="小红书种草标题" />
          <ol>
            {prototype.xiaohongshuTitles.map((title) => <li key={title}>{title}</li>)}
          </ol>
        </section>
        <section aria-labelledby="packaging-direction-title" className="marketing-asset-card packaging-asset">
          <AssetHeading eyebrow="PACKAGING DIRECTION" id="packaging-direction-title" index="02" title="包装视觉方向" />
          <p>{prototype.packagingDirection}</p>
          <ul className="packaging-detail-list">
            {prototype.packagingDetails.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
        </section>
        <section aria-labelledby="script-title" className="marketing-asset-card script-asset">
          <AssetHeading eyebrow="15S VIDEO" id="script-title" index="03" title="15 秒口播框架" />
          <ol className="script-timeline">
            {prototype.script15Seconds.map((beat) => (
              <li key={beat.time}><time>{beat.time}</time><span>{beat.line}</span></li>
            ))}
          </ol>
        </section>
        <section aria-labelledby="scenario-talk-title" className="marketing-asset-card talk-asset">
          <AssetHeading eyebrow="SCENARIO TALK TRACK" id="scenario-talk-title" index="04" title="场景话术" />
          <div className="talk-track-list">
            {prototype.scenarioTalkTracks.map((talkTrack) => (
              <article key={talkTrack.scenario}><strong>{talkTrack.scenario}</strong><p>{talkTrack.line}</p></article>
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
          <button onClick={generateLightMarketingPrototype} type="button">生成轻量营销原型</button>
        ) : status === 'generated' ? (
          <button onClick={confirmLightMarketingPrototype} type="button">确认轻量营销原型</button>
        ) : (
          <button disabled type="button">轻量营销原型已确认</button>
        )}
      </section>
    </>
  )
}

function MassMarketing({ candidate }: { candidate: CandidateProduct }) {
  const {
    generateMassMarketingAssets,
    massMarketing,
    massProductionUnlocked,
    projectApproval,
  } = useAppState()
  const approved =
    projectApproval.candidateId === candidate.id && projectApproval.status === 'approved' && massProductionUnlocked
  const generated = massMarketing.candidateId === candidate.id && massMarketing.status === 'generated'
  const marketingPackage = getMassMarketingPackage(candidate)

  if (!approved) {
    return (
      <>
        <section className="mass-marketing-gate">
          <span>PROJECT GATE / LOCKED</span>
          <h2>量产营销尚未解锁</h2>
          <p>需完成当前候选产品的首轮验证与立项审批，避免未获批概念进入量产传播链路。</p>
          <small>当前候选：{candidate.name} · {candidate.code}</small>
        </section>
        <section className="prototype-action-bar locked-action">
          <div><p className="eyebrow">MASS PRODUCTION GATE</p><strong>审批通过后方可生成可追溯量产素材包</strong></div>
          <button disabled type="button">生成量产营销素材</button>
        </section>
      </>
    )
  }

  return (
    <>
      <section className="marketing-hero mass-marketing-hero">
        <div className="marketing-mode-copy">
          <span className="marketing-mode">量产模式 · 全渠道素材包</span>
          <p className="eyebrow">APPROVED CONCEPT / {candidate.code}</p>
          <h2>{candidate.name}</h2>
          <p>{candidate.emotionalValue}。素材包继承当前候选的风味、场景、渠道与轻量原型结论。</p>
          <div className="trace-line">追溯 ID：{marketingPackage.id} · 来源版本：{marketingPackage.version}</div>
        </div>
        <ProductVisual candidate={candidate} compact />
        <div className={`prototype-status ${generated ? 'confirmed' : 'generated'}`}>
          <span>量产素材状态</span>
          <strong>{generated ? '全渠道素材包已生成' : '立项已通过，可生成'}</strong>
          <DemoBadge />
        </div>
      </section>

      <div className="mass-assets-grid">
        <section aria-labelledby="mass-video-title" className="mass-asset-card mass-video-card">
          <AssetHeading eyebrow="SHORT VIDEO STORYBOARD" id="mass-video-title" index="M01" title="抖音 / 小红书短视频分镜" />
          <div className="storyboard-platforms">
            {marketingPackage.videoStoryboards.map((storyboard) => (
              <article key={storyboard.platform}>
                <header><strong>{storyboard.platform} · {storyboard.duration}</strong><span>{storyboard.objective}</span></header>
                <ol>
                  {storyboard.shots.map((shot) => (
                    <li key={`${storyboard.platform}-${shot.time}`}>
                      <time>{shot.time}</time><p>{shot.visual}</p><small>{shot.audio}</small><b>{shot.overlay}</b>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="poster-copy-title" className="mass-asset-card poster-copy-card">
          <AssetHeading eyebrow="POSTER COPY" id="poster-copy-title" index="M02" title="海报文案" />
          <div className="poster-copy"><strong>{marketingPackage.posterCopy.headline}</strong><h4>{marketingPackage.posterCopy.subhead}</h4><p>{marketingPackage.posterCopy.proof}</p><span>{marketingPackage.posterCopy.cta}</span></div>
        </section>

        <section aria-labelledby="detail-page-title" className="mass-asset-card detail-page-card">
          <AssetHeading eyebrow="PDP STRUCTURE" id="detail-page-title" index="M03" title="详情页结构" />
          <ol>{marketingPackage.detailPageSections.map((section) => <li key={section.order}><span>{String(section.order).padStart(2, '0')}</span><div><strong>{section.title}</strong><p>{section.content}</p></div></li>)}</ol>
        </section>

        <section aria-labelledby="packaging-copy-title" className="mass-asset-card packaging-copy-card">
          <AssetHeading eyebrow="PACKAGING COPY" id="packaging-copy-title" index="M04" title="包装正背面文案" />
          <div className="packaging-copy-sides">
            <article><strong>正面 FRONT</strong>{marketingPackage.packagingCopy.front.map((line) => <p key={line}>{line}</p>)}</article>
            <article><strong>背面 BACK</strong>{marketingPackage.packagingCopy.back.map((line) => <p key={line}>{line}</p>)}</article>
          </div>
        </section>

        <section aria-labelledby="channel-talk-title" className="mass-asset-card channel-talk-card">
          <AssetHeading eyebrow="CHANNEL ENABLEMENT" id="channel-talk-title" index="M05" title="渠道话术" />
          <div>{marketingPackage.channelTalkTracks.map((track) => <article key={track.channel}><span>{track.channel}</span><strong>{track.role}</strong><p>{track.script}</p></article>)}</div>
        </section>

        <section aria-labelledby="content-matrix-title" className="mass-asset-card content-matrix-card">
          <AssetHeading eyebrow="AUDIENCE × SCENE × CONTENT" id="content-matrix-title" index="M06" title="人群 × 场景 × 内容矩阵" />
          <div className="matrix-table" role="table" aria-label="人群场景内容矩阵">
            <div className="matrix-row matrix-header" role="row"><span role="columnheader">人群</span><span role="columnheader">场景</span><span role="columnheader">内容</span><span role="columnheader">形式 / CTA</span></div>
            {marketingPackage.contentMatrix.map((row) => (
              <div className="matrix-row" key={`${row.audience}-${row.scene}`} role="row"><strong role="cell">{row.audience}</strong><span role="cell">{row.scene}</span><p role="cell">{row.content}</p><span role="cell">{row.format}<b>{row.cta}</b></span></div>
            ))}
          </div>
        </section>
      </div>

      <section className="prototype-action-bar mass-action-bar">
        <div><p className="eyebrow">TRACEABLE OUTPUT / {marketingPackage.id}</p><strong>{generated ? '量产素材包已写入共享状态，可进入第二轮验证' : '生成后锁定 V1.0 素材基线并推进第二轮验证'}</strong></div>
        <button disabled={generated} onClick={generateMassMarketingAssets} type="button">{generated ? '量产营销素材已生成' : '生成量产营销素材'}</button>
      </section>
    </>
  )
}

export function MarketingWorkshop() {
  const { candidates, selectedCandidateId } = useAppState()
  const [mode, setMode] = useState<'validation' | 'mass'>('validation')
  const candidate = getCandidateById(candidates, selectedCandidateId)

  return (
    <div className="marketing-workbench">
      <div className="demo-notice">
        <span aria-hidden="true">CREATIVE STUDIO / SIMULATED DATA</span>
        <strong>本页全部营销内容均为演示数据</strong>
        <p>素材按候选产品与流程版本结构化生成，正式投放前仍需完成品牌、法务与产品合规审核。</p>
      </div>
      <div aria-label="营销素材版本" className="marketing-mode-switch" role="group">
        <button aria-pressed={mode === 'validation'} onClick={() => setMode('validation')} type="button">验证版</button>
        <button aria-pressed={mode === 'mass'} onClick={() => setMode('mass')} type="button">量产版</button>
      </div>
      {mode === 'validation' ? <ValidationMarketing candidate={candidate} /> : <MassMarketing candidate={candidate} />}
    </div>
  )
}
