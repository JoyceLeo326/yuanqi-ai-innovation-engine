export type VisualChapterPlacement = 'climate' | 'product' | 'story' | 'jury' | 'collaboration'

export type VisualChapter = {
  id: string
  placement: VisualChapterPlacement
  kicker: string
  title: string
  story: string
  image: string
  alt: string
  climate: string
  flavor: string
  judgeHighlight: string
  palette: readonly [string, string]
  href: `/visual/${string}`
}

const chapter = (
  value: Omit<VisualChapter, 'href'>,
): VisualChapter => ({ ...value, href: `/visual/${value.id}` })

export const visualChapters: readonly VisualChapter[] = [
  chapter({
    id: 'qingmei-sunlit-alley', placement: 'climate', kicker: '晴风 · 12:40', title: '风先拐进了巷口',
    story: '柏油路还热着，树影已经摇起来。青梅的酸像第一阵穿过衣领的风，让赶路的人轻轻醒了一下。',
    image: '/chapters/qingmei-sunlit-alley.webp', alt: '盛夏阳光下有树影与清风的城市巷口', climate: '晴风', flavor: '青梅盐气',
    judgeHighlight: '把抽象的清醒感放进熟悉的通勤场景，口味记忆从第一眼就开始。', palette: ['#b7e66c', '#1d6b52'],
  }),
  chapter({
    id: 'peach-haze-window', placement: 'climate', kicker: '桃雾 · 15:06', title: '午后的光，慢慢变软',
    story: '第三封邮件停在光标前，窗边的桃色雾气却先松开了。白桃的柔和与乌龙的焙火，把下午还给从容。',
    image: '/chapters/peach-haze-window.webp', alt: '桃色薄雾笼着午后窗边与柔软光线', climate: '桃雾', flavor: '白桃乌龙',
    judgeHighlight: '用光线变化表达情绪转场，让产品利益点从功能语言变成身体感受。', palette: ['#ffb6a8', '#9c526c'],
  }),
  chapter({
    id: 'lychee-rain-neon', placement: 'climate', kicker: '冰雨 · 21:18', title: '热闹的夜，被雨洗亮了',
    story: '锅里的热气和笑声一起升高，窗外蓝色的雨落下来。荔枝先甜一瞬，薄荷随后把拥挤的温度拉开。',
    image: '/chapters/lychee-rain-neon.webp', alt: '雨夜霓虹与热闹街景交织的清凉蓝色城市', climate: '冰雨', flavor: '荔枝薄荷',
    judgeHighlight: '让热闹与清凉同时出现，建立聚餐场景里清晰的饮用理由。', palette: ['#67d7ef', '#4965be'],
  }),
  chapter({
    id: 'qingmei-orchard-macro', placement: 'product', kicker: '原料近看', title: '青梅表面，还留着一层晨光',
    story: '青梅不只是一种酸。果皮的青、盐晶的亮与细小水珠一起，把清爽写成一张可以靠近看的材料地图。',
    image: '/chapters/qingmei-orchard-macro.webp', alt: '带着水珠的青梅果实与晨光微距质感', climate: '晴风', flavor: '青梅盐气',
    judgeHighlight: '原料质感与包装纹样共用一套视觉语汇，形成从果实到货架的品牌连续性。', palette: ['#c7ec73', '#548c3d'],
  }),
  chapter({
    id: 'qingmei-salt-bubbles', placement: 'product', kicker: '气泡近看', title: '盐晶亮一下，气泡跟着醒来',
    story: '透明气泡穿过盐晶和青绿色折光，酸、咸与清凉不必写成说明书，眼睛已经先尝到一口。',
    image: '/chapters/qingmei-salt-bubbles.webp', alt: '青绿色气泡穿过盐晶与透明水光的微距画面', climate: '晴风', flavor: '青梅盐气',
    judgeHighlight: '把味觉层次转译成可视化材质，支持包装、详情页与动效统一复用。', palette: ['#d9f69a', '#4ba783'],
  }),
  chapter({
    id: 'peach-petal-tea-steam', placement: 'product', kicker: '香气近看', title: '桃香没有扑过来，它只是轻轻靠近',
    story: '花瓣边缘被暖光照透，乌龙茶香像一层很薄的雾。甜感被留在远处，先让人感到轻和松。',
    image: '/chapters/peach-petal-tea-steam.webp', alt: '白桃花瓣与乌龙茶雾在暖光里的细腻静物', climate: '桃雾', flavor: '白桃乌龙',
    judgeHighlight: '弱化常见的甜腻桃粉，用茶感和留白建立更成熟的购买吸引力。', palette: ['#ffd0c7', '#b66b79'],
  }),
  chapter({
    id: 'peach-oolong-texture', placement: 'product', kicker: '焙火近看', title: '柔软之后，留下一点茶的骨架',
    story: '桃肉的柔润、茶叶的卷曲与琥珀色水光叠在一起。入口先柔和，回味再慢慢站稳。',
    image: '/chapters/peach-oolong-texture.webp', alt: '白桃果肉乌龙茶叶与琥珀色水光的材料静物', climate: '桃雾', flavor: '白桃乌龙',
    judgeHighlight: '用柔与稳的材质对照解释复合风味，也为桃子瓶身提供更清晰的版式节奏。', palette: ['#ffcab8', '#8f5963'],
  }),
  chapter({
    id: 'lychee-crystal-fruit', placement: 'product', kicker: '果肉近看', title: '荔枝像一颗刚融开的冰',
    story: '半透明果肉折出细碎蓝光，清甜看得见，却没有黏住画面。它更像雨落下来之前的一口凉气。',
    image: '/chapters/lychee-crystal-fruit.webp', alt: '半透明荔枝果肉折射冰蓝色光线的微距静物', climate: '冰雨', flavor: '荔枝薄荷',
    judgeHighlight: '把高甜水果处理成轻透冰感，回应消费者对清爽与低负担的直觉期待。', palette: ['#bdf5fb', '#4384c3'],
  }),
  chapter({
    id: 'lychee-mint-rain', placement: 'product', kicker: '凉感近看', title: '薄荷把雨滴切成了很多小片',
    story: '叶脉、冰裂与水珠组成同一种节奏，凉感从中心向外散开，像一场只落在舌尖的短雨。',
    image: '/chapters/lychee-mint-rain.webp', alt: '薄荷叶脉冰裂纹与水珠组成的蓝绿微距画面', climate: '冰雨', flavor: '荔枝薄荷',
    judgeHighlight: '一套可延展的冰雨纹样，能同时覆盖瓶身、组合装、互动背景与社交物料。', palette: ['#9de9e6', '#3969b3'],
  }),
  chapter({
    id: 'qingmei-bike-commute', placement: 'story', kicker: '通勤故事 01', title: '红灯结束，风刚好追上来',
    story: '骑行的人停在树荫边，衬衫后背还带着热。绿灯亮起时，青梅的酸和街角的风一起把状态拉回来。',
    image: '/chapters/qingmei-bike-commute.webp', alt: '盛夏城市树荫下骑行通勤者等待绿灯', climate: '晴风', flavor: '青梅盐气',
    judgeHighlight: '将解渴场景前移到状态切换的一刻，产品不只陪伴运动，也陪伴重新出发。', palette: ['#c7ed73', '#388c65'],
  }),
  chapter({
    id: 'qingmei-rooftop-breeze', placement: 'story', kicker: '通勤故事 02', title: '下班后的屋顶，风比消息先到',
    story: '手机屏幕暗下去，远处的云刚好让出一条亮边。两个人靠着栏杆，分享今天第一段不赶时间的风。',
    image: '/chapters/qingmei-rooftop-breeze.webp', alt: '傍晚屋顶上迎着清风休息的年轻朋友', climate: '晴风', flavor: '青梅盐气',
    judgeHighlight: '把单人提神延展为朋友分享，增加社交传播与双瓶购买的自然理由。', palette: ['#d9f28c', '#597e63'],
  }),
  chapter({
    id: 'peach-library-afternoon', placement: 'story', kicker: '午后故事 01', title: '翻到下一页，下午也跟着松了一点',
    story: '图书馆的冷气很轻，窗外的云停得很低。她抬头喝一口，桃香与纸页的气味安静地落在一起。',
    image: '/chapters/peach-library-afternoon.webp', alt: '午后图书馆窗边阅读的年轻女孩与桃色柔光', climate: '桃雾', flavor: '白桃乌龙',
    judgeHighlight: '锁定学习与办公间隙的轻提振需求，用安静画面区别于强刺激能量饮料。', palette: ['#ffd4c9', '#9f6474'],
  }),
  chapter({
    id: 'peach-train-window', placement: 'story', kicker: '午后故事 02', title: '列车穿过云影，她终于没有赶下一件事',
    story: '车窗把城市拉成长长的色带，白桃的柔和先落下来，乌龙的余韵陪她把呼吸慢下来。',
    image: '/chapters/peach-train-window.webp', alt: '年轻女孩在列车窗边望向桃色云影与城市风景', climate: '桃雾', flavor: '白桃乌龙',
    judgeHighlight: '把“从容”变成可被想象的短途移动体验，适合车站与便利店的即时购买。', palette: ['#ffc7bb', '#76566d'],
  }),
  chapter({
    id: 'lychee-night-market', placement: 'story', kicker: '热闹故事 01', title: '夜市正热，手里的雨刚好够凉',
    story: '铁板滋响、招牌发亮、人群从身边擦过。荔枝的甜先接住热闹，薄荷再把体感轻轻降下来。',
    image: '/chapters/lychee-night-market.webp', alt: '蓝色雨光下热闹夜市与年轻朋友的夏夜场景', climate: '冰雨', flavor: '荔枝薄荷',
    judgeHighlight: '在高温高声量场景中提供鲜明的冰雨符号，形成更强的货架与社交记忆。', palette: ['#7ce5ef', '#424ba7'],
  }),
  chapter({
    id: 'lychee-summer-cinema', placement: 'story', kicker: '热闹故事 02', title: '电影散场，雨还替大家留着凉意',
    story: '人群从影院门口涌出来，剧情还没聊完。雨后的地面倒映霓虹，笑声与气泡一样没有急着停。',
    image: '/chapters/lychee-summer-cinema.webp', alt: '雨后影院外聊天的年轻朋友与蓝紫霓虹倒影', climate: '冰雨', flavor: '荔枝薄荷',
    judgeHighlight: '串联观影、聚会与夜间便利店，建立年轻消费者可连续发生的生活路径。', palette: ['#8ce7ef', '#6547aa'],
  }),
  chapter({
    id: 'sensory-design-studio', placement: 'jury', kicker: '共创现场 01', title: '香气、颜色和声音，被摆在同一张桌上',
    story: '研究员把果香卡、颜色样与气泡声谱放在一起。大家不急着下结论，先找出身体真正记住的那一刻。',
    image: '/chapters/sensory-design-studio.webp', alt: '摆满果香色卡材质样本与声音波形的感官设计桌', climate: '三种气候', flavor: '感官共创',
    judgeHighlight: '展示从情绪词到感官参数的转译方法，让概念创新拥有可继续验证的设计过程。', palette: ['#ffd37b', '#596b9b'],
  }),
  chapter({
    id: 'multi-role-roundtable', placement: 'jury', kicker: '共创现场 02', title: '不同视角，把彼此没想到的留在桌上',
    story: '讨论散场后，不同的座椅还围着同一张桌。学生聊课间，白领聊三点钟，渠道同事盯着冰柜；分歧被留了下来，下一轮问题也因此更清楚。',
    image: '/chapters/multi-role-roundtable.webp', alt: '不同座椅围着摆有色卡材质与风味样本的圆桌', climate: '多视角', flavor: 'AI 预演',
    judgeHighlight: 'AI 先扩展问题空间，真人试喝再决定答案，效率提升与决策边界同时清晰。', palette: ['#f2b56c', '#5773a6'],
  }),
  chapter({
    id: 'shelf-choice-research', placement: 'jury', kicker: '共创现场 03', title: '真正的选择，发生在冰柜门打开的三秒里',
    story: '三款瓶子站在真实货架环境中，视线、手势与停留时间被认真记录。好看只是开始，被看见又被拿起才算数。',
    image: '/chapters/shelf-choice-research.webp', alt: '便利店冰柜前进行饮料货架选择观察的消费者', climate: '货架现场', flavor: '真实验证',
    judgeHighlight: '将审美判断连接到可观测的拿取行为，为包装迭代留下清楚的验证指标。', palette: ['#afe29b', '#436a85'],
  }),
  chapter({
    id: 'tasting-note-wall', placement: 'collaboration', kicker: '共创收束 01', title: '每一口感受，都能回到下一版里',
    story: '有人写下“像下班后的第一阵风”，有人圈住“茶感再多一点”。零散反馈被整理成下一轮真的会做的动作。',
    image: '/chapters/tasting-note-wall.webp', alt: '贴满试喝感受色卡与产品调整便签的共创墙', climate: '真人试喝', flavor: '反馈闭环',
    judgeHighlight: '把消费者语言直接连接产品、包装与传播调整，形成能持续运行的共创闭环。', palette: ['#f4cf77', '#6f7b9e'],
  }),
  chapter({
    id: 'feishu-co-creation-table', placement: 'collaboration', kicker: '共创收束 02', title: 'Joyce 和 Jerry，把同一个故事继续往前推',
    story: '屏幕里是共创文档，桌面上是包装样、试喝记录与下一轮待办。每一次选择都有来源，也有人接着把它做完。',
    image: '/chapters/feishu-co-creation-table.webp', alt: '两位创作者在桌边用飞书文档整理包装与试喝材料', climate: '持续共创', flavor: '协作接力',
    judgeHighlight: '文档、代码、线上体验与验证记录保持同源，团队能看见概念如何成为可交付产品。', palette: ['#ffbf8a', '#496b91'],
  }),
  chapter({
    id: 'mission-conflict-subway', placement: 'climate', kicker: '真实起点 01', title: '赶到换乘口，身体先提出了问题',
    story: '林澈刚穿过闷热的人流，甜味刺激和温和恢复不能同时占满这一口。选择从具体时刻与真实冲突开始。',
    image: '/chapters/mission-conflict-subway.webp', alt: '闷热早高峰中林澈在地铁换乘图前停下判断', climate: '城市闷热', flavor: '用户冲突',
    judgeHighlight: '先让用户说出时刻、需要与同行关系，再生成候选，避免用画像标签代替真实情境。', palette: ['#b8e3cb', '#17221e'],
  }),
  chapter({
    id: 'mission-candidate-comparison', placement: 'jury', kicker: '同尺比较 01', title: '三杯放在一起，价值和代价才都看得见',
    story: '青梅盐气、白桃乌龙与荔枝薄荷拥有相同的信息尺度：承诺、代价、匹配度和第一步，缺一项都不能进入确认。',
    image: '/chapters/mission-candidate-comparison.webp', alt: '林澈与宁在工作室同尺比较三杯无品牌饮料样品', climate: '三条路线', flavor: '候选比较',
    judgeHighlight: '推荐不是唯一答案；三条候选使用同一套字段，用户可以看见被牺牲的部分。', palette: ['#d9efca', '#e7b7a6'],
  }),
  chapter({
    id: 'mission-human-confirmation', placement: 'jury', kicker: '人工确认 02', title: '系统先推荐，人再把选择放进确认框',
    story: '林澈与宁保留另外两张候选卡，只把主动选择的一张放入透明确认框。下载与后续试饮在这一步之后才开放。',
    image: '/chapters/mission-human-confirmation.webp', alt: '两位共创者把绿色方案卡放入透明确认框', climate: '责任时刻', flavor: '显式确认',
    judgeHighlight: '把选择、确认与交付拆开，防止系统推荐被误解为已经替用户做出决定。', palette: ['#b9dcc8', '#f1c3a5'],
  }),
  chapter({
    id: 'mission-feedback-rerank', placement: 'collaboration', kicker: '反馈回流 03', title: '第二轮不是重来，而是带着证据改顺序',
    story: '四个人把盐感、清醒速度与分享阻力变成结构化反馈。下一轮的匹配度、理由与第一步因此真正重排。',
    image: '/chapters/mission-feedback-rerank.webp', alt: '四位年轻人围绕三杯饮料与反馈标记进行第二轮试饮', climate: '第二轮', flavor: '反馈重排',
    judgeHighlight: '反馈不是结束页上的一句感谢，而是下一轮候选分数、理由和验证动作的输入。', palette: ['#8cc6b2', '#f0b49d'],
  }),
]

export const getVisualChapters = (placement: VisualChapterPlacement) =>
  visualChapters.filter((chapterItem) => chapterItem.placement === placement)
