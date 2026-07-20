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
  launchFirstRoundQuickTest: (sampleSize: number) => void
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
  const launchFirstRoundQuickTest = useCallback((sampleSize: number) => {
    setState((current) => {
      if (
        current.juryReview.candidateId !== current.selectedCandidateId ||
        current.juryReview.status !== 'completed' ||
        !Number.isFinite(sampleSize) ||
        sampleSize < 1
      ) {
        return current
      }

      return {
        ...current,
        firstRoundQuickTest: {
          candidateId: current.selectedCandidateId,
          sampleSize: Math.floor(sampleSize),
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
              source: 'human-feedback-round',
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
      const documentId = `LOCAL-DRAFT-${candidate.code.split(' / ')[0]}-${current.feedbackLoop.currentVersion.replace('.', '')}`

      return {
        ...current,
        feishuSync: {
          ...current.feishuSync,
          projectDoc: { status: 'created', documentId },
          timeline: [
            ...current.feishuSync.timeline,
            {
              id: 'timeline-01-project-doc',
              action: '整理一份本地建议书',
              detail: `${candidate.name} ${current.feedbackLoop.currentVersion} 的内容已经整理好，可以带回飞书继续共创。`,
              actor: '轻气候助手',
              timestamp: '2026-07-20 09:00',
              source: 'local-working-copy',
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
          bitable: { status: 'synced', recordCount: 0 },
          timeline: [
            ...current.feishuSync.timeline,
            {
              id: 'timeline-02-bitable',
              action: '准备真实反馈字段',
              detail: '表头和字段已经准备好，等真实问卷提交后再生成记录。',
              actor: '轻气候助手',
              timestamp: '2026-07-20 09:02',
              source: 'local-working-copy',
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
          approval: { status: 'launched', approvalId: 'LOCAL-REVIEW-20260720-01' },
          timeline: [
            ...current.feishuSync.timeline,
            {
              id: 'timeline-03-approval',
              action: '整理团队评审清单',
              detail: '产品、研发、品牌和渠道需要看的问题已经列好，发出前仍由团队确认。',
              actor: '轻气候助手',
              timestamp: '2026-07-20 09:04',
              source: 'local-working-copy',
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
              { id: 'LOCAL-TASK-JOYCE-01', title: '查清竞品的技术路线和接口', owner: 'Joyce', responsibility: '查资料', dueAt: '2026-07-21 18:00', status: 'todo' },
              { id: 'LOCAL-TASK-JOYCE-02', title: '整理飞书连接方式和字段', owner: 'Joyce', responsibility: '把方案说清楚', dueAt: '2026-07-22 12:00', status: 'todo' },
              { id: 'LOCAL-TASK-JERRY-01', title: '把产品体验和协同状态做完整', owner: 'Jerry', responsibility: '把体验做出来', dueAt: '2026-07-22 18:00', status: 'todo' },
              { id: 'LOCAL-TASK-JERRY-02', title: '完成上线前检查和部署', owner: 'Jerry', responsibility: '准备上线', dueAt: '2026-07-23 12:00', status: 'todo' },
            ],
          },
          timeline: [
            ...current.feishuSync.timeline,
            {
              id: 'timeline-04-tasks',
              action: '把下一步分给 Joyce 和 Jerry',
              detail: '查资料、说清方案、做出体验和准备上线，一共 4 件事都分好了。',
              actor: '轻气候助手',
              timestamp: '2026-07-20 09:06',
              source: 'local-working-copy',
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
            rules: ['截止前 24 小时提醒负责人', '截止前 2 小时二次提醒', '逾期后同步项目群'],
          },
          timeline: [
            ...current.feishuSync.timeline,
            {
              id: 'timeline-05-reminders',
              action: '把提醒规则也准备好',
              detail: '提前 24 小时、2 小时和逾期后的三次提醒规则已经列好，接入飞书后再启用。',
              actor: '轻气候助手',
              timestamp: '2026-07-20 09:08',
              source: 'local-working-copy',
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
