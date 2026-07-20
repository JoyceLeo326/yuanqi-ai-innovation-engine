import { getCandidateById } from '../concepts/demo-candidates'
import { getJuryReview, type JuryRole } from './demo-jury'
import { useAppState } from '../../state/AppStateContext'

const juryPerspectiveVisuals = [
  {
    alt: '大学生、健身用户和办公白领三种生活视角',
    copy: '课间、训练后、午后三点，同一种口味会遇见完全不同的身体感受和生活节奏。',
    roles: ['大学生', '健身用户', '办公白领'],
    src: '/jury/perspectives-life.webp',
    title: '先听听，真正会喝的人',
  },
  {
    alt: '内容分享者、货架消费者和产品经理三种消费决策视角',
    copy: '有人先被画面种草，有人会比较价格，也有人追问这款产品为什么值得被留下。',
    roles: ['内容分享', '价格判断', '产品取舍'],
    src: '/jury/perspectives-decisions.webp',
    title: '拿起一瓶之前，心里各有一杆秤',
  },
  {
    alt: '饮料研发、品牌设计和渠道运营三种产品落地视角',
    copy: '配方要好喝，品牌要好记，冰柜里还要一眼被看见。三个环节一起顺起来，故事才走得到货架。',
    roles: ['配方研发', '品牌表达', '渠道运营'],
    src: '/jury/perspectives-operations.webp',
    title: '再看看，把它做好的人',
  },
] as const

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
      <section className="jury-visual-hero">
        <img alt="九位不同生活视角围坐讨论三款饮料" src="/scenes/ai-jury-roundtable.webp" />
        <div>
          <p className="eyebrow">九种生活，九种说法</p>
          <h2>同一瓶，听见九种生活</h2>
          <p>先让不同视角把问题说开，再把真正的答案交给真人试喝。</p>
          <SourceBadge>AI 角色模拟</SourceBadge>
        </div>
      </section>

      <section aria-labelledby="jury-perspective-title" className="jury-perspective-gallery">
        <header>
          <div><p className="eyebrow">九个人，各自站在自己的生活里</p><h2 id="jury-perspective-title">一张圆桌，慢慢听完三组声音</h2></div>
          <SourceBadge>AI 角色模拟</SourceBadge>
        </header>
        <div className="jury-perspective-grid">
          {juryPerspectiveVisuals.map((visual, index) => (
            <article key={visual.src}>
              <div className="jury-perspective-image">
                <img alt={visual.alt} decoding="async" loading="lazy" src={visual.src} />
                <span>0{index + 1}</span>
              </div>
              <div className="jury-perspective-copy">
                <h3>{visual.title}</h3>
                <p>{visual.copy}</p>
                <ul aria-label={`${visual.title}包含的视角`}>
                  {visual.roles.map((role) => <li key={role}>{role}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="jury-run-panel">
        <div>
          <p className="eyebrow">大家要聊的是 / {candidate.code}</p>
          <h2>{candidate.name}</h2>
          <p>一边站在喝的人这边，一边站在做产品的团队这边，听听两边各自怎么想。</p>
        </div>
        <div className="jury-run-state">
          <SourceBadge>AI 角色模拟</SourceBadge>
          <strong>{reviewComplete ? '9 位 AI 都聊完了' : prototypeConfirmed ? '故事准备好了，随时可以开聊' : '先为这瓶饮料准备一个故事'}</strong>
        </div>
        <button disabled={!prototypeConfirmed || reviewComplete} onClick={runAiJuryReview} type="button">
          {reviewComplete ? '大家的意见都在这里' : '请 9 位 AI 来聊聊'}
        </button>
      </section>

      {reviewComplete ? (
        <>
          <section className="jury-scoreboard">
            <section aria-label="产品本身打几分" className="power-score product-score">
              <span>PRODUCT POWER</span>
              <h3>产品本身打几分</h3>
              <strong>{review.productPower}</strong>
              <small>/ 100 · <SourceBadge>AI 角色模拟</SourceBadge></small>
            </section>
            <section aria-label="故事好不好记" className="power-score marketing-score">
              <span>MARKETING POWER</span>
              <h3>故事好不好记</h3>
              <strong>{review.marketingPower}</strong>
              <small>/ 100 · <SourceBadge>AI 角色模拟</SourceBadge></small>
            </section>
            <article className="project-index-card">
              <span>PROJECT INDEX</span>
              <h3>值不值得继续</h3>
              <strong>{review.projectIndex}</strong>
              <p>{review.recommendation}</p>
              <SourceBadge>AI 角色模拟</SourceBadge>
            </article>
          </section>

          <section aria-label="六维评分" className="dimension-panel">
            <div className="jury-section-heading">
              <div>
                <p className="eyebrow">换 6 个角度再看看</p>
                <h3>6 个角度，一起看</h3>
              </div>
              <SourceBadge>AI 角色模拟</SourceBadge>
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

          <section aria-label="每个人怎么说" className="role-opinion-panel">
            <div className="jury-section-heading">
              <div>
                <p className="eyebrow">九种生活，九种说法</p>
                <h3>听听每个人怎么说</h3>
              </div>
              <SourceBadge>AI 角色模拟</SourceBadge>
            </div>
            <section aria-label="AI 消费者陪审员" className="role-group">
              <h4>站在“想喝的人”这边 · 5 位</h4>
              <div className="consumer-role-grid">
                {review.consumerRoles.map((role) => (
                  <RoleCard key={role.name} role={role} />
                ))}
              </div>
            </section>
            <section aria-label="AI 企业陪审员" className="role-group">
              <h4>站在“要把它做好的人”这边 · 4 位</h4>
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
                  <p className="eyebrow">有人会担心什么</p>
                  <h3 id="jury-risks-title">还要小心这几件事</h3>
                </div>
                <SourceBadge>AI 角色模拟</SourceBadge>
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
                  <p className="eyebrow">下一版可以更好</p>
                  <h3 id="jury-suggestions-title">试着这样改一改</h3>
                </div>
                <SourceBadge>AI 角色模拟</SourceBadge>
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
          <SourceBadge>AI 角色模拟</SourceBadge>
          <h3>大家还没开始聊</h3>
          <p>先准备好这瓶饮料的故事，再邀请 9 位 AI 角色说说喜欢什么、担心什么。</p>
        </section>
      )}
    </div>
  )
}
