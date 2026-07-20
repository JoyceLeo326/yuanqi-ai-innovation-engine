export const workspaces = [
  { id: 'overview', label: '总览', heading: '创新全链路总览' },
  { id: 'trends', label: '趋势洞察', heading: '趋势洞察工作台' },
  { id: 'concepts', label: '产品概念', heading: '产品概念工作台' },
  { id: 'marketing', label: '营销工坊', heading: '营销工坊工作台' },
  { id: 'jury', label: 'AI 陪审团', heading: 'AI 陪审团工作台' },
  { id: 'validation', label: '用户验证', heading: '用户验证工作台' },
  { id: 'feishu', label: '飞书协同', heading: '飞书协同工作台' },
] as const

export type WorkspaceId = (typeof workspaces)[number]['id']

export function getWorkspace(workspaceId: WorkspaceId) {
  return workspaces.find((workspace) => workspace.id === workspaceId) ?? workspaces[0]
}
