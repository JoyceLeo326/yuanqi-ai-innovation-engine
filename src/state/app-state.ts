import { demoCandidates, type CandidateProduct } from '../features/concepts/demo-candidates'

export type DataProvenance = 'demo' | 'ai-simulation' | 'human-validation'

export type { CandidateProduct }

export type LightMarketingPrototypeStatus = 'draft' | 'generated' | 'confirmed'

export type LightMarketingPrototypeState = {
  candidateId: string | null
  status: LightMarketingPrototypeStatus
}

export type JuryReviewState = {
  candidateId: string | null
  status: 'not-run' | 'completed'
}

export type FirstRoundQuickTestState = {
  candidateId: string | null
  sampleSize: number
  status: 'not-started' | 'completed'
}

export type ProjectApprovalState = {
  candidateId: string | null
  status: 'pending' | 'approved'
}

export type MassMarketingState = {
  candidateId: string | null
  status: 'locked' | 'ready' | 'generated'
}

export type SecondRoundValidationState = {
  candidateId: string | null
  sampleSize: number
  status: 'not-started' | 'completed'
}

export type ProductVersion = 'V1.0' | 'V1.1'

export type ProductScoreRecord = {
  version: ProductVersion
  score: number
}

export type TrendFeedbackRecord = {
  id: string
  source: 'second-round-demo'
  sampleSize: 240
  trendIds: string[]
  signal: string
  decision: string
}

export type FeedbackLoopState = {
  candidateId: string | null
  status: 'not-applied' | 'applied'
  currentVersion: ProductVersion
  scoreHistory: ProductScoreRecord[]
  trendFeedbackRecords: TrendFeedbackRecord[]
}

export type FeishuTaskItem = {
  id: string
  title: string
  owner: 'Joyce' | 'Jerry'
  responsibility: string
  dueAt: string
  status: 'todo'
}

export type FeishuTimelineRecord = {
  id: string
  action: string
  detail: string
  actor: string
  timestamp: string
  source: 'feishu-connection-simulation'
}

export type FeishuSyncState = {
  projectDoc: { status: 'not-created' | 'created'; documentId: string | null }
  bitable: { status: 'not-synced' | 'synced'; recordCount: number }
  approval: { status: 'not-launched' | 'launched'; approvalId: string | null }
  tasks: { status: 'not-assigned' | 'assigned'; items: FeishuTaskItem[] }
  reminders: { status: 'not-enabled' | 'enabled'; rules: string[] }
  timeline: FeishuTimelineRecord[]
}

export type WorkflowStageId =
  | 'trend-discovery'
  | 'product-concept'
  | 'light-marketing'
  | 'first-validation'
  | 'project-approval'
  | 'mass-marketing'
  | 'second-validation'
  | 'feedback-loop'
  | 'feishu-collaboration'

export type WorkflowStageStatus = 'pending' | 'active' | 'completed'

export type WorkflowStage = {
  id: WorkflowStageId
  label: string
  status: WorkflowStageStatus
}

export type WorkflowState = {
  currentStage: WorkflowStageId
  stages: WorkflowStage[]
}

export type AppState = {
  dataProvenance: DataProvenance
  candidates: CandidateProduct[]
  selectedCandidateId: string
  selectedTrendId: string
  lightMarketingPrototype: LightMarketingPrototypeState
  juryReview: JuryReviewState
  firstRoundQuickTest: FirstRoundQuickTestState
  projectApproval: ProjectApprovalState
  massProductionUnlocked: boolean
  massMarketing: MassMarketingState
  secondRoundValidation: SecondRoundValidationState
  feedbackLoop: FeedbackLoopState
  feishuSync: FeishuSyncState
  workflow: WorkflowState
}

const workflowStages: Array<Pick<WorkflowStage, 'id' | 'label'>> = [
  { id: 'trend-discovery', label: '趋势洞察' },
  { id: 'product-concept', label: '产品概念' },
  { id: 'light-marketing', label: '轻量营销' },
  { id: 'first-validation', label: '首轮验证' },
  { id: 'project-approval', label: '确认立项' },
  { id: 'mass-marketing', label: '量产营销' },
  { id: 'second-validation', label: '二轮验证' },
  { id: 'feedback-loop', label: '结果回流' },
  { id: 'feishu-collaboration', label: '飞书协同' },
]

export function getCandidateBaselineScore(candidateId: string) {
  return candidateId === 'candidate-plum-salt' ? 90 : candidateId === 'candidate-peach-oolong' ? 91 : 88
}

export function createFeedbackLoopState(candidateId?: string): FeedbackLoopState {
  return {
    candidateId: null,
    status: 'not-applied',
    currentVersion: 'V1.0',
    scoreHistory: [{ version: 'V1.0', score: getCandidateBaselineScore(candidateId ?? demoCandidates[0].id) }],
    trendFeedbackRecords: [],
  }
}

export function createInitialFeishuSyncState(): FeishuSyncState {
  return {
    projectDoc: { status: 'not-created', documentId: null },
    bitable: { status: 'not-synced', recordCount: 0 },
    approval: { status: 'not-launched', approvalId: null },
    tasks: { status: 'not-assigned', items: [] },
    reminders: { status: 'not-enabled', rules: [] },
    timeline: [],
  }
}

export function createInitialAppState(): AppState {
  return {
    dataProvenance: 'demo',
    candidates: demoCandidates.map((candidate) => ({
      ...candidate,
      channels: [...candidate.channels],
      keywords: [...candidate.keywords],
      risks: [...candidate.risks],
      trendEvidence: candidate.trendEvidence.map((evidence) => ({ ...evidence })),
      visual: { ...candidate.visual },
      marketingPrototype: {
        ...candidate.marketingPrototype,
        xiaohongshuTitles: [...candidate.marketingPrototype.xiaohongshuTitles],
        packagingDetails: [...candidate.marketingPrototype.packagingDetails],
        script15Seconds: candidate.marketingPrototype.script15Seconds.map((beat) => ({ ...beat })),
        scenarioTalkTracks: candidate.marketingPrototype.scenarioTalkTracks.map((track) => ({ ...track })),
      },
    })),
    selectedCandidateId: demoCandidates[0].id,
    selectedTrendId: 'trend-daily-electrolyte',
    lightMarketingPrototype: {
      candidateId: null,
      status: 'draft',
    },
    juryReview: {
      candidateId: null,
      status: 'not-run',
    },
    firstRoundQuickTest: {
      candidateId: null,
      sampleSize: 0,
      status: 'not-started',
    },
    projectApproval: {
      candidateId: null,
      status: 'pending',
    },
    massProductionUnlocked: false,
    massMarketing: { candidateId: null, status: 'locked' },
    secondRoundValidation: { candidateId: null, sampleSize: 0, status: 'not-started' },
    feedbackLoop: createFeedbackLoopState(),
    feishuSync: createInitialFeishuSyncState(),
    workflow: {
      currentStage: 'trend-discovery',
      stages: workflowStages.map((stage, index) => ({
        ...stage,
        status: index === 0 ? 'active' : 'pending',
      })),
    },
  }
}

export function createCompleteCaseState(): AppState {
  const state = createInitialAppState()
  const candidate = state.candidates[0]

  return {
    ...state,
    selectedTrendId: 'trend-daily-electrolyte',
    selectedCandidateId: candidate.id,
    lightMarketingPrototype: { candidateId: candidate.id, status: 'confirmed' },
    juryReview: { candidateId: candidate.id, status: 'completed' },
    firstRoundQuickTest: { candidateId: candidate.id, sampleSize: 48, status: 'completed' },
    projectApproval: { candidateId: candidate.id, status: 'approved' },
    massProductionUnlocked: true,
    massMarketing: { candidateId: candidate.id, status: 'generated' },
    secondRoundValidation: { candidateId: candidate.id, sampleSize: 240, status: 'completed' },
    feedbackLoop: {
      candidateId: candidate.id,
      status: 'applied',
      currentVersion: 'V1.1',
      scoreHistory: [
        { version: 'V1.0', score: 90 },
        { version: 'V1.1', score: 92 },
      ],
      trendFeedbackRecords: [
        {
          id: `feedback-${candidate.id}-v1-1`,
          source: 'second-round-demo',
          sampleSize: 240,
          trendIds: candidate.trendEvidence.map((evidence) => evidence.trendId),
          signal: '概念记忆 84%，分享意愿 72%；清爽风味与场景表达形成稳定记忆。',
          decision: '青梅盐感下调，包装正面强化轻补水场景，渠道首购话术保留酸爽记忆点。',
        },
      ],
    },
    feishuSync: createInitialFeishuSyncState(),
    workflow: {
      currentStage: 'feishu-collaboration',
      stages: state.workflow.stages.map((stage) => ({
        ...stage,
        status: stage.id === 'feishu-collaboration' ? 'active' : 'completed',
      })),
    },
  }
}
