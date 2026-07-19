export type DataProvenance = 'demo' | 'ai-simulation' | 'human-validation'

export type CandidateProduct = {
  id: string
  name: string
  audience: string
  scenario: string
  flavor: string
  valueProposition: string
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
  workflow: WorkflowState
}

const candidates: CandidateProduct[] = [
  {
    id: 'candidate-citrus-fizz',
    name: '青柚气泡茶',
    audience: '轻负担饮品用户',
    scenario: '午后提神',
    flavor: '青柚与茉莉茶',
    valueProposition: '清爽茶感与细腻气泡兼得',
  },
  {
    id: 'candidate-herbal-tea',
    name: '晚安草本水',
    audience: '高压办公人群',
    scenario: '晚间放松',
    flavor: '洋甘菊与白桃',
    valueProposition: '无负担的夜间放松仪式',
  },
  {
    id: 'candidate-electrolyte-water',
    name: '山野电解质水',
    audience: '轻运动用户',
    scenario: '通勤与轻运动补水',
    flavor: '海盐与青提',
    valueProposition: '日常场景也好喝的电解质补给',
  },
]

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
    candidates: candidates.map((candidate) => ({ ...candidate })),
    selectedCandidateId: candidates[0].id,
    selectedTrendId: 'trend-tea-fizz',
    workflow: {
      currentStage: 'trend-discovery',
      stages: workflowStages.map((stage, index) => ({
        ...stage,
        status: index === 0 ? 'active' : 'pending',
      })),
    },
  }
}
