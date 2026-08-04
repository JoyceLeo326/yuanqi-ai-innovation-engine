import { useState } from 'react'

import { LightClimateMark } from './components/BrandMarks'
import { ProductConcept } from './features/concepts/ProductConcept'
import { AiJury } from './features/jury/AiJury'
import { MarketingWorkshop } from './features/marketing/MarketingWorkshop'
import { TrendInsights } from './features/trends/TrendInsights'
import { FirstRoundValidation } from './features/validation/FirstRoundValidation'
import { FeishuCollaboration } from './features/collaboration/FeishuCollaboration'
import { VisualChapterProvider } from './features/gallery/VisualChapterGallery'
import { OverviewDashboard } from './features/overview/OverviewDashboard'
import { getWorkspace, workspaces, type WorkspaceId } from './navigation/workspaces'
import { AppStateProvider, useAppState } from './state/AppStateContext'
import './styles.css'

function AppShell() {
  const [activeWorkspace, setActiveWorkspace] = useState<WorkspaceId>('overview')
  const { candidates } = useAppState()
  const active = getWorkspace(activeWorkspace)

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-story-brand">
          <div className="topbar-climate-emblem">
            <i aria-hidden="true" className="topbar-climate-orbit" />
            <LightClimateMark compact inverted />
          </div>
          <p>把今天，调成一瓶饮料</p>
        </div>
      </header>

      <div className="workspace-layout">
        <aside className="sidebar">
          <nav aria-label="继续探索">
            <p className="nav-label">故事从这里继续</p>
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

        <main className={active.id === 'overview' ? 'workspace overview-workspace' : 'workspace'}>
          {active.id !== 'overview' && !['concepts', 'marketing', 'jury', 'validation', 'feishu'].includes(active.id) ? (
            <div className="workspace-heading">
              <div>
                <p className="eyebrow">轻气候故事线 / {active.id.toUpperCase()}</p>
                <h1>{active.heading}</h1>
              </div>
              <span className="candidate-count">{candidates.length} 个口味，慢慢挑</span>
            </div>
          ) : null}

          {active.id === 'overview' ? (
            <OverviewDashboard
              onOpenFeishu={() => setActiveWorkspace('feishu')}
              onOpenJury={() => setActiveWorkspace('jury')}
              onOpenTrends={() => setActiveWorkspace('trends')}
              onOpenValidation={() => setActiveWorkspace('validation')}
            />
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
      <VisualChapterProvider>
        <AppShell />
      </VisualChapterProvider>
    </AppStateProvider>
  )
}
