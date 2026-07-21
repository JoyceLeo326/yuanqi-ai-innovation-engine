# 《轻气候》完整交付索引

## 在线成果

| 成果 | 地址 | 用途 |
| --- | --- | --- |
| 完整作品 | https://yuanqi-ai-innovation-engine.vercel.app | 评审与公开体验 |
| GitHub | https://github.com/JoyceLeo326/yuanqi-ai-innovation-engine | 源码、资产与版本 |
| 飞书共创 | https://my.feishu.cn/wiki/Dtq4wRQfViMRFGkbwlFc1lfEnEc | Joyce × Jerry 继续协作 |

## 交付文档

| 文件 | 内容 |
| --- | --- |
| [submission-summary.md](submission-summary.md) | 比赛提交摘要与核心亮点 |
| [product-spec.md](product-spec.md) | 三款产品、包装系统、体验与验收标准 |
| [technical-architecture.md](technical-architecture.md) | 动态瓶身、图片分层、响应式与真实性架构 |
| [demo-script.md](demo-script.md) | 4 分 30 秒讲述路线与 90 秒备用路线 |
| [feishu-writeback.md](feishu-writeback.md) | 可直接写入飞书的最终内容 |
| [qa-report.md](qa-report.md) | 当前版本质量检查结果 |

## 研究与素材

| 文件 | 内容 |
| --- | --- |
| [2026-07-20-source-dossier.md](../research/2026-07-20-source-dossier.md) | 公开市场、消费、品牌与法规来源 |
| [asset-license-manifest.md](../research/asset-license-manifest.md) | 原创、AI 生成与外部商标资产边界 |
| `docs/assets/` | 生成图原始文件与可继续编辑的源资产 |
| `public/` | 网站实际加载的优化资产 |

## 页面验收

- [x] 首页三种气候可切换，动效与产品同步，声景默认关闭。
- [x] 趋势页包含可回原文的真实公开来源与三张视觉观察图。
- [x] 产品页包含三款瓶身、冰柜、近看、组合装和分享方式。
- [x] 三款瓶身使用官网商标字形、大号「轻」、竖向「气候」和独立口味层级。
- [x] 桃子瓶只使用专属平衡版式；青梅和荔枝原有格式保持不变并有回归测试锁定。
- [x] 三口味各三张不同故事图，共九张；产品图层与当前包装同步。
- [x] 新增二十张独立视觉章节，分布在气候、产品、生活、AI 与飞书五段；每张可点击、可复制链接、可前后切换并返回原位。
- [x] AI 页包含消费者与企业多视角讨论和三张视觉章节图。
- [x] 快测页从空状态开始，只展示访问者实际提交的本地反馈。
- [x] 飞书页包含共创场景、三款同步产品与真实链接。
- [x] 桌面、平板、手机均有独立响应式规则和触控布局。
- [x] 减少动态、键盘焦点、语义标签和最小触控目标已覆盖。

## 发布验收

- [x] 完整 `npm run quality` 通过：17 个测试文件、59 项测试、0 lint error / warning，Vite 生产构建成功。
- [x] 本轮 20 张章节 WebP 与 20 张源 PNG 均存在并可解码；20 条引用路径唯一且无缺失。
- [x] 七个页面浏览器无断图、无业务控制台错误、无页面级横向溢出。
- [x] 最终提交已通过 PR #3 合并到 GitHub `main`，合并提交为 `1726dd6`。
- [x] Vercel 生产部署 `Do8RonDgZNrM8X6AbTH7MKQJ3cwZ` 完成；首页、独立章节链接与图片均返回 HTTP 200。
- [x] 飞书最终内容已写入 revision 1022；标题、二十幅章节、桃子专属排版、59 项测试、PR #3 与生产部署信息均已回读确认。

发布验收项只在取得真实结果后勾选，避免把准备状态写成完成状态。
