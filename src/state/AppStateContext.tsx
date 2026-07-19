import { createContext, type ReactNode, useContext, useMemo } from 'react'

import { createInitialAppState, type AppState } from './app-state'

const AppStateContext = createContext<AppState | null>(null)

export function AppStateProvider({ children }: { children: ReactNode }) {
  const state = useMemo(createInitialAppState, [])

  return <AppStateContext.Provider value={state}>{children}</AppStateContext.Provider>
}

export function useAppState() {
  const state = useContext(AppStateContext)

  if (!state) {
    throw new Error('useAppState must be used within AppStateProvider')
  }

  return state
}
