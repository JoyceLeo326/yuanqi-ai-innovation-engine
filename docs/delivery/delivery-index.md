# 完整交付索引与最终检查表

更新日期：2026-07-20

## 1. 核心入口

| 入口 | 地址 | 当前状态 |
| --- | --- | --- |
| 在线演示 | [yuanqi-ai-innovation-engine.vercel.app](https://yuanqi-ai-innovation-engine.vercel.app) | Vercel 生产环境 `READY`；HTTP 200 |
| GitHub 仓库 | [JoyceLeo326/yuanqi-ai-innovation-engine](https://github.com/JoyceLeo326/yuanqi-ai-innovation-engine) | 私有仓库；完整源码与材料已同步 |
| 飞书共创文档 | [元气森林 AI 饮品创新共创页](https://my.feishu.cn/wiki/Dtq4wRQfViMRFGkbwlFc1lfEnEc) | 共创归档入口 |

三个发布入口已经落为真实地址；提交时优先提供在线演示，其次提供仓库与飞书归档。

## 2. 交付物索引

| 类别 | 文件 | 用途 | 提交时使用 |
| --- | --- | --- | --- |
| 项目入口 | [`README.md`](../../README.md) | 定位、能力矩阵、启动、真实性、目录与链接 | 仓库首页 |
| 比赛摘要 | [`submission-summary.md`](submission-summary.md) | 背景、问题、方案、创新、价值、落地 | 报名表/路演方案摘要 |
| 产品说明 | [`product-spec.md`](product-spec.md) | 用户、流程、工作台、门禁、数据模型、非功能与边界 | 产品附件/评委深读 |
| 技术说明 | [`technical-architecture.md`](technical-architecture.md) | React/Vite 架构、状态流、飞书适配、安全、合规、可观测与部署 | 技术附件/答辩 |
| 演示脚本 | [`demo-script.md`](demo-script.md) | 3–5 分钟点击路径、讲解词和备用方案 | 现场演示 |
| 飞书回填 | [`feishu-writeback.md`](feishu-writeback.md) | 可追加到现有共创文档的完整结构化内容 | 项目协作归档 |
| 产品验收 | [`qa-report.md`](qa-report.md) | 自动化门禁、桌面/移动端浏览器验收与逐屏截图 | 提交前与答辩现场核验 |
| 交付总表 | [`delivery-index.md`](delivery-index.md) | 全部材料索引与发布前检查 | 提交负责人核对 |
| 需求基线 | [`video-derived-requirements.md`](../requirements/video-derived-requirements.md) | 视频需求与验收标准 | 需求追溯 |
| 实施计划 | [`2026-07-19-ai-new-product-jury-demo.md`](../plans/2026-07-19-ai-new-product-jury-demo.md) | 技术路径、任务和验收 | 执行追溯 |
| 研究证据 | [`2026-07-20-source-dossier.md`](../research/2026-07-20-source-dossier.md) | 市场、用户、法规来源与使用边界 | 来源核验 |
| 版权清单 | [`asset-license-manifest.md`](../research/asset-license-manifest.md) | 素材许可与禁止搬运范围 | 版权核验 |

## 3. 比赛能力覆盖

| 命题能力 | 产品位置 | 验收证据 |
| --- | --- | --- |
| 趋势洞察 | 趋势洞察工作台 | TOP10、场景、痛点、机会、模拟证据链、已核验外部来源 |
| 产品定义 | 产品概念工作台 | 三款候选、统一商业字段、趋势证据、风险和选择交互 |
| 营销素材 | 营销工坊 | 验证版轻量原型 + 立项后量产版素材包 |
| 用户验证 | AI 陪审团 + 用户验证 | AI 双侧陪审、48 人首轮演示、240 人二轮演示、V1.1 回流 |
| 协同落地 | 飞书协同工作台 | 文档、多维表、审批、任务、提醒和时间线模拟 |

## 4. 已完成的材料检查

- [x] 根 README 包含项目定位、功能矩阵、快速启动、数据真实性、目录和真实交付链接。
- [x] 比赛摘要覆盖背景、问题、方案、创新、价值和落地路径。
- [x] 产品说明覆盖用户/角色、九阶段流程、七工作台、状态门禁、数据模型、非功能要求和边界。
- [x] 技术架构覆盖 React/Vite、共享状态流、未来飞书适配层、安全、合规、可观测和部署。
- [x] 演示脚本包含 3–5 分钟主路径、逐步点击、逐步讲解和失败备用方案。
- [x] 飞书回填稿包含 Joyce/Jerry 职责、已完成交付、演示路径、研究来源、数据声明和真实链接。
- [x] 外部研究链接注明统一访问/复核日期 2026-07-20，并写清使用边界。
- [x] 48/240 人、评分、版本变化和协同记录均明确标记为演示或模拟数据。
- [x] 三种发布入口均使用已核验的真实地址。

## 5. 发布与提交前检查

### 代码质量

- [x] `npm run lint` 通过：0 error / 0 warning。
- [x] `npm test` 全部通过并保存最终输出：12 个文件、40 个测试。
- [x] `npm run test:coverage` 通过：语句覆盖率 95.12%，四项指标均超过阈值。
- [x] `npm run build` 通过并确认 `dist` 可预览：35 个模块完成构建。
- [x] `npm audit --audit-level=moderate` 通过：0 个已知漏洞。
- [x] `git diff --check` 无空白错误。
- [ ] 审核 `git status`，确认没有凭证、个人数据、构建产物或无关文件。
- [ ] 记录最终提交 SHA，并确保线上构建对应同一提交。

### 产品与演示

- [ ] 从“从头演示”完整走通九阶段。
- [x] “一键载入完整案例”进入飞书协同且不重复累加记录。
- [x] 七个工作台均可访问，无空白页、遮挡或失效主操作。
- [x] 桌面与窄屏完成关键路径冒烟测试。
- [x] 页面中的演示数据、AI 模拟、真人演示样本、外部来源和飞书连接模拟标签清晰。
- [ ] 演示人员完成一次计时彩排，并能在 5 分钟内结束。

### 研究、合规与版权

- [x] 抽查所有外部链接可访问，来源标题、日期和摘要口径匹配。
- [x] 没有把公开趋势写成候选新品真实市场结论。
- [x] 没有未经验证的医疗、保健、无糖/低糖或检测声称。
- [x] 没有直接复制第三方报告图表、品牌官网图片/Logo 或社交平台用户内容；母品牌与“轻气候”均由自有 SVG/HTML 图形层实现。
- [x] 所有 AI 生成概念图在界面和资产台账中完成标识。

### 外部交付

- [x] GitHub 私有仓库已创建并同步完整源码与交付材料。
- [x] Vercel 生产部署成功；部署状态 `READY`，首页及静态资源返回 HTTP 200。
- [ ] 飞书共创文档已追加 [`feishu-writeback.md`](feishu-writeback.md) 的内容。
- [x] 在线演示地址已全文替换为真实生产地址。
- [x] GitHub 地址已全文替换为真实仓库地址。
- [x] 飞书地址已全文替换为真实共创文档地址。
- [x] 替换后全文搜索确认不再存在双花括号链接占位符。

## 6. 最终提交包建议顺序

1. 在线演示地址。
2. 一句话定位与 [`submission-summary.md`](submission-summary.md)。
3. 3–5 分钟演示视频或现场演示。
4. GitHub 仓库与根 README。
5. 产品说明、技术架构、研究证据和版权清单。
6. 飞书共创文档及职责/验收记录。
