import { getCandidateById } from '../concepts/demo-candidates'
import { getJuryReview } from '../jury/demo-jury'
import { useAppState } from '../../state/AppStateContext'
import { secondRoundSample } from './demo-second-round'

const quickTestMetrics = [
  { label: '购买意愿', value: 75, note: '愿意或非常愿意尝试' },
  { label: '口味期待', value: 79, note: '对风味组合表示期待' },
  { label: '价格接受', value: 68, note: '接受建议零售价' },
  { label: '概念清晰', value: 83, note: '能复述核心利益点' },
] as const

const sampleSegments = [
  { label: '18–24 岁', count: 18 },
  { label: '25–30 岁', count: 16 },
  { label: '31–35 岁', count: 14 },
] as const

export function FirstRoundValidation() {
  const {
    candidates,
    applyFeedbackLoop,
    confirmProjectApproval,
    feedbackLoop,
    firstRoundQuickTest,
    juryReview,
    launchFirstRoundQuickTest,
    massProductionUnlocked,
    massMarketing,
    projectApproval,
    selectedCandidateId,
    secondRoundValidation,
    launchSecondRoundValidation,
  } = useAppState()
  const candidate = getCandidateById(candidates, selectedCandidateId)
  const review = getJuryReview(candidate)
  const juryComplete = juryReview.candidateId === candidate.id && juryReview.status === 'completed'
  const quickTestComplete =
    firstRoundQuickTest.candidateId === candidate.id && firstRoundQuickTest.status === 'completed'
  const projectApproved = projectApproval.candidateId === candidate.id && projectApproval.status === 'approved'
  const massAssetsGenerated = massMarketing.candidateId === candidate.id && massMarketing.status === 'generated'
  const secondRoundComplete =
    secondRoundValidation.candidateId === candidate.id && secondRoundValidation.status === 'completed'
  const feedbackApplied = feedbackLoop.candidateId === candidate.id && feedbackLoop.status === 'applied'

  return (
    <div className="validation-workbench">
      <div className="validation-source-banner">
        <span className="metric-provenance">演示数据</span>
        <div>
          <strong>第一轮 · 立项前轻量验证</strong>
          <p>AI 模拟反馈与真人快测演示样本分区呈现；页面不包含任何真实市场调研结论。</p>
        </div>
      </div>

      <section className="validation-hero">
        <div>
          <p className="eyebrow">ROUND 01 / PRE-PROJECT VALIDATION</p>
          <h2>{candidate.name}</h2>
          <p>验证产品概念 + 轻量营销原型是否值得进入立项与量产素材阶段。</p>
        </div>
        <ol className="validation-progress">
          <li className={juryComplete ? 'completed' : 'active'}>AI 陪审</li>
          <li className={quickTestComplete ? 'completed' : juryComplete ? 'active' : ''}>48 人快测演示</li>
          <li className={projectApproved ? 'completed' : quickTestComplete ? 'active' : ''}>确认立项</li>
        </ol>
      </section>

      <div className="validation-columns">
        <section aria-labelledby="ai-feedback-title" className="validation-panel ai-feedback-panel">
          <div className="validation-panel-heading">
            <div>
              <p className="eyebrow">AI FEEDBACK</p>
              <h3 id="ai-feedback-title">AI 模拟反馈</h3>
            </div>
            <span className="source-badge ai-source">AI 模拟验证</span>
          </div>
          {juryComplete ? (
            <div className="ai-feedback-body">
              <div className="ai-feedback-index">
                <strong>{review.projectIndex}</strong>
                <span>综合立项指数</span>
              </div>
              <p>{review.recommendation}</p>
              <ul>
                {review.suggestions.slice(0, 3).map((suggestion) => (
                  <li key={suggestion}>{suggestion}</li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="validation-waiting">
              <strong>等待 AI 陪审团完成评审</strong>
              <p>完成后将在此同步综合指数、风险和首轮验证建议。</p>
            </div>
          )}
        </section>

        <section className="validation-panel quick-test-control">
          <div className="validation-panel-heading">
            <div>
              <p className="eyebrow">FIXED SAMPLE · NOT LIVE RESEARCH</p>
              <h3>48 人真人快测演示</h3>
            </div>
            <span className="source-badge human-source">真人样本 · 演示</span>
          </div>
          <div className="quick-test-copy">
            <p>模拟招募 48 名目标人群，对产品概念、包装方向和轻量话术进行快速反馈。</p>
            <strong>这是确定性演示结果，不是实际招募或真实调研。</strong>
          </div>
          <button disabled={!juryComplete || quickTestComplete} onClick={launchFirstRoundQuickTest} type="button">
            {quickTestComplete ? '48 人真人快测演示已完成' : '发起 48 人真人快测演示'}
          </button>
        </section>
      </div>

      {quickTestComplete ? (
        <section aria-label="48 人真人快测演示结果" className="human-result-panel">
          <div className="human-result-heading">
            <div>
              <p className="eyebrow">FIXED SAMPLE · NOT LIVE RESEARCH</p>
              <h3>48 人真人快测演示结果</h3>
            </div>
            <div className="human-provenance">
              <span className="source-badge human-source">真人验证结果 · 演示样本</span>
              <strong>非真实调研</strong>
            </div>
          </div>
          <div className="human-result-grid">
            <div className="sample-profile">
              <strong>样本量 48 人</strong>
              <div>
                {sampleSegments.map((segment) => (
                  <span key={segment.label}>
                    {segment.label}<b>{segment.count} 人</b>
                  </span>
                ))}
              </div>
            </div>
            {quickTestMetrics.map((metric) => (
              <article key={metric.label}>
                <span>{metric.label}</span>
                <strong>{metric.value}%</strong>
                <p>{metric.note}</p>
              </article>
            ))}
          </div>
          <div className="human-feedback-themes">
            <span>高频正向：清爽不甜、场景明确、包装有记忆点</span>
            <span>待验证：风味强度、功能感知、价格接受</span>
          </div>
        </section>
      ) : null}

      <section className={projectApproved ? 'approval-bar approved' : 'approval-bar'}>
        <div>
          <p className="eyebrow">PROJECT GATE</p>
          <strong>{projectApproved ? '已确认立项 · 量产阶段已解锁' : '综合 AI 模拟与真人快测演示结果后确认立项'}</strong>
          <span>{massProductionUnlocked ? '共享 workflow 已推进至量产营销；可在营销工坊生成经审批的全渠道素材包。' : '尚未解锁量产阶段。'}</span>
        </div>
        <button disabled={!quickTestComplete || projectApproved} onClick={confirmProjectApproval} type="button">
          {projectApproved ? '项目已确认立项' : '确认立项并解锁量产阶段'}
        </button>
      </section>

      <section className="second-round-control">
        <div>
          <p className="eyebrow">ROUND 02 / MASS ASSET VALIDATION</p>
          <h2>第二轮 · 量产素材验证</h2>
          <p>针对 {candidate.name} 的 V1.0 全渠道素材包，验证购买、复购、分享与概念记忆。</p>
          <span className="source-badge human-source">240 人固定演示样本</span>
        </div>
        <div className="second-round-gate-state">
          <span>前置门禁</span>
          <strong>{massAssetsGenerated ? '量产素材已生成，可发起验证' : '等待经审批的量产素材包'}</strong>
        </div>
        <button disabled={!massAssetsGenerated || secondRoundComplete} onClick={launchSecondRoundValidation} type="button">
          {secondRoundComplete ? '第二轮 240 人验证演示已完成' : '发起第二轮 240 人验证演示'}
        </button>
      </section>

      {secondRoundComplete ? (
        <section aria-label="第二轮验证结果" className="second-round-results">
          <div className="human-result-heading">
            <div><p className="eyebrow">ROUND 02 RESULT / FIXED SAMPLE · NOT LIVE RESEARCH</p><h3>第二轮验证结果</h3></div>
            <div className="human-provenance"><span className="source-badge human-source">240 人固定演示样本</span><strong>非真实调研</strong></div>
          </div>
          <div className="second-round-body">
            <section aria-labelledby="sample-distribution-title" className="sample-distribution">
              <h4 id="sample-distribution-title">样本分布</h4>
              <div>{secondRoundSample.distributions.map((distribution) => (
                <article key={distribution.dimension}><strong>{distribution.dimension}</strong>{distribution.segments.map((segment) => <span key={segment}>{segment}</span>)}</article>
              ))}</div>
            </section>
            <div className="round-two-metrics">
              {secondRoundSample.metrics.map((metric) => <article key={metric.label}><span>{metric.label}</span><strong>{metric.value}%</strong><p>{metric.note}</p></article>)}
            </div>
            <section aria-labelledby="feedback-themes-title" className="round-two-themes">
              <h4 id="feedback-themes-title">反馈主题</h4>
              <div>{secondRoundSample.themes.map((theme) => <article key={theme.label}><span>{theme.share}</span><strong>{theme.label}</strong><p>{theme.insight}</p></article>)}</div>
            </section>
          </div>
        </section>
      ) : null}

      <section aria-label="反馈回流与版本对比" className={feedbackApplied ? 'feedback-loop-panel applied' : 'feedback-loop-panel'}>
        <div className="feedback-loop-heading">
          <div><p className="eyebrow">FEEDBACK LOOP / VERSION HISTORY</p><h3>反馈回流与版本对比</h3></div>
          <span className="metric-provenance">演示数据</span>
        </div>
        <div className="version-score-flow">
          {feedbackLoop.scoreHistory.map((record, index) => (
            <article key={record.version}>
              <span>{record.version}</span><strong>{record.score}</strong><small>综合指数</small>
              {index === 0 ? <b aria-hidden="true">→</b> : null}
            </article>
          ))}
          {!feedbackApplied ? <article className="pending-version"><span>V1.1</span><strong>--</strong><small>等待回流</small></article> : null}
        </div>
        {feedbackApplied ? (
          <div className="feedback-records">
            {feedbackLoop.trendFeedbackRecords.map((record) => (
              <article key={record.id}>
                <div><strong>趋势反馈记录</strong><span>{record.id}</span></div>
                <p>{record.signal}</p><p>{record.decision}</p>
                <small>来源：二轮固定演示样本 {record.sampleSize} 人 · 关联趋势 {record.trendIds.join(' / ')}</small>
              </article>
            ))}
          </div>
        ) : <p className="feedback-loop-waiting">二轮验证完成后，可将反馈主题一次性回写为 V1.1 产品版本、评分历史与趋势记录。</p>}
        <button disabled={!secondRoundComplete || feedbackApplied} onClick={applyFeedbackLoop} type="button">
          {feedbackApplied ? 'V1.1 反馈已回流' : '应用反馈并生成 V1.1'}
        </button>
      </section>
    </div>
  )
}
