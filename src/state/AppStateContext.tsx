import { createContext, type ReactNode, useCallback, useContext, useMemo, useState } from 'react'

import { createInitialAppState, type AppState } from './app-state'

type AppStateContextValue = AppState & {
  selectTrend: (trendId: string) => void
  selectCandidate: (candidateId: string) => void
  generateLightMarketingPrototype: () => void
  confirmLightMarketingPrototype: () => void
  runAiJuryReview: () => void
  launchFirstRoundQuickTest: () => void
  confirmProjectApproval: () => void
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
        workflow: advanceWorkflow(current, 'mass-marketing'),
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
    }),
    [
      confirmLightMarketingPrototype,
      confirmProjectApproval,
      generateLightMarketingPrototype,
      launchFirstRoundQuickTest,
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
