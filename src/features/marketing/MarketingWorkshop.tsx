import { useState } from 'react'

import { ClimateGlyph } from '../../components/ClimateGlyph'
import { assetUrl } from '../../lib/assets'
import { useAppState } from '../../state/AppStateContext'
import { getClimateProfileByCandidateIdOrDefault } from '../climate/climate-system'
import { playClimateTransition } from '../climate/climate-audio'
import { getCandidateById } from '../concepts/demo-candidates'
import { ProductVisual } from '../concepts/ProductVisual'
import { VisualChapterStrip } from '../gallery/VisualChapterGallery'

const storyKitByCandidateId = {
  'candidate-plum-salt': {
    shortName: '晴风青梅',
    scenes: [
      { label: '通勤清风', title: '风从地铁口追上来', src: '/campaign/qingmei-transit-gate.webp', alt: '晴风青梅盛夏通勤故事', line: '鞋底还留着路面的热，树荫已经替你留了一阵风。' },
      { label: '运动回气', title: '汗停下，清醒慢慢回来', src: '/campaign/qingmei-post-workout.webp', alt: '晴风青梅运动后回气故事', line: '最后一组结束，青梅的酸和细气泡把呼吸一寸寸放松。' },
      { label: '分享一阵风', title: '把这口风发给朋友', src: '/social/qingmei-share.webp', alt: '晴风青梅朋友分享故事', line: '刚出地铁，这口风来得正好。' },
    ],
  },
  'candidate-peach-oolong': {
    shortName: '桃雾微晴',
    scenes: [
      { label: '午后三点', title: '低气压停在第三封邮件', src: '/campaign/peach-office-afternoon.webp', alt: '桃雾微晴午后工作故事', line: '光标停了一会儿，窗边的桃色光先慢慢亮起来。' },
      { label: '露台微晴', title: '风把桃雾吹散了一点', src: '/campaign/peach-city-terrace.webp', alt: '桃雾微晴城市露台故事', line: '桃香很轻，乌龙的焙火把思绪一页页翻回来。' },
      { label: '递一口晴天', title: '下午没那么难熬了', src: '/social/peach-share.webp', alt: '桃雾微晴朋友分享故事', line: '分你一口晴天，剩下的工作慢慢来。' },
    ],
  },
  'candidate-lychee-mint': {
    shortName: '冰雨荔枝',
    scenes: [
      { label: '火锅正沸', title: '冰雨刚好落下来', src: '/campaign/lychee-hotpot-gathering.webp', alt: '冰雨荔枝火锅聚餐故事', line: '热气和笑声一起冲高，窗外的雨把夜色洗亮。' },
      { label: '雨夜补给', title: '便利店的蓝光像一场雨', src: '/campaign/lychee-rainy-convenience.webp', alt: '冰雨荔枝雨夜便利店故事', line: '推开门，荔枝甜香先到，薄荷和冰感紧跟着落下。' },
      { label: '笑声降温', title: '锅还在沸，下一口已经凉快了', src: '/social/lychee-share.webp', alt: '冰雨荔枝朋友分享故事', line: '雨落在肩上，笑声和气泡一起变得更清亮。' },
    ],
  },
} as const

export function MarketingWorkshop() {
  const {
    candidates,
    confirmLightMarketingPrototype,
    generateLightMarketingPrototype,
    lightMarketingPrototype,
    selectedCandidateId,
    selectCandidate,
  } = useAppState()
  const [activeScene, setActiveScene] = useState(0)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const candidate = getCandidateById(candidates, selectedCandidateId)
  const profile = getClimateProfileByCandidateIdOrDefault(candidate.id)
  const storyKit = storyKitByCandidateId[candidate.id as keyof typeof storyKitByCandidateId]
    ?? storyKitByCandidateId['candidate-plum-salt']
  const scene = storyKit.scenes[activeScene]
  const status = lightMarketingPrototype.candidateId === candidate.id ? lightMarketingPrototype.status : 'draft'

  const chooseCandidate = (candidateId: string) => {
    setActiveScene(0)
    setSoundEnabled(false)
    selectCandidate(candidateId)
  }

  const toggleSound = () => {
    const next = !soundEnabled
    setSoundEnabled(next)
    if (next) void playClimateTransition(profile.id)
  }

  return (
    <div className="story-studio">
      <header className="story-studio-heading">
        <p className="eyebrow">三瓶饮料 · 三种生活里的天气</p>
        <h2>这瓶，会在哪个时刻被记住？</h2>
        <p>地铁口有风，午后有雾，火锅店外正下雨。先走进一个时刻，味道会在故事里慢慢出现。</p>
      </header>

      <div aria-label="选择要讲故事的口味" className="story-flavour-switch" role="group">
        {candidates.map((item) => {
          const kit = storyKitByCandidateId[item.id as keyof typeof storyKitByCandidateId]
          return (
            <button
              aria-label={`换成${kit?.shortName ?? item.name}`}
              aria-pressed={item.id === candidate.id}
              key={item.id}
              onClick={() => chooseCandidate(item.id)}
              type="button"
            >
              <span aria-hidden="true" style={{ background: item.visual.primary }} />
              {kit?.shortName ?? item.name}
            </button>
          )
        })}
      </div>

      <section aria-label={`${storyKit.shortName}完整故事`} className="story-canvas" data-scene={activeScene + 1}>
        <img alt={scene.alt} src={assetUrl(scene.src)} />
        <div aria-hidden="true" className="story-canvas-weather" />
        <div className="story-canvas-product"><ProductVisual candidate={candidate} compact /></div>
        <div className="story-canvas-copy">
          <span>{storyKit.shortName}</span>
          <h3>{scene.title}</h3>
          <p>{scene.line}</p>
          <button aria-label="听听这一幕" aria-pressed={soundEnabled} onClick={toggleSound} type="button">
            <ClimateGlyph name={soundEnabled ? 'sound' : 'quiet'} />
            {soundEnabled ? '现场声正在播放' : '听听这一幕'}
          </button>
        </div>
      </section>

      <section className="story-chapter-heading">
        <p className="eyebrow">同一瓶，走进三段生活</p>
        <h3>风、雾和雨，各有一个被记住的时刻</h3>
        <p>点开一张，那一刻的天气和味道就会回到上面的画面。</p>
      </section>

      <div aria-label="三段完整饮料故事" className="story-stage-picker" role="group">
        {storyKit.scenes.map((item, index) => (
          <button
            aria-label={item.label}
            aria-pressed={activeScene === index}
            key={item.src}
            onClick={() => setActiveScene(index)}
            type="button"
          >
            <img alt="" src={assetUrl(item.src)} />
            <span>STORY 0{index + 1}</span>
            <div aria-hidden="true" className="story-card-product"><ProductVisual candidate={candidate} compact /></div>
            <div className="story-card-copy">
              <small>{item.label}</small>
              <strong>{item.title}</strong>
              <p>{item.line}</p>
            </div>
          </button>
        ))}
      </div>

      <VisualChapterStrip placement="story" />

      <section className="story-copy-shelf">
        <header><p className="eyebrow">发给朋友，像平时说话</p><h3>挑一句自然的开场</h3></header>
        <ol>{candidate.marketingPrototype.xiaohongshuTitles.map((title) => <li key={title}>{title}</li>)}</ol>
      </section>

      <details className="story-film-details">
        <summary>看看 15 秒里会发生什么</summary>
        <ol>
          {candidate.marketingPrototype.script15Seconds.map((beat) => (
            <li key={beat.time}><time>{beat.time}</time><span>{beat.line}</span></li>
          ))}
        </ol>
      </details>

      <section className="story-action-bar">
        <div><span>{status === 'draft' ? '故事还在你手里' : status === 'generated' ? '第一版已经收好' : '它会带着这一刻继续往前走'}</span><strong>{candidate.marketingPrototype.slogan}</strong></div>
        {status === 'draft' ? (
          <button onClick={generateLightMarketingPrototype} type="button">把这段故事收好</button>
        ) : status === 'generated' ? (
          <button onClick={confirmLightMarketingPrototype} type="button">就用这版</button>
        ) : <button disabled type="button">这版已经选好</button>}
      </section>
    </div>
  )
}
