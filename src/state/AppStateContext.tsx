import { createContext, type ReactNode, useCallback, useContext, useMemo, useState } from 'react'

import { getRecommendedCandidateIdForTrend } from '../features/concepts/demo-candidates'
import {
  createFeedbackLoopState,
  createCompleteCaseState,
  createInitialAppState,
  createInitialFeishuSyncState,
  getCandidateBaselineScore,
  type AppState,
} from './app-state'

type AppStateContextValue = AppState & {
  selectTrend: (trendId: string) => void
  selectCandidate: (candidateId: string) => void
  generateLightMarketingPrototype: () => void
  confirmLightMarketingPrototype: () => void
  runAiJuryReview: () => void
  launchFirstRoundQuickTest: () => void
  confirmProjectApproval: () => void
  generateMassMarketingAssets: () => void
  launchSecondRoundValidation: () => void
  applyFeedbackLoop: () => void
  createProjectDoc: () => void
  syncBitable: () => void
  launchApproval: () => void
  assignTasks: () => void
  enableReminders: () => void
  loadCompleteCase: () => void
  resetDemo: () => void
}

const AppStateContext = createContext<AppStateContextValue | null>(null)

function advanceWorkflow(state: AppState, currentStage: AppState['workflow']['currentStage']) {
  const activeIndex = state.workflow.stages.findIndex((stage) => stage.id === currentStage)

  return {
    currentStage,
    stages: state.workflow.stages.map((stage, index) => ({
      ...stage,
      status: index < activeIndex ? ('completed' as const) : index === activeIndex ? ('active' as const) : ('pending' as const),
    })),
  }
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(createInitialAppState)
  const selectTrend = useCallback((trendId: string) => {
    setState((current) => {
      const selectedCandidateId = getRecommendedCandidateIdForTrend(
        current.candidates,
        trendId,
        current.selectedCandidateId,
      )

      return {
        ...current,
        selectedTrendId: trendId,
        selectedCandidateId,
        lightMarketingPrototype: { candidateId: null, status: 'draft' },
        juryReview: { candidateId: null, status: 'not-run' },
        firstRoundQuickTest: { candidateId: null, sampleSize: 0, status: 'not-started' },
        projectApproval: { candidateId: null, status: 'pending' },
        massProductionUnlocked: false,
        massMarketing: { candidateId: null, status: 'locked' },
        secondRoundValidation: { candidateId: null, sampleSize: 0, status: 'not-started' },
        feedbackLoop: createFeedbackLoopState(selectedCandidateId),
        feishuSync: createInitialFeishuSyncState(),
        workflow: advanceWorkflow(current, 'product-concept'),
      }
    })
  }, [])
  const selectCandidate = useCallback((candidateId: string) => {
    setState((current) => {
      if (!current.candidates.some((candidate) => candidate.id === candidateId)) {
        return current
      }

      if (
        current.selectedCandidateId === candidateId &&
        current.workflow.currentStage !== 'trend-discovery' &&
        current.workflow.currentStage !== 'product-concept'
      ) {
        return current
      }

      return {
        ...current,
        selectedCandidateId: candidateId,
        lightMarketingPrototype:
          current.lightMarketingPrototype.candidateId === candidateId
            ? current.lightMarketingPrototype
            : { candidateId: null, status: 'draft' },
        juryReview: { candidateId: null, status: 'not-run' },
        firstRoundQuickTest: { candidateId: null, sampleSize: 0, status: 'not-started' },
        projectApproval: { candidateId: null, status: 'pending' },
        massProductionUnlocked: false,
        massMarketing: { candidateId: null, status: 'locked' },
        secondRoundValidation: { candidateId: null, sampleSize: 0, status: 'not-started' },
        feedbackLoop: createFeedbackLoopState(candidateId),
        feishuSync: createInitialFeishuSyncState(),
        workflow: advanceWorkflow(current, 'light-marketing'),
      }
    })
  }, [])
  const generateLightMarketingPrototype = useCallback(() => {
    setState((current) => ({
      ...current,
      lightMarketingPrototype: {
        candidateId: current.selectedCandidateId,
        status: 'generated',
      },
      juryReview: { candidateId: null, status: 'not-run' },
      firstRoundQuickTest: { candidateId: null, sampleSize: 0, status: 'not-started' },
      projectApproval: { candidateId: null, status: 'pending' },
      massProductionUnlocked: false,
      massMarketing: { candidateId: null, status: 'locked' },
      secondRoundValidation: { candidateId: null, sampleSize: 0, status: 'not-started' },
      feedbackLoop: createFeedbackLoopState(current.selectedCandidateId),
      feishuSync: createInitialFeishuSyncState(),
      workflow: advanceWorkflow(current, 'light-marketing'),
    }))
  }, [])
  const confirmLightMarketingPrototype = useCallback(() => {
    setState((current) => {
      if (
        current.lightMarketingPrototype.candidateId !== current.selectedCandidateId ||
        current.lightMarketingPrototype.status !== 'generated'
      ) {
        return current
      }

      return {
        ...current,
        lightMarketingPrototype: {
          candidateId: current.selectedCandidateId,
          status: 'confirmed',
        },
        workflow: advanceWorkflow(current, 'first-validation'),
      }
    })
  }, [])
  const runAiJuryReview = useCallback(() => {
    setState((current) => {
      if (
        current.lightMarketingPrototype.candidateId !== current.selectedCandidateId ||
        current.lightMarketingPrototype.status !== 'confirmed'
      ) {
        return current
      }

      return {
        ...current,
        juryReview: { candidateId: current.selectedCandidateId, status: 'completed' },
        workflow: advanceWorkflow(current, 'first-validation'),
      }
    })
  }, [])
  const launchFirstRoundQuickTest = useCallback(() => {
    setState((current) => {
      if (current.juryReview.candidateId !== current.selectedCandidateId || current.juryReview.status !== 'completed') {
        return current
      }

      return {
        ...current,
        firstRoundQuickTest: {
          candidateId: current.selectedCandidateId,
          sampleSize: 48,
          status: 'completed',
        },
        workflow: advanceWorkflow(current, 'project-approval'),
      }
    })
  }, [])
  const confirmProjectApproval = useCallback(() => {
    setState((current) => {
      if (
        current.firstRoundQuickTest.candidateId !== current.selectedCandidateId ||
        current.firstRoundQuickTest.status !== 'completed'
      ) {
        return current
      }

      return {
        ...current,
        projectApproval: { candidateId: current.selectedCandidateId, status: 'approved' },
        massProductionUnlocked: true,
        massMarketing: { candidateId: current.selectedCandidateId, status: 'ready' },
        workflow: advanceWorkflow(current, 'mass-marketing'),
      }
    })
  }, [])
  const generateMassMarketingAssets = useCallback(() => {
    setState((current) => {
      const approved =
        current.projectApproval.candidateId === current.selectedCandidateId &&
        current.projectApproval.status === 'approved' &&
        current.massProductionUnlocked
      const ready =
        current.massMarketing.candidateId === current.selectedCandidateId && current.massMarketing.status === 'ready'

      if (!approved || !ready) {
        return current
      }

      return {
        ...current,
        massMarketing: { candidateId: current.selectedCandidateId, status: 'generated' },
        workflow: advanceWorkflow(current, 'second-validation'),
      }
    })
  }, [])
  const launchSecondRoundValidation = useCallback(() => {
    setState((current) => {
      if (
        current.massMarketing.candidateId !== current.selectedCandidateId ||
        current.massMarketing.status !== 'generated' ||
        current.secondRoundValidation.status === 'completed'
      ) {
        return current
      }

      return {
        ...current,
        secondRoundValidation: {
          candidateId: current.selectedCandidateId,
          sampleSize: 240,
          status: 'completed',
        },
        workflow: advanceWorkflow(current, 'feedback-loop'),
      }
    })
  }, [])
  const applyFeedbackLoop = useCallback(() => {
    setState((current) => {
      if (
        current.secondRoundValidation.candidateId !== current.selectedCandidateId ||
        current.secondRoundValidation.status !== 'completed' ||
        current.feedbackLoop.status === 'applied'
      ) {
        return current
      }

      const candidate = current.candidates.find((item) => item.id === current.selectedCandidateId)
      if (!candidate) {
        return current
      }

      const baselineScore = getCandidateBaselineScore(candidate.id)
      const revisedScore = candidate.id === 'candidate-plum-salt' ? 92 : Math.min(100, baselineScore + 2)

      return {
        ...current,
        feedbackLoop: {
          candidateId: candidate.id,
          status: 'applied',
          currentVersion: 'V1.1',
          scoreHistory: [
            { version: 'V1.0', score: baselineScore },
            { version: 'V1.1', score: revisedScore },
          ],
          trendFeedbackRecords: [
            {
              id: `feedback-${candidate.id}-v1-1`,
              source: 'second-round-demo',
              sampleSize: 240,
              trendIds: candidate.trendEvidence.map((evidence) => evidence.trendId),
              signal: '概念记忆 84%，分享意愿 72%；清爽风味与场景表达形成稳定记忆。',
              decision:
                candidate.id === 'candidate-plum-salt'
                  ? '青梅盐感下调，包装正面强化轻补水场景，渠道首购话术保留酸爽记忆点。'
                  : `优化${candidate.flavor}的强度表达，并强化${candidate.scenario}的首购理由。`,
            },
          ],
        },
        workflow: advanceWorkflow(current, 'feishu-collaboration'),
        feishuSync: createInitialFeishuSyncState(),
      }
    })
  }, [])
  const createProjectDoc = useCallback(() => {
    setState((current) => {
      const ready =
        current.feedbackLoop.candidateId === current.selectedCandidateId &&
        current.feedbackLoop.status === 'applied' &&
        current.workflow.currentStage === 'feishu-collaboration'
      if (!ready || current.feishuSync.projectDoc.status === 'created') {
        return current
      }

      const candidate = current.candidates.find((item) => item.id === current.selectedCandidateId)
      if (!candidate) {
        return current
      }
      const documentId = `DOC-DEMO-${candidate.code.split(' / ')[0]}-${current.feedbackLoop.currentVersion.replace('.', '')}`

      return {
        ...current,
        feishuSync: {
          ...current.feishuSync,
          projectDoc: { status: 'created', documentId },
          timeline: [
            ...current.feishuSync.timeline,
            {
              id: 'timeline-01-project-doc',
              action: '创建立项建议书',
              detail: `已生成${candidate.name} ${current.feedbackLoop.currentVersion} 立项建议书演示记录。`,
              actor: '项目协同 Agent',
              timestamp: '2026-07-20 09:00',
              source: 'feishu-connection-simulation',
            },
          ],
        },
      }
    })
  }, [])
  const syncBitable = useCallback(() => {
    setState((current) => {
      if (current.feishuSync.projectDoc.status !== 'created' || current.feishuSync.bitable.status === 'synced') {
        return current
      }

      return {
        ...current,
        feishuSync: {
          ...current.feishuSync,
          bitable: { status: 'synced', recordCount: 12 },
          timeline: [
            ...current.feishuSync.timeline,
            {
              id: 'timeline-02-bitable',
              action: '同步候选产品多维表',
              detail: '已写入候选、双轮验证、版本评分共 12 条演示记录。',
              actor: '数据同步 Agent',
              timestamp: '2026-07-20 09:02',
              source: 'feishu-connection-simulation',
            },
          ],
        },
      }
    })
  }, [])
  const launchApproval = useCallback(() => {
    setState((current) => {
      if (current.feishuSync.bitable.status !== 'synced' || current.feishuSync.approval.status === 'launched') {
        return current
      }

      return {
        ...current,
        feishuSync: {
          ...current.feishuSync,
          approval: { status: 'launched', approvalId: 'APR-DEMO-20260720-01' },
          timeline: [
            ...current.feishuSync.timeline,
            {
              id: 'timeline-03-approval',
              action: '发起飞书审批模拟',
              detail: '产品、研发、品牌与渠道四节点审批演示已发起。',
              actor: '审批编排 Agent',
              timestamp: '2026-07-20 09:04',
              source: 'feishu-connection-simulation',
            },
          ],
        },
      }
    })
  }, [])
  const assignTasks = useCallback(() => {
    setState((current) => {
      if (current.feishuSync.approval.status !== 'launched' || current.feishuSync.tasks.status === 'assigned') {
        return current
      }

      return {
        ...current,
        feishuSync: {
          ...current.feishuSync,
          tasks: {
            status: 'assigned',
            items: [
              { id: 'TASK-DEMO-JOYCE-01', title: '完成竞品技术路线与接口调研', owner: 'Joyce', responsibility: '技术调研', dueAt: '2026-07-21 18:00', status: 'todo' },
              { id: 'TASK-DEMO-JOYCE-02', title: '输出飞书连接方案与数据映射', owner: 'Joyce', responsibility: '方案设计', dueAt: '2026-07-22 12:00', status: 'todo' },
              { id: 'TASK-DEMO-JERRY-01', title: '完成产品交互与协同状态实现', owner: 'Jerry', responsibility: '产品实现', dueAt: '2026-07-22 18:00', status: 'todo' },
              { id: 'TASK-DEMO-JERRY-02', title: '完成构建校验与部署准备', owner: 'Jerry', responsibility: '部署准备', dueAt: '2026-07-23 12:00', status: 'todo' },
            ],
          },
          timeline: [
            ...current.feishuSync.timeline,
            {
              id: 'timeline-04-tasks',
              action: '分派 Joyce 与 Jerry 任务',
              detail: '技术调研、方案设计、产品实现与部署准备共 4 项任务已生成。',
              actor: '任务编排 Agent',
              timestamp: '2026-07-20 09:06',
              source: 'feishu-connection-simulation',
            },
          ],
        },
      }
    })
  }, [])
  const enableReminders = useCallback(() => {
    setState((current) => {
      if (current.feishuSync.tasks.status !== 'assigned' || current.feishuSync.reminders.status === 'enabled') {
        return current
      }

      return {
        ...current,
        feishuSync: {
          ...current.feishuSync,
          reminders: {
            status: 'enabled',
            rules: ['截止前 24 小时提醒负责人', '截止前 2 小时二次提醒', '逾期后同步项目群演示通知'],
          },
          timeline: [
            ...current.feishuSync.timeline,
            {
              id: 'timeline-05-reminders',
              action: '启用自动提醒模拟',
              detail: '24 小时、2 小时与逾期三级提醒规则已启用。',
              actor: '提醒 Agent',
              timestamp: '2026-07-20 09:08',
              source: 'feishu-connection-simulation',
            },
          ],
        },
      }
    })
  }, [])
  const loadCompleteCase = useCallback(() => setState(createCompleteCaseState()), [])
  const resetDemo = useCallback(() => setState(createInitialAppState()), [])
  const value = useMemo(
    () => ({
      ...state,
      selectTrend,
      selectCandidate,
      generateLightMarketingPrototype,
      confirmLightMarketingPrototype,
      runAiJuryReview,
      launchFirstRoundQuickTest,
      confirmProjectApproval,
      generateMassMarketingAssets,
      launchSecondRoundValidation,
      applyFeedbackLoop,
      createProjectDoc,
      syncBitable,
      launchApproval,
      assignTasks,
      enableReminders,
      loadCompleteCase,
      resetDemo,
    }),
    [
      confirmLightMarketingPrototype,
      confirmProjectApproval,
      applyFeedbackLoop,
      assignTasks,
      createProjectDoc,
      enableReminders,
      generateLightMarketingPrototype,
      generateMassMarketingAssets,
      launchFirstRoundQuickTest,
      launchSecondRoundValidation,
      launchApproval,
      loadCompleteCase,
      resetDemo,
      runAiJuryReview,
      selectCandidate,
      selectTrend,
      syncBitable,
      state,
    ],
  )

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}

// Hook and provider intentionally share the context module so every workspace uses one state contract.
// eslint-disable-next-line react-refresh/only-export-components
export function useAppState() {
  const state = useContext(AppStateContext)

  if (!state) {
    throw new Error('useAppState must be used within AppStateProvider')
  }

  return state
}
