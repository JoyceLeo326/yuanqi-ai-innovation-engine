import { useState } from 'react'

import { useAppState } from '../../state/AppStateContext'
import { ConceptBrandSystem } from '../concepts/ConceptBrandSystem'
import { getCandidateById } from '../concepts/demo-candidates'

const kpis = [
  { label: '候选产品', value: '3 款', note: '趋势证据驱动概念池' },
  { label: 'AI 陪审角色', value: '9 位', note: '5 类消费者 + 4 类企业角色' },
  { label: '首轮快测', value: '48 人', note: '立项前轻量验证演示' },
  { label: '二轮验证', value: '240 人', note: '量产素材固定演示样本' },
] as const

const agentGroups = [
  { code: 'A01', name: '趋势洞察 Agent', responsibility: '聚合趋势信号、消费场景与证据可信度', output: '趋势机会与候选方向' },
  { code: 'A02', name: '产品策略 Agent', responsibility: '编排产品概念、定价、渠道与营销素材', output: '可验证产品与全渠道素材' },
  { code: 'A03', name: '消费者陪审 Agent', responsibility: '模拟角色意见并汇总双轮验证反馈', output: '评分、风险与版本建议' },
  { code: 'A04', name: '项目协同 Agent', responsibility: '将决策结论映射为文档、审批与任务记录', output: '可追踪协同执行包' },
] as const

const nextStepByStage = {
  'trend-discovery': '确认趋势机会，进入候选产品概念对比。',
  'product-concept': '锁定候选概念并生成轻量营销原型。',
  'light-marketing': '确认轻量原型，运行 AI 新品陪审团。',
  'first-validation': '完成 48 人快测演示并确认立项。',
  'project-approval': '确认立项，解锁量产营销素材。',
  'mass-marketing': '生成全渠道量产素材包。',
  'second-validation': '发起 240 人第二轮验证演示。',
  'feedback-loop': '应用反馈并生成 V1.1 决策基线。',
  'feishu-collaboration': '进入飞书连接模拟，编排文档、审批与任务。',
} as const

export function OverviewDashboard({ onOpenFeishu }: { onOpenFeishu: () => void }) {
  const {
    candidates,
    feedbackLoop,
    loadCompleteCase,
    resetDemo,
    selectedCandidateId,
    workflow,
  } = useAppState()
  const [demoStatus, setDemoStatus] = useState('演示已就绪，可逐步操作或载入完整案例')
  const candidate = getCandidateById(candidates, selectedCandidateId)
  const currentScore = feedbackLoop.scoreHistory.at(-1)?.score ?? 0
  const currentStage = workflow.stages.find((stage) => stage.id === workflow.currentStage)

  const handleLoadCompleteCase = () => {
    loadCompleteCase()
    setDemoStatus('完整案例已载入，已进入飞书协同阶段')
    onOpenFeishu()
  }

  const handleReset = () => {
    resetDemo()
    setDemoStatus('演示状态已重置，可从趋势洞察重新开始')
  }

  return (
    <div className="overview-dashboard">
      <section className="overview-hero">
        <div className="overview-hero-copy">
          <div className="overview-positioning">
            <p className="eyebrow">COMPETITION EDITION / END-TO-END DECISION OS</p>
            <span>AI 驱动的饮品新品闭环决策与协同系统</span>
            <h2>{candidate.name}</h2>
            <p>从趋势证据、产品概念、营销素材和双轮验证，到版本回流与协同执行，用一套共享状态串联新品决策。</p>
            <div className="overview-current-case">
              <strong>{feedbackLoop.currentVersion}</strong>
              <span>综合指数 {currentScore}</span>
              <small>当前阶段：{currentStage?.label}</small>
            </div>
          </div>
          <div className="overview-demo-controls">
            <p className="eyebrow">FLOW CONTROL</p>
            <strong>3 分钟完整演示路径</strong>
            <p>逐步体验每个决策门禁，或载入青梅盐主案例直接演示协同闭环。</p>
            <div>
              <button className="secondary" onClick={handleReset} type="button">从头演示</button>
              <button onClick={handleLoadCompleteCase} type="button">一键载入完整案例</button>
            </div>
            <span aria-live="polite" role="status">{demoStatus}</span>
          </div>
        </div>
        <figure className="overview-concept-visual">
          <img
            alt="青梅盐气泡轻补水、白桃乌龙轻醒气泡茶与荔枝薄荷冰感气泡水三款 AI 生成概念饮品组合图"
            height="1024"
            loading="eager"
            src="/concept-drinks-hero.webp"
            width="1536"
          />
          <ConceptBrandSystem
            className="overview-brand-system"
            flavorLabels={['青梅盐气', '白桃乌龙', '荔枝薄荷']}
          />
          <figcaption>AI 生成概念图 · 非上市产品</figcaption>
        </figure>
      </section>

      <section aria-label="关键 KPI" className="overview-kpis">
        {kpis.map((kpi) => <article key={kpi.label}><span>{kpi.label}</span><strong>{kpi.value}</strong><p>{kpi.note}</p></article>)}
      </section>

      <section aria-labelledby="overview-workflow-title" className="overview-workflow-card">
        <div className="overview-section-heading">
          <div><p className="eyebrow">NINE-STAGE CLOSED LOOP</p><h3 id="overview-workflow-title">九阶段创新闭环</h3></div>
          <span>当前：{currentStage?.label}</span>
        </div>
        <ol>{workflow.stages.map((stage, index) => <li className={stage.status} key={stage.id}><span>{String(index + 1).padStart(2, '0')}</span><strong>{stage.label}</strong><small>{stage.status === 'completed' ? '已完成' : stage.status === 'active' ? '进行中' : '待推进'}</small></li>)}</ol>
      </section>

      <section aria-labelledby="agent-orchestration-title" className="agent-orchestration-card">
        <div className="overview-section-heading"><div><p className="eyebrow">MULTI-AGENT ORCHESTRATION</p><h3 id="agent-orchestration-title">四类 Agent 编排</h3></div><span>共享候选 · 共享版本 · 共享证据</span></div>
        <div>{agentGroups.map((agent) => <article key={agent.code}><span>{agent.code}</span><strong>{agent.name}</strong><p>{agent.responsibility}</p><small>输出：{agent.output}</small></article>)}</div>
      </section>

      <div className="overview-bottom-grid">
        <section aria-labelledby="risk-source-title" className="overview-insight-card risk-source-card">
          <div className="overview-section-heading"><div><p className="eyebrow">RISK & PROVENANCE</p><h3 id="risk-source-title">风险与来源</h3></div><span>演示数据</span></div>
          <div className="risk-source-columns">
            <article><strong>关键风险</strong><ul>{candidate.risks.map((risk) => <li key={risk}>{risk}</li>)}<li>固定演示样本与 AI 模拟意见不能替代真实市场研究。</li></ul></article>
            <article><strong>证据来源</strong><ul>{candidate.trendEvidence.map((evidence) => <li key={evidence.trendId}>{evidence.label} · {evidence.signal}</li>)}<li>双轮验证指标均明确标注为确定性演示数据。</li></ul></article>
          </div>
        </section>
        <section aria-labelledby="next-action-title" className="overview-insight-card next-action-card">
          <div className="overview-section-heading"><div><p className="eyebrow">RECOMMENDED NEXT</p><h3 id="next-action-title">下一步行动</h3></div><span>{workflow.currentStage}</span></div>
          <strong>{nextStepByStage[workflow.currentStage]}</strong>
          <p>当前候选：{candidate.name} · {feedbackLoop.currentVersion} · 综合指数 {currentScore}</p>
          <ul>
            <li>所有流程动作均有前置门禁并写入共享状态。</li>
            <li>所有 AI、真人样本与连接能力均明确标注来源。</li>
            <li>完整案例可随时重置，重复载入不会叠加记录。</li>
          </ul>
        </section>
      </div>
    </div>
  )
}
