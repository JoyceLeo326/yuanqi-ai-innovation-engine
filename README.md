# 元气森林 AI 饮品创新引擎

一个以“AI 新品陪审团”为核心的多智能体饮品创新决策 demo。它把趋势证据、候选概念、双模式营销素材、两轮验证、版本回流和飞书协同串成可操作的九阶段闭环，帮助评委在 3–5 分钟内看见从机会发现到协同执行的完整路径。

> 数据真实性：本项目是无后端、无密钥也能运行的比赛演示原型。产品评分、48 人首轮快测、240 人二轮验证和飞书执行记录均为确定性演示数据，不是实际招募、真实调研、真实投放或真实飞书 API 调用。外部市场与法规资料截至 2026-07-20 核验，正式商业决策仍须经过研发、检测、法务、财务和渠道评估。

## 访问入口

- 在线演示：[https://yuanqi-ai-innovation-engine.vercel.app](https://yuanqi-ai-innovation-engine.vercel.app)
- GitHub 仓库：[https://github.com/JoyceLeo326/yuanqi-ai-innovation-engine](https://github.com/JoyceLeo326/yuanqi-ai-innovation-engine)
- 飞书共创文档：[元气森林 AI 饮品创新共创页](https://my.feishu.cn/wiki/Dtq4wRQfViMRFGkbwlFc1lfEnEc)

Vercel 生产版本已于 2026-07-20 部署并返回 HTTP 200；GitHub 仓库已同步完整源码与交付材料。飞书链接用于团队共创归档。

## 功能矩阵

| 工作台 | 解决的问题 | 关键交互与输出 | 数据标识 |
| --- | --- | --- | --- |
| 总览 | 全局进度和下一步是什么 | 九阶段进度、四类 Agent、风险来源、一键载入完整案例、重置演示 | 演示数据 |
| 趋势洞察 | 哪些机会值得进入概念池 | 趋势 TOP10、场景、痛点、竞品机会、模拟证据链、已核验外部来源 | 演示数据 / 已核验外部来源 |
| 产品概念 | 哪个候选更值得验证 | 三款候选并行对比、商业字段、趋势证据、风险、主推概念选择 | 演示数据 |
| 营销工坊 | 用什么表达验证或放大概念 | 验证版轻量原型；立项后解锁量产版全渠道素材包 | 演示数据 |
| AI 陪审团 | 消费者与企业视角如何评判 | 5 类消费者 + 4 类企业角色、产品力/营销力、六维评分、风险和优化建议 | AI 模拟验证 |
| 用户验证 | 是否立项、量产表达是否有效 | 48 人首轮快测演示、立项门禁、240 人二轮验证演示、V1.1 回流 | 固定演示样本，非真实调研 |
| 飞书协同 | 如何把结论变成组织动作 | 立项建议书、多维表、审批、Joyce/Jerry 任务、提醒、时间线 | 飞书连接模拟，不写入真实飞书 |

## 九阶段闭环

趋势洞察 → 产品概念 → 轻量营销 → 首轮验证 → 确认立项 → 量产营销 → 二轮验证 → 结果回流 → 飞书协同。

状态门禁确保后续动作只在前置证据完成后解锁。例如：轻量原型确认后才能运行 AI 陪审；首轮快测完成后才能立项；立项后才能生成量产素材；二轮验证完成后才能回流 V1.1；回流完成后才能生成飞书连接模拟记录。

## 快速启动

准备可运行本项目的 Node.js 与 npm 环境，然后执行：

```bash
npm install
npm run dev
```

Vite 会在终端输出本地访问地址。提交或部署前执行：

```bash
npm test
npm run build
npm run preview
```

## 推荐演示方式

1. 从“总览”点击“从头演示”。
2. 按左侧导航依次进入趋势、概念、营销、陪审、验证、营销、验证与飞书协同。
3. 若时间不足，在“总览”点击“一键载入完整案例”，系统会直接进入反馈已回流但尚未执行协同动作的主案例。

完整话术和逐次点击路径见 [演示脚本](docs/delivery/demo-script.md)。

## 数据、研究与素材边界

- 外部趋势与法规来源只用于方向判断，并在界面中展示来源、时间、口径与使用边界；不把第三方结论包装为新品真实验证。
- “无糖”“低糖”等声称只有在配方计算或检测满足适用标准后才能使用；概念原型不作医疗、保健或疾病预防承诺。
- 核心产品与营销视觉采用原创 CSS/SVG 或明确标注的 AI 生成概念资产；不直接复制第三方报告图表、品牌官网图片或社交平台截图。
- 研究证据见 [来源证据包](docs/research/2026-07-20-source-dossier.md)，素材规则见 [版权清单](docs/research/asset-license-manifest.md)。

## 目录

```text
.
├─ src/
│  ├─ features/          # 七个工作台及确定性演示数据
│  ├─ navigation/        # 工作台导航定义
│  └─ state/             # 共享状态、门禁与九阶段流程
├─ docs/
│  ├─ requirements/      # 视频需求基线
│  ├─ plans/             # 实施计划
│  ├─ research/          # 研究证据与素材版权
│  └─ delivery/          # 比赛方案、产品、技术、演示和回填材料
├─ package.json
└─ README.md
```

## 交付材料

- [比赛提交摘要](docs/delivery/submission-summary.md)
- [产品说明书](docs/delivery/product-spec.md)
- [技术架构](docs/delivery/technical-architecture.md)
- [3–5 分钟演示脚本](docs/delivery/demo-script.md)
- [飞书回填稿](docs/delivery/feishu-writeback.md)
- [产品验收报告与逐屏截图](docs/delivery/qa-report.md)
- [交付索引与最终检查表](docs/delivery/delivery-index.md)
