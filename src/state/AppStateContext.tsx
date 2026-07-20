import { createContext, type ReactNode, useCallback, useContext, useMemo, useState } from 'react'

import {
  createFeedbackLoopState,
  createInitialAppState,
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
    setState((current) => ({ ...current, selectedTrendId: trendId }))
  }, [])
  const selectCandidate = useCallback((candidateId: string) => {
    setState((current) => {
      if (!current.candidates.some((candidate) => candidate.id === candidateId)) {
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
        workflow: advanceWorkflow(current, 'first-validation'),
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
      }
    })
  }, [])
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
    }),
    [
      confirmLightMarketingPrototype,
      confirmProjectApproval,
      applyFeedbackLoop,
      generateLightMarketingPrototype,
      generateMassMarketingAssets,
      launchFirstRoundQuickTest,
      launchSecondRoundValidation,
      runAiJuryReview,
      selectCandidate,
      selectTrend,
      state,
    ],
  )

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}

export function useAppState() {
  const state = useContext(AppStateContext)

  if (!state) {
    throw new Error('useAppState must be used within AppStateProvider')
  }

  return state
}
