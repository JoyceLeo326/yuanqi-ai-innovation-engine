import { getCandidateById } from '../concepts/demo-candidates'
import { getJuryReview } from '../jury/demo-jury'
import { useAppState } from '../../state/AppStateContext'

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
    confirmProjectApproval,
    firstRoundQuickTest,
    juryReview,
    launchFirstRoundQuickTest,
    massProductionUnlocked,
    projectApproval,
    selectedCandidateId,
  } = useAppState()
  const candidate = getCandidateById(candidates, selectedCandidateId)
  const review = getJuryReview(candidate)
  const juryComplete = juryReview.candidateId === candidate.id && juryReview.status === 'completed'
  const quickTestComplete =
    firstRoundQuickTest.candidateId === candidate.id && firstRoundQuickTest.status === 'completed'
  const projectApproved = projectApproval.candidateId === candidate.id && projectApproval.status === 'approved'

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
              <p className="eyebrow">HUMAN QUICK TEST DEMO</p>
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
              <p className="eyebrow">DEMO HUMAN SAMPLE RESULT</p>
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
          <span>{massProductionUnlocked ? '共享 workflow 已推进至量产营销；素材将在 Task 5 中生成。' : '尚未解锁量产阶段。'}</span>
        </div>
        <button disabled={!quickTestComplete || projectApproved} onClick={confirmProjectApproval} type="button">
          {projectApproved ? '项目已确认立项' : '确认立项并解锁量产阶段'}
        </button>
      </section>
    </div>
  )
}
