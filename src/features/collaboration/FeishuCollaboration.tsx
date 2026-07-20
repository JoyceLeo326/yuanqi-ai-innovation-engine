import { useAppState } from '../../state/AppStateContext'
import { getCandidateById } from '../concepts/demo-candidates'
import { getCollaborationPackage } from './demo-collaboration'

function ConnectionBadge() {
  return <span className="feishu-simulation-badge">飞书连接模拟</span>
}

function SectionHeading({ id, title }: { id: string; title: string }) {
  return (
    <div className="collaboration-section-heading">
      <h3 id={id}>{title}</h3>
      <ConnectionBadge />
    </div>
  )
}

export function FeishuCollaboration() {
  const {
    assignTasks,
    candidates,
    createProjectDoc,
    enableReminders,
    feedbackLoop,
    feishuSync,
    launchApproval,
    selectedCandidateId,
    syncBitable,
    workflow,
  } = useAppState()
  const candidate = getCandidateById(candidates, selectedCandidateId)
  const score = feedbackLoop.scoreHistory.at(-1)?.score ?? 0
  const collaborationPackage = getCollaborationPackage(candidate, feedbackLoop.currentVersion, score)
  const ready =
    feedbackLoop.candidateId === candidate.id &&
    feedbackLoop.status === 'applied' &&
    workflow.currentStage === 'feishu-collaboration'
  const displayedTasks = feishuSync.tasks.items.length > 0 ? feishuSync.tasks.items : collaborationPackage.plannedTasks
  const displayedReminders =
    feishuSync.reminders.rules.length > 0 ? feishuSync.reminders.rules : collaborationPackage.reminderRules
  const latestAction = feishuSync.timeline.at(-1)?.action
  const liveStatus = latestAction
    ? latestAction === '启用自动提醒模拟'
      ? '自动提醒模拟已启用'
      : `${latestAction}已完成，下一协同动作已解锁`
    : ready
      ? '协同前置条件已完成，可创建立项建议书'
      : '等待第二轮反馈回流完成后解锁协同动作'

  return (
    <div className="collaboration-workbench">
      <div className="feishu-disclaimer">
        <ConnectionBadge />
        <strong>本页仅生成确定性演示记录，不会写入真实飞书</strong>
        <p>文档、多维表、审批、任务与提醒均为前端连接模拟，不代表已调用飞书 API。</p>
      </div>

      <section className="collaboration-hero">
        <div>
          <p className="eyebrow">COLLABORATION PACKAGE / {collaborationPackage.packageId}</p>
          <h2>{candidate.name} · {feedbackLoop.currentVersion}</h2>
          <p>{candidate.emotionalValue}。将产品、验证、营销与版本结论编排为可追踪的跨职能协同包。</p>
        </div>
        <div className="collaboration-score"><span>当前决策基线</span><strong>综合指数 {score}</strong><small>版本 {feedbackLoop.currentVersion} · 演示数据</small></div>
        <div aria-live="polite" className="collaboration-live-status" role="status">{liveStatus}</div>
      </section>

      <section aria-label="飞书连接模拟动作" className="collaboration-actions">
        <article><span>01 / DOC</span><strong>立项建议书</strong><p>门禁：V1.1 反馈回流完成</p><button disabled={!ready || feishuSync.projectDoc.status === 'created'} onClick={createProjectDoc} type="button">{feishuSync.projectDoc.status === 'created' ? '立项建议书已创建' : '创建立项建议书'}</button></article>
        <article><span>02 / BITABLE</span><strong>候选产品多维表</strong><p>门禁：建议书演示记录已创建</p><button disabled={feishuSync.projectDoc.status !== 'created' || feishuSync.bitable.status === 'synced'} onClick={syncBitable} type="button">{feishuSync.bitable.status === 'synced' ? '候选产品多维表已同步' : '同步候选产品多维表'}</button></article>
        <article><span>03 / APPROVAL</span><strong>跨职能审批</strong><p>门禁：多维表演示记录已同步</p><button disabled={feishuSync.bitable.status !== 'synced' || feishuSync.approval.status === 'launched'} onClick={launchApproval} type="button">{feishuSync.approval.status === 'launched' ? '飞书审批模拟已发起' : '发起飞书审批模拟'}</button></article>
        <article><span>04 / TASKS</span><strong>职责与任务</strong><p>门禁：审批模拟已发起</p><button disabled={feishuSync.approval.status !== 'launched' || feishuSync.tasks.status === 'assigned'} onClick={assignTasks} type="button">{feishuSync.tasks.status === 'assigned' ? 'Joyce 与 Jerry 任务已分派' : '分派 Joyce 与 Jerry 任务'}</button></article>
        <article><span>05 / REMINDER</span><strong>自动提醒</strong><p>门禁：任务演示记录已分派</p><button disabled={feishuSync.tasks.status !== 'assigned' || feishuSync.reminders.status === 'enabled'} onClick={enableReminders} type="button">{feishuSync.reminders.status === 'enabled' ? '自动提醒模拟已启用' : '启用自动提醒模拟'}</button></article>
      </section>

      <div className="collaboration-primary-grid">
        <section aria-labelledby="project-doc-title" className="collaboration-card project-doc-card">
          <SectionHeading id="project-doc-title" title="立项建议书摘要" />
          <div className="record-meta"><span>{feishuSync.projectDoc.documentId ?? '待创建演示记录 ID'}</span><b>{feishuSync.projectDoc.status === 'created' ? '已创建' : '待门禁完成'}</b></div>
          <dl>{collaborationPackage.projectSummary.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
        </section>

        <section aria-labelledby="bitable-title" className="collaboration-card bitable-card">
          <SectionHeading id="bitable-title" title="候选产品多维表" />
          <div className="record-meta"><span>候选 / 验证 / 版本统一视图</span><b>{feishuSync.bitable.status === 'synced' ? `${feishuSync.bitable.recordCount} 条演示记录` : '同步预览'}</b></div>
          <div className="bitable-preview" role="table" aria-label="候选产品多维表预览">
            <div className="bitable-row bitable-header" role="row"><span role="columnheader">维度</span><span role="columnheader">当前值</span><span role="columnheader">来源</span></div>
            {collaborationPackage.bitableRows.map((row) => <div className="bitable-row" key={row.dimension} role="row"><strong role="cell">{row.dimension}</strong><span role="cell">{row.value}</span><small role="cell">{row.source}</small></div>)}
          </div>
        </section>
      </div>

      <div className="collaboration-secondary-grid">
        <section aria-labelledby="validation-records-title" className="collaboration-card validation-records-card">
          <SectionHeading id="validation-records-title" title="双轮验证记录" />
          <div>{collaborationPackage.validationRecords.map((record) => <article key={record.round}><strong>{record.round}</strong><span>{record.sample}</span><p>{record.outcome}</p><small>{record.provenance} · 演示记录</small></article>)}</div>
        </section>
        <section aria-labelledby="approval-nodes-title" className="collaboration-card approval-nodes-card">
          <SectionHeading id="approval-nodes-title" title="审批节点" />
          <div>{collaborationPackage.approvalNodes.map((node, index) => <article key={node.role}><span>{String(index + 1).padStart(2, '0')}</span><div><strong>{node.role}</strong><p>{node.decision}</p><small>{node.evidence}</small></div><b>{feishuSync.approval.status === 'launched' ? '已发起' : '待发起'}</b></article>)}</div>
        </section>
      </div>

      <section aria-labelledby="responsibilities-title" className="collaboration-card responsibilities-card">
        <SectionHeading id="responsibilities-title" title="职责分工" />
        <div>{collaborationPackage.responsibilities.map((person) => <article key={person.owner}><header><strong>{person.owner}</strong><span>{person.role}</span></header><ul>{person.scope.map((item) => <li key={item}>{item}</li>)}</ul><p>交付：{person.deliverable}</p></article>)}</div>
      </section>

      <div className="collaboration-secondary-grid">
        <section aria-labelledby="task-board-title" className="collaboration-card task-board-card">
          <SectionHeading id="task-board-title" title="任务看板" />
          <div>{displayedTasks.map((task) => <article key={task.id}><span>{task.owner}</span><div><strong>{task.title}</strong><small>{task.id} · {task.responsibility}</small></div><time>{task.dueAt}</time><b>{feishuSync.tasks.status === 'assigned' ? '待办' : '待分派'}</b></article>)}</div>
        </section>
        <section aria-labelledby="reminders-title" className="collaboration-card reminders-card">
          <SectionHeading id="reminders-title" title="自动提醒" />
          <div className="reminder-state"><span>{feishuSync.reminders.status === 'enabled' ? '已启用' : '规则预览'}</span><strong>三级节点提醒</strong><small>飞书连接模拟 · 不发送真实消息</small></div>
          <ol>{displayedReminders.map((rule, index) => <li key={rule}><span>{String(index + 1).padStart(2, '0')}</span>{rule}</li>)}</ol>
        </section>
      </div>

      <section aria-labelledby="timeline-title" className="collaboration-card collaboration-timeline-card">
        <SectionHeading id="timeline-title" title="执行时间线" />
        {feishuSync.timeline.length > 0 ? (
          <ol>{feishuSync.timeline.map((record) => <li key={record.id}><time>{record.timestamp}</time><div><strong>{record.action}</strong><p>{record.detail}</p><small>{record.actor} · {record.id}</small></div><span>演示记录</span></li>)}</ol>
        ) : (
          <div className="timeline-empty"><strong>尚未生成协同执行记录</strong><p>按上方门禁顺序执行后，文档、数据、审批、任务和提醒动作将在此留痕。</p></div>
        )}
      </section>
    </div>
  )
}
