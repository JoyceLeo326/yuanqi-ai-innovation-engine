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
    selectedTrendId: 'trend-tea-fizz',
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
    workflow: {
      currentStage: 'trend-discovery',
      stages: workflowStages.map((stage, index) => ({
        ...stage,
        status: index === 0 ? 'active' : 'pending',
      })),
    },
  }
}
