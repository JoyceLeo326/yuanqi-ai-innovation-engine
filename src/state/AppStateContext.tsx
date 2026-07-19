import { createContext, type ReactNode, useCallback, useContext, useMemo, useState } from 'react'

import { createInitialAppState, type AppState } from './app-state'

type AppStateContextValue = AppState & {
  selectTrend: (trendId: string) => void
  selectCandidate: (candidateId: string) => void
  generateLightMarketingPrototype: () => void
  confirmLightMarketingPrototype: () => void
}

const AppStateContext = createContext<AppStateContextValue | null>(null)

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
    }),
    [confirmLightMarketingPrototype, generateLightMarketingPrototype, selectCandidate, selectTrend, state],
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
