import { createContext, type ReactNode, useCallback, useContext, useMemo, useState } from 'react'

import { getRecommendedCandidateIdForTrend } from '../features/concepts/demo-candidates'
import { createInitialAppState, type AppState } from './app-state'

type AppStateContextValue = AppState & {
  selectTrend: (trendId: string) => void
  selectCandidate: (candidateId: string) => void
  generateLightMarketingPrototype: () => void
  confirmLightMarketingPrototype: () => void
  runAiJuryReview: () => void
  launchFirstRoundQuickTest: (sampleSize: number) => void
  confirmProjectApproval: () => void
  resetJourney: () => void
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

function resetDownstream(state: AppState, selectedCandidateId: string, currentStage: AppState['workflow']['currentStage']): AppState {
  return {
    ...state,
    selectedCandidateId,
    lightMarketingPrototype: { candidateId: null, status: 'draft' },
    juryReview: { candidateId: null, status: 'not-run' },
    firstRoundQuickTest: { candidateId: null, sampleSize: 0, status: 'not-started' },
    projectApproval: { candidateId: null, status: 'pending' },
    workflow: advanceWorkflow(state, currentStage),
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
        ...resetDownstream(current, selectedCandidateId, 'product-concept'),
        selectedTrendId: trendId,
      }
    })
  }, [])

  const selectCandidate = useCallback((candidateId: string) => {
    setState((current) => {
      if (!current.candidates.some((candidate) => candidate.id === candidateId)) return current
      if (current.selectedCandidateId === candidateId && current.workflow.currentStage === 'light-marketing') return current
      return resetDownstream(current, candidateId, 'light-marketing')
    })
  }, [])

  const generateLightMarketingPrototype = useCallback(() => {
    setState((current) => ({
      ...current,
      lightMarketingPrototype: { candidateId: current.selectedCandidateId, status: 'generated' },
      juryReview: { candidateId: null, status: 'not-run' },
      firstRoundQuickTest: { candidateId: null, sampleSize: 0, status: 'not-started' },
      projectApproval: { candidateId: null, status: 'pending' },
      workflow: advanceWorkflow(current, 'light-marketing'),
    }))
  }, [])

  const confirmLightMarketingPrototype = useCallback(() => {
    setState((current) => {
      if (
        current.lightMarketingPrototype.candidateId !== current.selectedCandidateId ||
        current.lightMarketingPrototype.status !== 'generated'
      ) return current
      return {
        ...current,
        lightMarketingPrototype: { candidateId: current.selectedCandidateId, status: 'confirmed' },
        workflow: advanceWorkflow(current, 'first-validation'),
      }
    })
  }, [])

  const runAiJuryReview = useCallback(() => {
    setState((current) => {
      if (
        current.lightMarketingPrototype.candidateId !== current.selectedCandidateId ||
        current.lightMarketingPrototype.status !== 'confirmed'
      ) return current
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
        !Number.isSafeInteger(sampleSize) ||
        sampleSize < 1
      ) return current
      return {
        ...current,
        firstRoundQuickTest: {
          candidateId: current.selectedCandidateId,
          sampleSize,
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
      ) return current
      return {
        ...current,
        projectApproval: { candidateId: current.selectedCandidateId, status: 'approved' },
        workflow: advanceWorkflow(current, 'feishu-collaboration'),
      }
    })
  }, [])

  const resetJourney = useCallback(() => setState(createInitialAppState()), [])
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
      resetJourney,
    }),
    [
      confirmLightMarketingPrototype,
      confirmProjectApproval,
      generateLightMarketingPrototype,
      launchFirstRoundQuickTest,
      resetJourney,
      runAiJuryReview,
      selectCandidate,
      selectTrend,
      state,
    ],
  )

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}

// Hook and provider intentionally share the context module so every workspace uses one state contract.
// eslint-disable-next-line react-refresh/only-export-components
export function useAppState() {
  const state = useContext(AppStateContext)
  if (!state) throw new Error('useAppState must be used within AppStateProvider')
  return state
}
