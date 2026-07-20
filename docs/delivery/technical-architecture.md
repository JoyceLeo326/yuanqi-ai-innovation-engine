# 技术架构说明

## 1. 架构目标

当前比赛版本优先保证三件事：无密钥可运行、状态闭环可重复、每类数据来源可解释。因此采用 React 单页应用和确定性本地数据，把真实平台连接隔离为未来适配层，而不在演示中伪造 API 成功。

## 2. 当前技术栈

| 层级 | 技术 | 职责 |
| --- | --- | --- |
| UI | React 19 + React DOM | 七工作台、原生语义控件、状态反馈 |
| 类型与编译 | TypeScript 5 | 约束候选、流程、版本、验证和协同记录 |
| 构建与开发 | Vite 7 | 本地开发、静态生产构建、预览 |
| 状态 | React Context + `useState` | 单一共享 `AppState` 与门禁动作 |
| 测试 | Vitest + Testing Library + jsdom | 状态转换、组件交互、可见文案与门禁回归 |
| 视觉 | 原创 CSS/SVG | 降低外部素材依赖与版权风险 |
| 数据 | TypeScript 确定性演示数据 | 保证离线、无密钥、重复演示结果一致 |

## 3. 逻辑分层

```mermaid
flowchart LR
  UI["七个 React 工作台"] --> ACTION["语义动作层"]
  ACTION --> GATE["候选绑定与状态门禁"]
  GATE --> STATE["共享 AppState"]
  DATA["确定性演示数据与已核验来源"] --> UI
  STATE --> UI
  ACTION -. "未来替换/并行" .-> ADAPTER["飞书与数据源适配层"]
  ADAPTER --> SERVICE["服务端集成服务"]
  SERVICE --> FEISHU["飞书文档 / 多维表 / 审批 / 任务 / 消息"]
  SERVICE --> SOURCES["经授权的研究与业务数据源"]
```

### 展示层

`src/features/` 按业务工作台组织组件与演示数据；`src/navigation/workspaces.ts` 定义七个导航入口。组件只调用语义动作，例如“确认轻量原型”“应用反馈”，不自行拼装跨模块状态。

### 状态与领域层

`src/state/app-state.ts` 定义候选、两轮验证、审批、版本、趋势回流、协同和九阶段流程类型；`AppStateContext.tsx` 实现动作与前置条件。所有阶段状态绑定当前 `candidateId`，候选切换时重置下游链路，从模型层阻止跨候选数据污染。

### 数据层

当前数据分为三类：

1. 确定性业务演示数据，用于候选、评分、两轮样本和素材展示。
2. 已核验公开来源摘要，携带链接、日期、口径与边界。
3. 飞书连接模拟记录，用本地 ID 和时间线证明预期编排，不对外发起请求。

## 4. 状态流与门禁

```mermaid
stateDiagram-v2
  [*] --> 趋势洞察
  趋势洞察 --> 产品概念: 选择趋势
  产品概念 --> 轻量营销: 选择候选
  轻量营销 --> 首轮验证: 原型已确认
  首轮验证 --> 确认立项: AI评审+48人演示完成
  确认立项 --> 量产营销: approved
  量产营销 --> 二轮验证: 素材包已生成
  二轮验证 --> 结果回流: 240人演示完成
  结果回流 --> 飞书协同: V1.1已应用
```

动作函数先读取当前状态并核对 `candidateId + status`；不满足时返回原状态，满足时一次性更新相关领域状态和流程阶段。已完成动作再次触发也不产生重复时间线，保证演示幂等。

## 5. 未来真实飞书适配层

当前页面的“飞书连接模拟”应保留为开发/演练模式。生产接入建议在受控服务端增加统一接口，前端不直接持有应用密钥。

```ts
type TraceContext = {
  requestId: string
  actorId: string
  candidateId: string
  version: string
  idempotencyKey: string
}

interface CollaborationAdapter {
  createProjectDocument(input: ProjectDocumentInput, trace: TraceContext): Promise<WriteReceipt>
  upsertBitableRecords(input: BitableBatchInput, trace: TraceContext): Promise<WriteReceipt>
  launchApproval(input: ApprovalInput, trace: TraceContext): Promise<WriteReceipt>
  createTasks(input: TaskBatchInput, trace: TraceContext): Promise<WriteReceipt>
  scheduleReminders(input: ReminderInput, trace: TraceContext): Promise<WriteReceipt>
}
```

### 映射建议

| 产品动作 | 飞书目标 | 核心字段 | 生产门禁 |
| --- | --- | --- | --- |
| 创建立项建议书 | 文档/知识库 | 候选、版本、证据、双轮结论、风险、负责人 | V1.1 回流 + 操作者确认 |
| 同步候选多维表 | 多维表格 | 候选字段、评分历史、样本标识、状态、来源 URL | 文档回执成功 + 字段校验 |
| 发起跨职能审批 | 审批 | 产品/研发/品牌/渠道节点及证据摘要 | 多维表回执成功 + 审批模板有效 |
| 分派任务 | 任务 | owner、责任、截止时间、关联审批/候选 | 审批已创建 + 人员映射成功 |
| 启用提醒 | 消息/自动化 | 24 小时、2 小时、逾期规则 | 任务回执成功 + 群/用户授权 |

适配层需把飞书返回的文档、记录、审批和任务 ID 写回本地业务记录，并保留错误码、重试次数和最后成功时间。写操作必须使用幂等键，网络超时只显示“状态未知/待核验”，不能擅自显示成功。

## 6. 安全与隐私

- 应用凭证只保存在服务端密钥管理系统，禁止进入前端包、仓库或日志。
- 按最小权限分别申请文档、多维表、审批、任务和消息能力；区分开发、测试、生产租户。
- 所有外部写入记录操作者、目标资源、请求 ID、幂等键和回执；高影响动作保留人工确认。
- 真实用户研究须收集知情同意，样本数据去标识化；分析表只保留必要字段并设置保留期限。
- 前端输出默认转义；服务端验证输入、目标租户和授权范围，避免越权写入与提示词/内容注入影响执行。
- 日志不得记录访问令牌、完整问卷自由文本、个人联系方式或未脱敏样本。

## 7. 合规与版权

- 将数据来源类型、访问日期、原始链接、摘要口径和使用边界作为一等字段；过期或失效来源进入复核队列。
- 任何“无糖/低糖”及健康利益文案必须通过配方/检测和法务门禁；普通食品不得使用医疗、保健、疾病预防或虚假专家背书。
- GB 28050-2025 于 2027-03-16 实施，系统可以前瞻校验，但必须与现行规则分开标注。依据：[国家卫健委标准问答](https://www.nhc.gov.cn/sps/c100087/202509/470fa4ff5de14dd38619223cce9da4e7.shtml)，访问日期 2026-07-20。
- 互联网食品宣传风险依据：[市场监管总局专项整治通知](https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/tssps/art/2026/art_6634fa5970974be2b469f49a269b9578.html)，访问日期 2026-07-20。
- AI 生成图显式标注“AI 生成概念图”，保存模型/工具、提示词、生成日期和原始文件；发布要求参考[人工智能生成合成内容标识办法](https://www.cac.gov.cn/2025-03/14/c_1743654684782215.htm)，访问日期 2026-07-20。
- 不缓存或再发布 NIQ 报告原图、品牌官网图片和社交平台用户内容；只展示自主摘要和原始链接。

## 8. 可观测性

当前 demo 以可见状态、门禁提示、确定性时间线和测试结果作为本地可观测证据。生产版建议增加：

- 前端：页面加载、动作开始/成功/失败、门禁阻断、异常边界；事件只带匿名业务 ID。
- 服务端：请求延迟、成功率、429/5xx、重试、幂等命中、授权失败和回执延迟。
- 业务：各阶段耗时、门禁通过率、回退次数、素材返工率、任务逾期率；真实业务效果单独建模，不与 AI 模拟分数混合。
- 告警：授权过期、写入结果未知、批量部分失败、来源过期和数据质量校验失败。
- 审计：从 `candidateId + version` 可回溯输入证据、动作、操作者和外部资源 ID。

## 9. 测试策略

- 单元：初始状态、候选切换重置、每个门禁、重复动作幂等、版本回流。
- 组件：导航、按钮启停、数据来源标签、状态反馈、总览联动与完整案例加载。
- 集成：逐步完成九阶段；完整案例进入协同后顺序执行五个动作。
- 构建：TypeScript 编译与 Vite 生产构建。
- 真实适配层上线前：契约测试、沙箱租户冒烟、部分失败、限流、超时、令牌失效和重放测试。

## 10. 部署

当前应用可构建为静态文件并部署到 Vercel：

```bash
npm install
npm test
npm run build
```

- 构建命令：`npm run build`
- 输出目录：`dist`
- 当前无需运行时环境变量。
- 上线后验证：直接访问首页、刷新不报错、七工作台可切换、完整案例可载入、窄屏关键按钮可操作、控制台无敏感信息。

生产地址为 [yuanqi-ai-innovation-engine.vercel.app](https://yuanqi-ai-innovation-engine.vercel.app)，源码位于 [JoyceLeo326/yuanqi-ai-innovation-engine](https://github.com/JoyceLeo326/yuanqi-ai-innovation-engine)，项目过程与交付说明归档在[飞书共创文档](https://my.feishu.cn/wiki/Dtq4wRQfViMRFGkbwlFc1lfEnEc)。
