# 元气森林 × 轻气候

把城市里正在发生的燥热、低气压和热闹，写成三瓶可以走进去感受的饮料故事。

这是一份可直接访问、交互和评审的完整竞赛作品。Joyce 与 Jerry 从真实公开资料里寻找饮品机会，设计了「轻气候」三口味产品家族，并把包装、故事、AI 多角色讨论、真人快测入口和飞书共创放进同一段渐进体验。

## 现在就看

- 在线作品：[yuanqi-ai-innovation-engine.vercel.app](https://yuanqi-ai-innovation-engine.vercel.app)
- 飞书共创：[轻气候共创文档](https://my.feishu.cn/wiki/Dtq4wRQfViMRFGkbwlFc1lfEnEc)
- 代码仓库：[JoyceLeo326/yuanqi-ai-innovation-engine](https://github.com/JoyceLeo326/yuanqi-ai-innovation-engine)

## 三瓶饮料，三种生活天气

| 口味 | 情绪转场 | 三段故事 |
| --- | --- | --- |
| 晴风青梅 · 青梅盐气 | 从燥热回到清醒 | 地铁口追上来的风、运动后的回气、把这一阵清爽发给朋友 |
| 桃雾微晴 · 白桃乌龙 | 从迟钝回到从容 | 第三封邮件前的低气压、露台晚霞吹散桃雾、下午重新轻一点 |
| 冰雨荔枝 · 荔枝薄荷 | 从沸腾回到通透 | 热闹火锅局、雨夜便利店、屋檐下两个人的降温时刻 |

每款都拥有独立瓶身、全身包装纹样、气候色彩、近看细节、带回家组合装与三张完整生活故事图。瓶身上的「元气森林」采用官网现行商标字形；「轻」是为本产品重新整理的主识别字，「气候」保留为右侧竖向签名。

## 一条自然的体验路线

1. **先感受今天**：烈日、桃雾、冰雨三张气候画面会改变页面色彩、动效与可选声景。
2. **再看见饮料**：在冰柜、近看、组合装和分享场景中挑选三款完整包装。
3. **让饮料讲故事**：每款饮料对应三张不同生活画面，产品图层与当前瓶身设计实时同步。
4. **听不同的人说**：消费者、产品、研发、营销与渠道角色从各自视角讨论这瓶饮料。
5. **收集真人感受**：任何访问者都能提交当下反馈，页面只展示真实写入本机的回答。
6. **回到共同创作**：最终方案、链接和后续协作回到 Joyce 与 Jerry 的飞书文档。

## 已完成的产品细节

- 桌面、平板、手机三套响应式构图；故事卡片在窄屏变为可滑动章节。
- 三款瓶身使用同一动态产品组件，官网商标、轻气候字标、口味与情绪文案同步更新。
- 九张独立故事图、三张趋势观察图、三张 AI 视角图，以及完整气候、冰柜、组合装和共创场景。
- 气候转场、漂浮、雨线、水汽、卡片位移和渐进揭示动效；完整支持 `prefers-reduced-motion`。
- 声音默认关闭，只有用户主动点击后才由浏览器合成，不依赖版权不明音频。
- 所有公开市场资料保留来源、日期与使用边界；真实资料只用于判断方向，不冒充产品检测或真实销量。
- AI 角色意见明确作为多视角讨论；真人反馈区不预填虚构人数或虚构结论。

## 本地运行

需要 Node.js 22.12 及以上版本。

```bash
npm install
npm run dev
```

提交前运行完整质量检查：

```bash
npm run quality
```

## 项目结构

```text
src/
  components/          品牌字标与共享组件
  features/
    climate/           首页气候故事与声景
    trends/            真实公开资料与视觉观察
    concepts/          三款瓶身、冰柜与包装体验
    marketing/         三口味九段故事
    jury/              多角色 AI 讨论
    validation/        真人快测入口
    collaboration/     飞书共创交付页
  state/               跨页面产品选择与交互状态
public/                产品、故事、趋势、陪审与场景资产
docs/
  research/            公开来源与素材边界
  delivery/            验收路线、产品说明与飞书回填稿
```

## 资料与素材边界

公开来源与口径见 [来源证据包](docs/research/2026-07-20-source-dossier.md)，素材归属与 AI 生成记录见 [素材版权清单](docs/research/asset-license-manifest.md)。页面中的产品、包装和生活场景属于本次竞赛创作；AI 讨论不等同于真人调研，最终配方、标签与功能声称仍需研发、检测和法务确认。

## 交付文件

- [作品讲述与验收路线](docs/delivery/demo-script.md)
- [轻气候产品说明](docs/delivery/product-spec.md)
- [实现与交互架构](docs/delivery/technical-architecture.md)
- [飞书最终回填稿](docs/delivery/feishu-writeback.md)
- [质量检查记录](docs/delivery/qa-report.md)
- [完整交付索引](docs/delivery/delivery-index.md)
