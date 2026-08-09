import { useAppState } from '../../state/AppStateContext'
import { GenkiForestOfficialMark, LightClimateMark } from '../../components/BrandMarks'
import { assetUrl } from '../../lib/assets'
import { getCandidateById } from '../concepts/demo-candidates'
import { ProductVisual } from '../concepts/ProductVisual'
import { VisualChapterStrip } from '../gallery/VisualChapterGallery'

const deliveryLinks = [
  {
    label: '飞书共创文档',
    note: '需求、参考、每轮改动和最终截图都在这里接着长',
    href: 'https://my.feishu.cn/wiki/Dtq4wRQfViMRFGkbwlFc1lfEnEc?from=from_copylink',
    action: '打开共创文档',
  },
  {
    label: 'GitHub 工程',
    note: '前端、测试和图片都能打开看，也能继续改',
    href: 'https://github.com/JoyceLeo326/yuanqi-ai-innovation-engine',
    action: '查看代码',
  },
  {
    label: '线上体验',
    note: '手机、平板、电脑，点开就能亲自体验',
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
        <img alt="轻气候共创工作室" src={assetUrl('/scenes/co-creation-studio.webp')} />
        <div className="delivery-hub-copy">
          <div className="delivery-brand-lockup">
            <GenkiForestOfficialMark inverted />
            <LightClimateMark compact inverted />
          </div>
          <p className="eyebrow">Joyce × 轻气候</p>
          <h2>让好想法，在同一份文档里继续长</h2>
          <p>故事、包装、参考和每轮反馈都在这里接着长。Joyce 打开飞书，看到的始终是同一版。</p>
          <a href={deliveryLinks[0].href} rel="noreferrer" target="_blank">回到飞书共创</a>
        </div>
        <div className="delivery-hub-product"><ProductVisual candidate={candidate} compact /></div>
      </section>

      <section aria-labelledby="delivery-links-title" className="delivery-link-section">
        <header><p className="eyebrow">从想法，走到能打开的产品</p><h3 id="delivery-links-title">从文档、代码到线上体验</h3></header>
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
          <img alt="轻气候三款包装材料板" src={assetUrl('/scenes/package-material-board.webp')} />
          <div aria-label="同步展示三款最新瓶身" className="shared-work-products">
            {candidates.map((item) => <ProductVisual candidate={item} compact key={item.id} />)}
          </div>
          <span>一眼像一家人，各自又有自己的天气</span>
        </div>
        <div className="shared-work-copy">
          <p className="eyebrow">从证据到体验，把每一步接起来</p>
          <h3 id="shared-work-title">Joyce，接下来怎么把它继续做下去</h3>
          <div aria-label="轻气候三款风味材料细节" className="shared-work-material-grid" role="img">
            <img alt="青梅、盐晶与风轨" src={assetUrl('/details/qingmei-macro.webp')} />
            <img alt="白桃、乌龙与桃雾" src={assetUrl('/details/peach-macro.webp')} />
            <img alt="荔枝、薄荷与冰裂" src={assetUrl('/details/lychee-macro.webp')} />
          </div>
          <article>
            <span>JOYCE / RESEARCH</span><strong>研究、连接、把依据说清楚</strong>
            <ul><li>继续核对趋势、产品线和公开来源</li><li>把飞书里的资料整理得随时找得到</li><li>让每一次真人试喝都回到产品判断里</li></ul>
          </article>
          <article>
            <span>JOYCE / PRODUCT</span><strong>体验、实现、把产品做得好用</strong>
            <ul><li>把手机、平板和电脑上的体验都磨顺</li><li>照看代码、测试和线上版本</li><li>把每轮反馈变成看得见的下一版</li></ul>
          </article>
        </div>
      </section>

      <VisualChapterStrip placement="collaboration" />

      <section aria-labelledby="delivery-map-title" className="delivery-map">
        <header><p className="eyebrow">一路点开，都能看到真的内容</p><h3 id="delivery-map-title">从一口天气，到一套能继续用的产品</h3></header>
        <ol>
          <li><span>01</span><strong>三款完整包装</strong><p>从全瓶身气候纹样，到冰柜陈列和带回家的组合装。</p></li>
          <li><span>02</span><strong>三条独立故事</strong><p>通勤清风、午后三点、雨夜火锅，每瓶都有自己的画面和声音。</p></li>
          <li><span>03</span><strong>真实反馈入口</strong><p>每一份真人反馈都会现场汇总，也能随时带走继续分析。</p></li>
          <li><span>04</span><strong>公开来源可回看</strong><p>好奇数字从哪里来，点一下就能回到原始报告或官方页面。</p></li>
          <li><span>05</span><strong>三端线上体验</strong><p>手机、平板、电脑都逐一看过布局、触控和图片裁切。</p></li>
        </ol>
      </section>
    </div>
  )
}
