import { describe, expect, it } from 'vitest'

import { createInitialAppState } from './app-state'

describe('createInitialAppState', () => {
  it('creates three coherent demo candidates and selects the first one', () => {
    const state = createInitialAppState()

    expect(state.dataProvenance).toBe('demo')
    expect(state.candidates).toHaveLength(3)
    expect(state.candidates.map((candidate) => candidate.id)).toEqual([
      'candidate-plum-salt',
      'candidate-peach-oolong',
      'candidate-lychee-mint',
    ])
    expect(state.selectedCandidateId).toBe(state.candidates[0].id)
    expect(state.lightMarketingPrototype).toEqual({
      candidateId: null,
      status: 'draft',
    })
    expect(state.juryReview).toEqual({ candidateId: null, status: 'not-run' })
    expect(state.firstRoundQuickTest).toEqual({ candidateId: null, sampleSize: 0, status: 'not-started' })
    expect(state.projectApproval).toEqual({ candidateId: null, status: 'pending' })
    expect(state.massProductionUnlocked).toBe(false)
    expect(state.massMarketing).toEqual({ candidateId: null, status: 'locked' })
    expect(state.secondRoundValidation).toEqual({ candidateId: null, sampleSize: 0, status: 'not-started' })
    expect(state.feedbackLoop).toMatchObject({
      candidateId: null,
      status: 'not-applied',
      currentVersion: 'V1.0',
    })
    expect(state.feedbackLoop.scoreHistory).toEqual([{ version: 'V1.0', score: 90 }])
    expect(state.feedbackLoop.trendFeedbackRecords).toEqual([])
    expect(state.feishuSync).toEqual({
      projectDoc: { status: 'not-created', documentId: null },
      bitable: { status: 'not-synced', recordCount: 0 },
      approval: { status: 'not-launched', approvalId: null },
      tasks: { status: 'not-assigned', items: [] },
      reminders: { status: 'not-enabled', rules: [] },
      timeline: [],
    })
  })

  it('starts a complete workflow at trend discovery', () => {
    const state = createInitialAppState()

    expect(state.workflow.currentStage).toBe('trend-discovery')
    expect(state.workflow.stages.map((stage) => stage.id)).toEqual([
      'trend-discovery',
      'product-concept',
      'light-marketing',
      'first-validation',
      'project-approval',
      'mass-marketing',
      'second-validation',
      'feedback-loop',
      'feishu-collaboration',
    ])
    expect(state.workflow.stages[0].status).toBe('active')
    expect(state.workflow.stages.slice(1).every((stage) => stage.status === 'pending')).toBe(true)
  })
})
