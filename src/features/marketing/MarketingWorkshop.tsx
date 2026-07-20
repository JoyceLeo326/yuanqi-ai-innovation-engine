import { useState } from 'react'

import { ClimateGlyph } from '../../components/ClimateGlyph'
import { useAppState } from '../../state/AppStateContext'
import { getClimateProfileByCandidateIdOrDefault } from '../climate/climate-system'
import { playClimateTransition } from '../climate/climate-audio'
import { getCandidateById } from '../concepts/demo-candidates'
import { ProductVisual } from '../concepts/ProductVisual'

const storyKitByCandidateId = {
  'candidate-plum-salt': {
    shortName: '晴风青梅',
    title: '风从地铁口追上来',
    scenes: [
      { label: '热浪里的第一眼', src: '/stories/qingmei-commute.webp', alt: '晴风青梅故事主画面', line: '鞋底还留着路面的热，树荫已经替你留了一阵风。' },
      { label: '打开以后的一口', src: '/details/qingmei-macro.webp', alt: '青梅盐气的原料气泡微距', line: '盐晶闪一下，细气泡把酸香推近。' },
      { label: '想发给朋友的瞬间', src: '/social/qingmei-share.webp', alt: '晴风青梅的朋友分享画面', line: '“刚出地铁，这口风来得正好。”' },
    ],
  },
  'candidate-peach-oolong': {
    shortName: '桃雾微晴',
    title: '下午三点，雾散了一点',
    scenes: [
      { label: '低气压里的第一眼', src: '/stories/peach-afternoon.webp', alt: '桃雾微晴故事主画面', line: '光标停了一会儿，窗边的桃色光先慢慢亮起来。' },
      { label: '打开以后的一口', src: '/details/peach-macro.webp', alt: '白桃乌龙的原料气泡微距', line: '桃香很轻，乌龙的焙火把思绪一页页翻回来。' },
      { label: '想发给朋友的瞬间', src: '/social/peach-share.webp', alt: '桃雾微晴的朋友分享画面', line: '“下午没那么难熬了，分你一口晴天。”' },
    ],
  },
  'candidate-lychee-mint': {
    shortName: '冰雨荔枝',
    title: '火锅正沸，冰雨刚好落下',
    scenes: [
      { label: '热闹里的第一眼', src: '/stories/lychee-hotpot.webp', alt: '冰雨荔枝故事主画面', line: '热气和笑声一起冲高，窗外的雨把夜色洗亮。' },
      { label: '打开以后的一口', src: '/details/lychee-macro.webp', alt: '荔枝薄荷的原料气泡微距', line: '荔枝甜香先到，薄荷和冰裂紧跟着落下。' },
      { label: '想发给朋友的瞬间', src: '/social/lychee-share.webp', alt: '冰雨荔枝的朋友分享画面', line: '“锅还在沸，下一口已经凉快了。”' },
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
        <p>先看见那个时刻，再靠近它的味道，最后留下一张想发给朋友的画面。</p>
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
        <img alt={scene.alt} src={scene.src} />
        <div aria-hidden="true" className="story-canvas-weather" />
        <div className="story-canvas-product"><ProductVisual candidate={candidate} compact /></div>
        <div className="story-canvas-copy">
          <span>{storyKit.shortName}</span>
          <h3>{storyKit.title}</h3>
          <p>{scene.line}</p>
          <button aria-label="听听这一幕" aria-pressed={soundEnabled} onClick={toggleSound} type="button">
            <ClimateGlyph name={soundEnabled ? 'sound' : 'quiet'} />
            {soundEnabled ? '声音正陪着这一幕' : '听听这一幕'}
          </button>
        </div>
      </section>

      <div aria-label="故事的三个画面" className="story-stage-picker" role="group">
        {storyKit.scenes.map((item, index) => (
          <button
            aria-label={item.label}
            aria-pressed={activeScene === index}
            key={item.src}
            onClick={() => setActiveScene(index)}
            type="button"
          >
            <img alt="" src={item.src} />
            <span>0{index + 1}</span>
            <strong>{item.label}</strong>
          </button>
        ))}
      </div>

      <section className="story-copy-shelf">
        <header><p className="eyebrow">发出去时，像朋友说话</p><h3>给这段故事的三句开场</h3></header>
        <ol>{candidate.marketingPrototype.xiaohongshuTitles.map((title) => <li key={title}>{title}</li>)}</ol>
      </section>

      <details className="story-film-details">
        <summary>把 15 秒慢慢展开</summary>
        <ol>
          {candidate.marketingPrototype.script15Seconds.map((beat) => (
            <li key={beat.time}><time>{beat.time}</time><span>{beat.line}</span></li>
          ))}
        </ol>
      </details>

      <section className="story-action-bar">
        <div><span>{status === 'draft' ? '还在你手里' : status === 'generated' ? '已经收好第一版' : '这版故事会继续往前走'}</span><strong>{candidate.marketingPrototype.slogan}</strong></div>
        {status === 'draft' ? (
          <button onClick={generateLightMarketingPrototype} type="button">把这段故事收好</button>
        ) : status === 'generated' ? (
          <button onClick={confirmLightMarketingPrototype} type="button">就用这版</button>
        ) : <button disabled type="button">这版已经选好</button>}
      </section>
    </div>
  )
}
