import { useAppState } from '../../state/AppStateContext'
import { GenkiForestOfficialMark, LightClimateMark } from '../../components/BrandMarks'
import { getCandidateById } from '../concepts/demo-candidates'
import { ProductVisual } from '../concepts/ProductVisual'

const deliveryLinks = [
  {
    label: '飞书共创文档',
    note: '需求、设计、真实来源与最终截图放在同一处',
    href: 'https://my.feishu.cn/wiki/Dtq4wRQfViMRFGkbwlFc1lfEnEc?from=from_copylink',
    action: '打开共创文档',
  },
  {
    label: 'GitHub 工程',
    note: '完整前端、测试、图片资产和构建记录',
    href: 'https://github.com/JoyceLeo326/yuanqi-ai-innovation-engine',
    action: '查看代码',
  },
  {
    label: '线上体验',
    note: '手机、平板和电脑都能直接打开',
    href: 'https://yuanqi-ai-innovation-engine.vercel.app',
    action: '打开产品',
  },
] as const

export function FeishuCollaboration() {
  const { candidates, selectedCandidateId } = useAppState()
  const candidate = getCandidateById(candidates, selectedCandidateId)

  return (
    <div className="delivery-hub">
      <section className="delivery-hub-hero">
        <img alt="轻气候共创工作室" src="/scenes/co-creation-studio.webp" />
        <div className="delivery-hub-copy">
          <div className="delivery-brand-lockup">
            <GenkiForestOfficialMark inverted />
            <LightClimateMark compact inverted />
          </div>
          <p className="eyebrow">Joyce × Jerry × 轻气候</p>
          <h2>让好想法，在同一份文档里继续长</h2>
          <p>故事、包装、真实反馈和下一步都收在一起。打开链接，团队看到的就是同一版。</p>
          <a href={deliveryLinks[0].href} rel="noreferrer" target="_blank">回到飞书共创</a>
        </div>
        <div className="delivery-hub-product"><ProductVisual candidate={candidate} compact /></div>
      </section>

      <section aria-labelledby="delivery-links-title" className="delivery-link-section">
        <header><p className="eyebrow">三个入口，一套交付</p><h3 id="delivery-links-title">从文档、代码到线上体验</h3></header>
        <div>
          {deliveryLinks.map((item, index) => (
            <article key={item.label}>
              <span>0{index + 1}</span>
              <strong>{item.label}</strong>
              <p>{item.note}</p>
              <a href={item.href} rel="noreferrer" target="_blank">{item.action}</a>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="shared-work-title" className="shared-work-section">
        <div className="shared-work-visual">
          <img alt="轻气候三款包装材料板" src="/scenes/package-material-board.webp" />
          <div aria-label="同步展示三款最新瓶身" className="shared-work-products">
            {candidates.map((item) => <ProductVisual candidate={item} compact key={item.id} />)}
          </div>
          <span>三种气候，一套家族骨架</span>
        </div>
        <div className="shared-work-copy">
          <p className="eyebrow">各自擅长的，正好拼在一起</p>
          <h3 id="shared-work-title">Joyce 和 Jerry，接下来怎么接力</h3>
          <div aria-label="轻气候三款风味材料细节" className="shared-work-material-grid" role="img">
            <img alt="青梅、盐晶与风轨" src="/details/qingmei-macro.webp" />
            <img alt="白桃、乌龙与桃雾" src="/details/peach-macro.webp" />
            <img alt="荔枝、薄荷与冰裂" src="/details/lychee-macro.webp" />
          </div>
          <article>
            <span>JOYCE</span><strong>研究、连接、把依据说清楚</strong>
            <ul><li>继续核对趋势、产品线与公开来源</li><li>维护飞书里的资料结构和共创入口</li><li>把真实测试结果接回产品判断</li></ul>
          </article>
          <article>
            <span>JERRY</span><strong>体验、实现、把产品做得好用</strong>
            <ul><li>收口三端视觉、交互、动效和声音</li><li>维护代码、测试与线上部署</li><li>把每轮反馈变成下一版的具体改动</li></ul>
          </article>
        </div>
      </section>

      <section aria-labelledby="delivery-map-title" className="delivery-map">
        <header><p className="eyebrow">交付里已经有的</p><h3 id="delivery-map-title">从一口天气，到一套能继续用的产品</h3></header>
        <ol>
          <li><span>01</span><strong>三款完整包装</strong><p>全瓶身气候纹样、准确品牌层、冰柜和组合装。</p></li>
          <li><span>02</span><strong>三条独立故事</strong><p>通勤清风、午后三点、雨夜火锅，各有自己的画面与声音。</p></li>
          <li><span>03</span><strong>真实反馈入口</strong><p>从零开始收表单，现场计算，随时导出 CSV。</p></li>
          <li><span>04</span><strong>公开来源可回看</strong><p>每个市场数字都能点回原始报告或官方页面。</p></li>
          <li><span>05</span><strong>三端线上体验</strong><p>手机、平板、电脑分别检查布局、触控和图片裁切。</p></li>
        </ol>
      </section>
    </div>
  )
}
