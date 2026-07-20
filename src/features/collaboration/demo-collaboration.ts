import type { CandidateProduct } from '../concepts/demo-candidates'
import type { FeishuTaskItem, ProductVersion } from '../../state/app-state'

export type CollaborationPackage = {
  packageId: string
  candidateId: string
  version: ProductVersion
  score: number
  projectSummary: Array<{ label: string; value: string }>
  bitableRows: Array<{ dimension: string; value: string; source: string }>
  validationRecords: Array<{ round: string; sample: string; outcome: string; provenance: string }>
  approvalNodes: Array<{ role: string; decision: string; evidence: string }>
  responsibilities: Array<{ owner: 'Joyce' | 'Jerry'; role: string; scope: string[]; deliverable: string }>
  plannedTasks: FeishuTaskItem[]
  reminderRules: string[]
}

export function getCollaborationPackage(
  candidate: CandidateProduct,
  version: ProductVersion,
  score: number,
): CollaborationPackage {
  return {
    packageId: `COLLAB-DEMO-${candidate.id}-${version.replace('.', '')}`,
    candidateId: candidate.id,
    version,
    score,
    projectSummary: [
      { label: '项目目标', value: `将 ${candidate.name} 从验证结论推进到量产协同准备。` },
      { label: '核心人群', value: candidate.audience },
      { label: '核心场景', value: candidate.scenario },
      { label: '产品利益', value: `${candidate.flavor}；${candidate.functionalBenefit}。` },
      { label: '商业建议', value: `${candidate.suggestedPrice}，优先渠道：${candidate.channels.join('、')}。` },
      { label: '版本结论', value: `${version} 综合指数 ${score}，建议按反馈优化后的版本进入跨职能评审。` },
    ],
    bitableRows: [
      { dimension: '候选产品', value: `${candidate.name} / ${candidate.code}`, source: '产品概念演示记录' },
      { dimension: '风味与功能', value: `${candidate.flavor} / ${candidate.functionalBenefit}`, source: '产品概念演示记录' },
      { dimension: '渠道与价格', value: `${candidate.channels.join('、')} / ${candidate.suggestedPrice}`, source: '量产营销演示记录' },
      { dimension: '当前版本', value: `${version} / 综合指数 ${score}`, source: '反馈回流演示记录' },
      { dimension: '首轮验证', value: '48 人 / 购买意愿 75%', source: '固定演示样本' },
      { dimension: '二轮验证', value: '240 人 / 购买 78% / 复购 66% / 分享 72% / 记忆 84%', source: '固定演示样本' },
    ],
    validationRecords: [
      { round: '第一轮 · 48 人', sample: '18–35 岁目标人群', outcome: '购买意愿 75% · 概念清晰 83%', provenance: '真人快测固定演示样本' },
      { round: '第二轮 · 240 人', sample: '年龄 × 城市 × 核心场景配额', outcome: '购买 78% · 复购 66% · 分享 72% · 概念记忆 84%', provenance: '真人验证固定演示样本' },
    ],
    approvalNodes: [
      { role: '产品负责人', decision: '确认产品定位与 V1.1 版本', evidence: `${candidate.name} 综合指数 ${score}` },
      { role: '研发负责人', decision: '确认配方、稳定性与标签验证计划', evidence: candidate.risks[0] },
      { role: '品牌负责人', decision: '确认量产素材与合规审核范围', evidence: candidate.marketingPrototype.slogan },
      { role: '渠道负责人', decision: '确认首发渠道、陈列和首购机制', evidence: candidate.channels.join(' / ') },
    ],
    responsibilities: [
      {
        owner: 'Joyce',
        role: '技术调研与方案负责人',
        scope: ['竞品技术路线与飞书能力边界调研', '协同数据模型与字段映射', '连接方案、风险与验收口径'],
        deliverable: '技术调研纪要 + 连接方案 + 字段映射表',
      },
      {
        owner: 'Jerry',
        role: '产品实现与部署负责人',
        scope: ['产品交互与共享状态实现', '测试、构建与演示路径校验', '部署准备、运行说明与交付检查'],
        deliverable: '可运行产品 + 验证证据 + 部署准备清单',
      },
    ],
    plannedTasks: [
      { id: 'TASK-DEMO-JOYCE-01', title: '完成竞品技术路线与接口调研', owner: 'Joyce', responsibility: '技术调研', dueAt: '2026-07-21 18:00', status: 'todo' },
      { id: 'TASK-DEMO-JOYCE-02', title: '输出飞书连接方案与数据映射', owner: 'Joyce', responsibility: '方案设计', dueAt: '2026-07-22 12:00', status: 'todo' },
      { id: 'TASK-DEMO-JERRY-01', title: '完成产品交互与协同状态实现', owner: 'Jerry', responsibility: '产品实现', dueAt: '2026-07-22 18:00', status: 'todo' },
      { id: 'TASK-DEMO-JERRY-02', title: '完成构建校验与部署准备', owner: 'Jerry', responsibility: '部署准备', dueAt: '2026-07-23 12:00', status: 'todo' },
    ],
    reminderRules: ['截止前 24 小时提醒负责人', '截止前 2 小时二次提醒', '逾期后同步项目群演示通知'],
  }
}
