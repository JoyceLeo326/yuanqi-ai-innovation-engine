export const workspaces = [
  { id: 'overview', label: '首页', heading: '从今天的感觉开始' },
  { id: 'trends', label: '找灵感', heading: '看看大家最近在喝什么' },
  { id: 'concepts', label: '选产品', heading: '挑一瓶最值得继续的' },
  { id: 'marketing', label: '讲故事', heading: '让这瓶饮料会说话' },
  { id: 'jury', label: '听听 AI', heading: '先听听 9 位 AI 怎么说' },
  { id: 'validation', label: '去快测', heading: '让真实反馈说了算' },
  { id: 'feishu', label: '回到飞书', heading: '把好想法带回飞书' },
] as const

export type WorkspaceId = (typeof workspaces)[number]['id']

export function getWorkspaceFromHash(hash: string): WorkspaceId {
  const workspaceId = hash.replace(/^#/, '')
  return workspaces.some((workspace) => workspace.id === workspaceId)
    ? workspaceId as WorkspaceId
    : 'overview'
}

export function getWorkspaceHash(workspaceId: WorkspaceId) {
  return workspaceId === 'overview' ? '' : `#${workspaceId}`
}

export function getWorkspace(workspaceId: WorkspaceId) {
  return workspaces.find((workspace) => workspace.id === workspaceId) ?? workspaces[0]
}
