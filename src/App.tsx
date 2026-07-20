import { useState } from 'react'

import { ProductConcept } from './features/concepts/ProductConcept'
import { AiJury } from './features/jury/AiJury'
import { MarketingWorkshop } from './features/marketing/MarketingWorkshop'
import { TrendInsights } from './features/trends/TrendInsights'
import { FirstRoundValidation } from './features/validation/FirstRoundValidation'
import { FeishuCollaboration } from './features/collaboration/FeishuCollaboration'
import { OverviewDashboard } from './features/overview/OverviewDashboard'
import { getWorkspace, workspaces, type WorkspaceId } from './navigation/workspaces'
import { AppStateProvider, useAppState } from './state/AppStateContext'
import './styles.css'

function AppShell() {
  const [activeWorkspace, setActiveWorkspace] = useState<WorkspaceId>('overview')
  const { candidates, dataProvenance } = useAppState()
  const active = getWorkspace(activeWorkspace)

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">AI PRODUCT INNOVATION OS</p>
          <p className="brand">元气森林 AI 饮品创新引擎</p>
        </div>
        <span className="data-badge">
          <span aria-hidden="true" className="data-dot" />
          {dataProvenance === 'demo' ? '演示数据' : dataProvenance}
        </span>
      </header>

      <div className="workspace-layout">
        <aside className="sidebar">
          <nav aria-label="工作台导航">
            <p className="nav-label">工作台</p>
            {workspaces.map((workspace, index) => (
              <button
                aria-current={activeWorkspace === workspace.id ? 'page' : undefined}
                className="nav-item"
                key={workspace.id}
                onClick={() => setActiveWorkspace(workspace.id)}
                type="button"
              >
                <span aria-hidden="true" className="nav-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {workspace.label}
              </button>
            ))}
          </nav>
        </aside>

        <main className="workspace">
          <div className="workspace-heading">
            <div>
              <p className="eyebrow">WORKSPACE / {active.id.toUpperCase()}</p>
              <h1>{active.heading}</h1>
            </div>
            <span className="candidate-count">{candidates.length} 款候选产品已接入</span>
          </div>

          {active.id === 'overview' ? (
            <OverviewDashboard onOpenFeishu={() => setActiveWorkspace('feishu')} />
          ) : active.id === 'trends' ? (
            <TrendInsights />
          ) : active.id === 'concepts' ? (
            <ProductConcept />
          ) : active.id === 'marketing' ? (
            <MarketingWorkshop />
          ) : active.id === 'jury' ? (
            <AiJury />
          ) : active.id === 'validation' ? (
            <FirstRoundValidation />
          ) : active.id === 'feishu' ? (
            <FeishuCollaboration />
          ) : null}
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <AppStateProvider>
      <AppShell />
    </AppStateProvider>
  )
}
