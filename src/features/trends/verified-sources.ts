export const VERIFIED_RESEARCH_DATE = '2026-07-21'

export const verifiedSourceCategories = ['市场', '品牌', '法规'] as const

export type VerifiedSourceCategory = (typeof verifiedSourceCategories)[number]

export type VerifiedSource = {
  title: string
  url: string
  publishedOrAccessed: string
  supports: string
  category: VerifiedSourceCategory
  useBoundary: string
}

export type PublicMarketFact = {
  value: string
  label: string
  detail: string
  sourceTitle: string
  sourceUrl: string
}

export const publicMarketFacts: readonly PublicMarketFact[] = [
  {
    value: '90%+',
    label: '核心人群的饮料渗透率',
    detail: 'NIQ 指出，Z 世代与千禧一代这两类关键消费群体的饮料渗透率均已超过 90%。',
    sourceTitle: '尼尔森IQ《2025 解构中国饮料行业增长新势能》',
    sourceUrl: 'https://nielseniq.cn/global/zh/insights/report/2025/china-beverage-report/',
  },
  {
    value: '双位数',
    label: '即饮茶 2025 年增速',
    detail: 'NIQ 公开报告显示，即饮茶已成为饮料第一大品类，2025 年仍保持双位数增长。',
    sourceTitle: '尼尔森IQ《2025 解构中国饮料行业增长新势能》',
    sourceUrl: 'https://nielseniq.cn/global/zh/insights/report/2025/china-beverage-report/',
  },
  {
    value: '182%',
    label: '中式养生水同比增速',
    detail: 'NIQ 披露，中式养生水上市一年多已达到十亿级规模，同比增速达到 182%。',
    sourceTitle: '尼尔森IQ《2025 解构中国饮料行业增长新势能》',
    sourceUrl: 'https://nielseniq.cn/global/zh/insights/report/2025/china-beverage-report/',
  },
  {
    value: '71%',
    label: '会认真研究成分的人',
    detail: 'NIQ × 小红书调研中，71% 的消费者会深入研究食品饮料的成分、产地与营养信息。',
    sourceTitle: '尼尔森IQ × 小红书《2025大食饮行业消费者心智及决策链路研究白皮书》',
    sourceUrl: 'https://nielseniq.cn/global/zh/insights/report/2025/rednote-foodbeverage-whitepaper/',
  },
  {
    value: '65%',
    label: '愿意参与新品共创的人',
    detail: '同一调研中，65% 的消费者愿意在社交平台参与食饮新品的互动与共创。',
    sourceTitle: '尼尔森IQ × 小红书《2025大食饮行业消费者心智及决策链路研究白皮书》',
    sourceUrl: 'https://nielseniq.cn/global/zh/insights/report/2025/rednote-foodbeverage-whitepaper/',
  },
  {
    value: '26%',
    label: '会因方便分享而尝新的人',
    detail: '同一调研中，26% 的消费者会因为新品便于在社交圈分享而购买。',
    sourceTitle: '尼尔森IQ × 小红书《2025大食饮行业消费者心智及决策链路研究白皮书》',
    sourceUrl: 'https://nielseniq.cn/global/zh/insights/report/2025/rednote-foodbeverage-whitepaper/',
  },
] as const

export const verifiedSources: VerifiedSource[] = [
  {
    title: '2025 解构中国饮料行业增长新势能',
    url: 'https://nielseniq.cn/global/zh/insights/report/2025/china-beverage-report/',
    publishedOrAccessed: '发布 2025-09-04 · 访问 2026-07-21',
    supports:
      'Z世代饮用场景延伸至运动补给、养生、悦己和熬夜；即饮茶成为第一大品类，功能饮料增速领先，中式养生水同比增长182%。',
    category: '市场',
    useBoundary: '仅引用或自行重绘数据，不复制报告图表、封面或其他第三方视觉资产。',
  },
  {
    title: '2025大食饮行业消费者心智及决策链路研究白皮书',
    url: 'https://nielseniq.cn/global/zh/insights/report/2025/rednote-foodbeverage-whitepaper/',
    publishedOrAccessed: '发布 2025-07-30 · 访问 2026-07-21',
    supports:
      '71%受访者会研究成分、产地和营养信息；65%愿参与社媒新品互动共创，26%因便于社交分享而购买新品。',
    category: '市场',
    useBoundary: '仅引用结论或重绘数据；原报告图表与封面不直接嵌入产品。',
  },
  {
    title: '即时零售品牌“美团闪购”正式发布',
    url: 'https://www.meituan.com/news/NN25041508500227X',
    publishedOrAccessed: '发布 2025-04-15 · 访问 2026-07-21',
    supports:
      '酒水饮料属于30分钟到家核心品类；当时美团非餐饮即时零售日单量已超过1800万，支持即时补给场景设计。',
    category: '市场',
    useBoundary: '仅引用数据和场景结论，不复制美团界面、标志或新闻配图。',
  },
  {
    title: '旗下产品—元气森林',
    url: 'https://www.yuanqisenlin.com/product',
    publishedOrAccessed: '发布日期未标注 · 访问 2026-07-21',
    supports:
      '官方公开气泡水、茶饮、电解质饮料等产品矩阵与2026气泡水升级信息，可用于判断新品与现有组合的差异。',
    category: '品牌',
    useBoundary: '企业自述仅作品牌公开信息引用；页面文案与产品图片无公开再利用许可。',
  },
  {
    title: '工厂介绍—元气森林',
    url: 'https://www.yuanqisenlin.com/about/factory',
    publishedOrAccessed: '发布日期未标注 · 访问 2026-07-21',
    supports:
      '官方披露绿色工厂、清洁能源、智能生产线和碳中和产业园方向，可支撑可持续评分维度与工厂数字化叙事。',
    category: '品牌',
    useBoundary: '企业自述仅作引用或文字概括；官方工厂照片未经许可不直接嵌入。',
  },
  {
    title: '健康中国行动（2019—2030年）',
    url: 'https://www.nhc.gov.cn/guihuaxxs/c100133/201907/2a6ed52f1c264203b5351bdbbadd2da8.shtml',
    publishedOrAccessed: '发布 2019-07-15 · 访问 2026-07-21',
    supports:
      '倡导人均每日添加糖不高于25克，优先白水或茶水、少喝含糖饮料，为控糖与茶饮方向提供公共健康依据。',
    category: '法规',
    useBoundary: '仅作公共健康背景引用，不据此宣传具体产品具有疾病预防、治疗或保健功效。',
  },
  {
    title: '国家卫健委关于推动无糖食品行业发展提案的答复',
    url: 'https://www.nhc.gov.cn/wjw/tia/202201/34a3601929e24672a1e067ae450e0fa5.shtml',
    publishedOrAccessed: '发布 2022-01-25 · 访问 2026-07-21',
    supports:
      '确认现行GB 28050-2011阈值：液体低糖不高于5g/100mL，无糖不高于0.5g/100mL。',
    category: '法规',
    useBoundary: '只有配方计算或检测结果满足阈值时才可使用低糖、无糖声称；模拟数据不得包装成检测结论。',
  },
  {
    title: '市场监管总局关于开展网络食品销售虚假宣传专项整治行动的通知',
    url: 'https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/tssps/art/2026/art_6634fa5970974be2b469f49a269b9578.html',
    publishedOrAccessed: '发布 2026-04-29 · 访问 2026-07-21',
    supports:
      '明确整治普通食品保健或疾病声称、成分功能虚假描述、专家虚假推荐、伪造检测数据与虚假交易评价。',
    category: '法规',
    useBoundary: '用于营销文案与智能体输出审核；不得以营养师、医生或科研机构名义做未经证实的推荐。',
  },
  {
    title: 'GB 28050-2025《预包装食品营养标签通则》问答',
    url: 'https://www.nhc.gov.cn/sps/c100087/202509/470fa4ff5de14dd38619223cce9da4e7.shtml',
    publishedOrAccessed: '发布 2025-09-25 · 访问 2026-07-21',
    supports:
      '新标准自2027-03-16实施，届时糖成为强制营养标示项，并新增儿童青少年避免过量摄入盐油糖提示语。',
    category: '法规',
    useBoundary: '可用于原型前瞻适配，但必须明确研究日尚未生效，不得描述为当前强制要求。',
  },
]

export function getVerifiedSourcesByCategory(category: VerifiedSourceCategory) {
  return verifiedSources.filter((source) => source.category === category)
}
