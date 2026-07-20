import { getCandidateById } from '../concepts/demo-candidates'
import { getJuryReview, type JuryRole } from './demo-jury'
import { useAppState } from '../../state/AppStateContext'

function SourceBadge({ children }: { children: string }) {
  return <span className="source-badge ai-source">{children}</span>
}

function RoleCard({ role }: { role: JuryRole }) {
  return (
    <article className="jury-role-card">
      <div className="role-card-heading">
        <span>{role.code}</span>
        <strong>{role.name}</strong>
        <b>{role.score}</b>
      </div>
      <p>{role.opinion}</p>
      <small>关注：{role.concern}</small>
    </article>
  )
}

export function AiJury() {
  const { candidates, juryReview, lightMarketingPrototype, runAiJuryReview, selectedCandidateId } = useAppState()
  const candidate = getCandidateById(candidates, selectedCandidateId)
  const review = getJuryReview(candidate)
  const prototypeConfirmed =
    lightMarketingPrototype.candidateId === candidate.id && lightMarketingPrototype.status === 'confirmed'
  const reviewComplete = juryReview.candidateId === candidate.id && juryReview.status === 'completed'

  return (
    <div className="jury-workbench">
      <div className="demo-notice">
        <span aria-hidden="true">AI JURY STUDIO / AI SIMULATION</span>
        <strong>本页基础产品与评分数据均为演示数据</strong>
        <p>陪审员是 AI 模拟角色，结果仅用于演示决策流程，不代表真实消费者或企业结论。</p>
      </div>

      <section className="jury-run-panel">
        <div>
          <p className="eyebrow">MULTI-AGENT REVIEW / {candidate.code}</p>
          <h2>{candidate.name}</h2>
          <p>基于已选产品概念与轻量营销原型，运行消费者和企业双侧 AI 陪审。</p>
        </div>
        <div className="jury-run-state">
          <SourceBadge>AI 模拟验证</SourceBadge>
          <strong>{reviewComplete ? 'AI 陪审团评审已完成' : prototypeConfirmed ? '已就绪，等待运行评审' : '请先确认轻量营销原型'}</strong>
        </div>
        <button disabled={!prototypeConfirmed || reviewComplete} onClick={runAiJuryReview} type="button">
          {reviewComplete ? '评审结果已锁定' : '运行 AI 新品陪审团'}
        </button>
      </section>

      {reviewComplete ? (
        <>
          <section className="jury-scoreboard">
            <section aria-label="产品力评分" className="power-score product-score">
              <span>PRODUCT POWER</span>
              <h3>产品力评分</h3>
              <strong>{review.productPower}</strong>
              <small>/ 100 · <SourceBadge>AI 模拟验证</SourceBadge></small>
            </section>
            <section aria-label="营销力评分" className="power-score marketing-score">
              <span>MARKETING POWER</span>
              <h3>营销力评分</h3>
              <strong>{review.marketingPower}</strong>
              <small>/ 100 · <SourceBadge>AI 模拟验证</SourceBadge></small>
            </section>
            <article className="project-index-card">
              <span>PROJECT INDEX</span>
              <h3>综合立项指数</h3>
              <strong>{review.projectIndex}</strong>
              <p>{review.recommendation}</p>
              <SourceBadge>AI 模拟验证</SourceBadge>
            </article>
          </section>

          <section aria-label="六维评分" className="dimension-panel">
            <div className="jury-section-heading">
              <div>
                <p className="eyebrow">SIX-DIMENSION SCORE</p>
                <h3>六维评审矩阵</h3>
              </div>
              <SourceBadge>AI 模拟验证</SourceBadge>
            </div>
            <div className="dimension-grid">
              {review.dimensions.map((dimension) => (
                <article key={dimension.id}>
                  <div>
                    <strong>{dimension.label}</strong>
                    <b>{dimension.score}</b>
                  </div>
                  <div aria-hidden="true" className="dimension-track">
                    <span style={{ width: `${dimension.score}%` }} />
                  </div>
                  <p>{dimension.note}</p>
                </article>
              ))}
            </div>
          </section>

          <section aria-label="角色意见" className="role-opinion-panel">
            <div className="jury-section-heading">
              <div>
                <p className="eyebrow">ROLE OPINIONS</p>
                <h3>角色意见</h3>
              </div>
              <SourceBadge>AI 模拟验证</SourceBadge>
            </div>
            <section aria-label="AI 消费者陪审员" className="role-group">
              <h4>AI 消费者陪审员 · 5 席</h4>
              <div className="consumer-role-grid">
                {review.consumerRoles.map((role) => (
                  <RoleCard key={role.name} role={role} />
                ))}
              </div>
            </section>
            <section aria-label="AI 企业陪审员" className="role-group">
              <h4>AI 企业陪审员 · 4 席</h4>
              <div className="enterprise-role-grid">
                {review.enterpriseRoles.map((role) => (
                  <RoleCard key={role.name} role={role} />
                ))}
              </div>
            </section>
          </section>

          <div className="jury-actions-grid">
            <section aria-labelledby="jury-risks-title" className="jury-insight-card risk">
              <div className="jury-section-heading">
                <div>
                  <p className="eyebrow">RISK REGISTER</p>
                  <h3 id="jury-risks-title">评审风险</h3>
                </div>
                <SourceBadge>AI 模拟验证</SourceBadge>
              </div>
              <ul>
                {review.risks.map((risk) => (
                  <li key={risk}>{risk}</li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="jury-suggestions-title" className="jury-insight-card suggestion">
              <div className="jury-section-heading">
                <div>
                  <p className="eyebrow">OPTIMIZATION</p>
                  <h3 id="jury-suggestions-title">优化建议</h3>
                </div>
                <SourceBadge>AI 模拟验证</SourceBadge>
              </div>
              <ol>
                {review.suggestions.map((suggestion) => (
                  <li key={suggestion}>{suggestion}</li>
                ))}
              </ol>
            </section>
          </div>
        </>
      ) : (
        <section className="jury-empty-state">
          <SourceBadge>AI 模拟验证</SourceBadge>
          <h3>评审尚未运行</h3>
          <p>确认轻量营销原型后，即可生成九位 AI 陪审员的双维评分与角色意见。</p>
        </section>
      )}
    </div>
  )
}
