import { useState } from 'react'

import { ClimateGlyph } from '../../components/ClimateGlyph'
import { useAppState } from '../../state/AppStateContext'
import { ClimateJourney } from '../climate/ClimateJourney'
import { getCandidateById } from '../concepts/demo-candidates'

const experienceNumbers = [
  { value: '3', label: '3 款气候产品', note: '每款都有独立瓶身和故事' },
  { value: '6', label: '6 个公开市场数字', note: '每个都能点回原文' },
  { value: '9', label: '9 个 AI 观察视角', note: '先做创意试评，真人反馈待补' },
  { value: '2', label: '2 轮真人快测方案', note: '已经备好，等待真实反馈' },
] as const

const agentGroups = [
  { code: '01', icon: 'spark', name: '趋势侦探', responsibility: '找到正在升温的情绪和场景' },
  { code: '02', icon: 'leaf', name: '产品搭子', responsibility: '把灵感变成风味和包装' },
  { code: '03', icon: 'cloud', name: 'AI 试喝团', responsibility: '先说出喜欢、犹豫和担心' },
  { code: '04', icon: 'rain', name: '飞书小助手', responsibility: '把结论整理成下一步待办' },
] as const

type OverviewDashboardProps = {
  onOpenFeishu: () => void
  onOpenJury: () => void
  onOpenTrends: () => void
  onOpenValidation?: () => void
}

export function OverviewDashboard({
  onOpenFeishu,
  onOpenJury,
  onOpenTrends,
  onOpenValidation = () => undefined,
}: OverviewDashboardProps) {
  const { candidates, feedbackLoop, loadCompleteCase, resetDemo, selectedCandidateId, workflow } = useAppState()
  const [demoStatus, setDemoStatus] = useState('幕后伙伴都准备好了')
  const candidate = getCandidateById(candidates, selectedCandidateId)
  const currentStage = workflow.stages.find((stage) => stage.id === workflow.currentStage)

  const handleLoadCompleteCase = () => {
    loadCompleteCase()
    setDemoStatus('完整结局准备好了，带你去飞书看看')
    onOpenFeishu()
  }

  const handleReset = () => {
    resetDemo()
    setDemoStatus('又是新的一天，从第一种气候开始吧')
  }

  return (
    <div className="overview-dashboard climate-overview">
      <ClimateJourney
        onOpenJury={onOpenJury}
        onOpenTrends={onOpenTrends}
        onOpenValidation={onOpenValidation}
      />

      <div className="experience-bridge" aria-label="体验路径">
        <span><b>01</b> 选今天的感觉</span>
        <i aria-hidden="true" />
        <span><b>02</b> 看它变成饮料</span>
        <i aria-hidden="true" />
        <span><b>03</b> 听听大家怎么说</span>
      </div>

      <details className="advanced-system" data-testid="advanced-system">
        <summary>
          <span aria-hidden="true" className="advanced-orbit"><ClimateGlyph name="spark" /></span>
          <span>
            <strong>想看看这段体验是怎么做出来的？</strong>
            <small>灵感、产品、试喝反馈和飞书里的下一步都在这里</small>
          </span>
          <b aria-hidden="true">＋</b>
        </summary>

        <div className="advanced-system-content">
          <section aria-label="四个数字，刚好看懂" className="experience-numbers">
            {experienceNumbers.map((item) => (
              <article key={item.label}>
                <strong>{item.value}</strong>
                <div><span>{item.label}</span><small>{item.note}</small></div>
              </article>
            ))}
          </section>

          <section aria-labelledby="overview-workflow-title" className="story-workflow">
            <div className="advanced-section-heading">
              <div><span>从灵感到下一轮</span><h3 id="overview-workflow-title">九步，把好点子送进真人测试</h3></div>
              <small>现在走到：{currentStage?.label}</small>
            </div>
            <ol>
              {workflow.stages.map((stage, index) => (
                <li className={stage.status} key={stage.id}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <i aria-hidden="true" />
                  <strong>{stage.label}</strong>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="agent-orchestration-title" className="story-agents">
            <div className="advanced-section-heading">
              <div><span>THE INVISIBLE CREW</span><h3 id="agent-orchestration-title">四位 AI 搭档，在幕后接力</h3></div>
              <small>你只管感受故事，繁琐的事交给它们</small>
            </div>
            <div className="story-agent-grid">
              {agentGroups.map((agent) => (
                <article key={agent.code}>
                  <span aria-hidden="true"><ClimateGlyph name={agent.icon} /></span>
                  <small>{agent.code}</small>
                  <strong>{agent.name}</strong>
                  <p>{agent.responsibility}</p>
                </article>
              ))}
            </div>
          </section>

          <div className="advanced-bottom-grid">
            <section aria-labelledby="risk-source-title" className="evidence-pocket">
              <div className="advanced-section-heading">
                <div><span>HONEST BY DESIGN</span><h3 id="risk-source-title">还有哪些事，我们不确定？</h3></div>
                <small>知道多少，就诚实地说多少</small>
              </div>
              <div className="evidence-pocket-grid">
                <article>
                  <strong>这瓶还要验证什么</strong>
                  <ul>{candidate.risks.map((risk) => <li key={risk}>{risk}</li>)}</ul>
                </article>
                <article>
                  <strong>为什么先做它</strong>
                  <ul>{candidate.trendEvidence.map((evidence) => <li key={evidence.trendId}>{evidence.label} · {evidence.signal}</li>)}</ul>
                </article>
              </div>
              <p>AI 只能帮我们提前发现问题；产品喜不喜欢、愿不愿意买，必须等真人快测来回答。</p>
            </section>

            <aside className="complete-case-card">
              <span>完整体验</span>
              <h3>想直接看看完整交付？</h3>
              <p>{candidate.name} · {feedbackLoop.currentVersion} · 故事、产品和协作都在里面</p>
              <div>
                <button className="secondary" onClick={handleReset} type="button">从头再玩一次</button>
                <button onClick={handleLoadCompleteCase} type="button">直接看完整交付</button>
              </div>
              <small aria-live="polite" role="status">{demoStatus}</small>
            </aside>
          </div>
        </div>
      </details>
    </div>
  )
}
