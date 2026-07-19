import { createContext, type ReactNode, useCallback, useContext, useMemo, useState } from 'react'

import { createInitialAppState, type AppState } from './app-state'

type AppStateContextValue = AppState & {
  selectTrend: (trendId: string) => void
}

const AppStateContext = createContext<AppStateContextValue | null>(null)

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(createInitialAppState)
  const selectTrend = useCallback((trendId: string) => {
    setState((current) => ({ ...current, selectedTrendId: trendId }))
  }, [])
  const value = useMemo(() => ({ ...state, selectTrend }), [selectTrend, state])

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}

export function useAppState() {
  const state = useContext(AppStateContext)

  if (!state) {
    throw new Error('useAppState must be used within AppStateProvider')
  }

  return state
}
