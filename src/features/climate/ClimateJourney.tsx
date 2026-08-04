import { useCallback, useState, type CSSProperties } from 'react'

import { GenkiForestOfficialMark, LightClimateMark } from '../../components/BrandMarks'
import { ClimateGlyph } from '../../components/ClimateGlyph'
import { assetUrl } from '../../lib/assets'
import { useAppState } from '../../state/AppStateContext'
import { getCandidateById } from '../concepts/demo-candidates'
import { VisualChapterStrip } from '../gallery/VisualChapterGallery'
import { playClimateTransition } from './climate-audio'
import { ClimateMissionCard } from './ClimateMissionCard'
import {
  climateProfiles,
  getClimateProfileByCandidateIdOrDefault,
  getClimateProfileByIdOrDefault,
  type ClimateProfile,
  type ClimateProfileId,
} from './climate-system'

type ClimateJourneyProps = {
  onOpenJury: () => void
  onOpenTrends: () => void
  onOpenValidation?: () => void
}

function ClimateIcon({ icon }: { icon: ClimateProfile['icon'] }) {
  return <ClimateGlyph className="climate-glyph" name={icon} />
}

export function ClimateJourney({ onOpenJury, onOpenTrends, onOpenValidation = () => undefined }: ClimateJourneyProps) {
  const {
    candidates,
    confirmLightMarketingPrototype,
    generateLightMarketingPrototype,
    lightMarketingPrototype,
    selectedCandidateId,
    selectTrend,
  } = useAppState()
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [activeStoryFrame, setActiveStoryFrame] = useState(0)
  const profile = getClimateProfileByCandidateIdOrDefault(selectedCandidateId)
  const [activeStoryProfileId, setActiveStoryProfileId] = useState<ClimateProfileId>(profile.id)
  const storyProfile = getClimateProfileByIdOrDefault(activeStoryProfileId)
  const candidate = getCandidateById(candidates, selectedCandidateId)
  const storyIsVisible =
    lightMarketingPrototype.candidateId === selectedCandidateId &&
    (lightMarketingPrototype.status === 'generated' || lightMarketingPrototype.status === 'confirmed')

  const chooseClimateProfile = useCallback((profileId: ClimateProfileId) => {
    const nextProfile = getClimateProfileByIdOrDefault(profileId)
    setActiveStoryFrame(0)
    setActiveStoryProfileId(nextProfile.id)
    selectTrend(nextProfile.trendId)
    if (soundEnabled) void playClimateTransition(nextProfile.id)
  }, [selectTrend, soundEnabled])

  const handleClimateChoice = (nextProfile: ClimateProfile) => chooseClimateProfile(nextProfile.id)

  const handleSoundToggle = () => {
    const nextEnabled = !soundEnabled
    setSoundEnabled(nextEnabled)
    if (nextEnabled) void playClimateTransition(profile.id)
  }

  const handleConfirm = () => {
    confirmLightMarketingPrototype()
    onOpenJury()
  }

  const handleGenerateStory = () => {
    setActiveStoryFrame(0)
    setActiveStoryProfileId(profile.id)
    generateLightMarketingPrototype()
  }

  return (
    <section
      className="climate-journey"
      data-climate={profile.id}
      data-testid="climate-journey"
      style={
        {
          '--climate-primary': profile.palette.primary,
          '--climate-secondary': profile.palette.secondary,
          '--climate-glow': profile.palette.glow,
        } as CSSProperties
      }
    >
      <div aria-hidden="true" className="climate-ambient climate-ambient-one" />
      <div aria-hidden="true" className="climate-ambient climate-ambient-two" />

      <div className="climate-brandline">
        <div className="climate-brand-lockup">
          <GenkiForestOfficialMark inverted />
          <i aria-hidden="true" />
          <LightClimateMark inverted />
        </div>
      </div>

      <ClimateMissionCard onChooseProfile={chooseClimateProfile} onOpenValidation={onOpenValidation} />

      <div className="climate-hero-grid">
        <div className="climate-story-lead">
          <p className="climate-kicker">今天，想喝进哪一种天气？</p>
          <h2>把今天的状态，调成一瓶饮料</h2>
          <p className="climate-lede">七月的城市晒得发亮。地铁口的热风、窗边的桃色雾气、火锅店外将落的雨，都在等一口转场。今天，你想走进哪一种天气？</p>

          <div aria-label="选择今天的气候" className="climate-chooser" role="group">
            {climateProfiles.map((item) => (
              <button
                aria-label={item.name}
                aria-pressed={profile.id === item.id}
                key={item.id}
                onClick={() => handleClimateChoice(item)}
                style={{ '--choice-color': item.palette.primary } as CSSProperties}
                type="button"
              >
                <ClimateIcon icon={item.icon} />
                <span><strong>{item.name}</strong><small>{item.moodPrompt}</small></span>
              </button>
            ))}
          </div>

          <div className="climate-quiet-actions">
            <button
              aria-label={soundEnabled ? '先安静一下' : '打开气候声景'}
              aria-pressed={soundEnabled}
              className="climate-sound-toggle"
              onClick={handleSoundToggle}
              type="button"
            >
              <ClimateGlyph name={soundEnabled ? 'sound' : 'quiet'} />
              {soundEnabled ? '声音陪着你' : '听听气候'}
            </button>
          </div>
        </div>

        <div className="climate-art-stage">
          <img
            alt="轻气候三种感官气候原创艺术图"
            height="960"
            loading="eager"
            src={assetUrl('/light-climate-atlas-v2.webp')}
            width="1440"
          />
          <div aria-hidden="true" className="climate-contours" />
          <div aria-hidden="true" className="climate-particles">
            {Array.from({ length: 12 }, (_, index) => <i key={index} />)}
          </div>
          <div className="climate-reading">
            <span>{profile.englishName}</span>
            <strong>{profile.sensoryTemperature.value}°</strong>
            <small>{profile.sensoryTemperature.qualifier}</small>
          </div>
        </div>
      </div>

      <div className="climate-reveal-card">
        <div className="climate-product-copy">
          <p><span>01</span> 先尝一口天气</p>
          <h3>{candidate.name}</h3>
          <strong>{profile.tasteFormula}</strong>
          <p>{profile.response}</p>
        </div>
        <div aria-label="感官雷达" className="climate-sensory-bars">
          <small>AI 感官预判 · 等真人试喝</small>
          {Object.entries(profile.metrics).map(([label, value]) => (
            <div key={label}>
              <span>{label}</span>
              <i><b style={{ width: `${value}%` }} /></i>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
        <button
          aria-label="让这瓶饮料讲个故事"
          className="climate-story-cta"
          onClick={handleGenerateStory}
          type="button"
        >
          <span>02</span>
          让这瓶饮料讲个故事
        </button>
      </div>

      {storyIsVisible ? (
        <section
          aria-label="三帧气候故事"
          className="climate-story-frames"
          data-active-stage={activeStoryFrame + 1}
        >
          <div className="climate-story-heading">
            <div><span>三瓶 · 三场天气 · 三个真的会发生的时刻</span><h3>先走进哪一个故事？</h3></div>
            <p>{storyProfile.storyVisual.synopsis}</p>
          </div>
          <div aria-label="选择饮料故事" className="climate-story-library" role="group">
            {climateProfiles.map((story) => (
              <button
                aria-label={`${story.name}：${story.storyVisual.title}`}
                aria-pressed={storyProfile.id === story.id}
                key={story.id}
                onClick={() => {
                  setActiveStoryProfileId(story.id)
                  setActiveStoryFrame(0)
                  if (soundEnabled) void playClimateTransition(story.id)
                }}
                type="button"
              >
                <img alt={`${story.storyVisual.alt}缩略图`} height="480" loading="lazy" src={assetUrl(story.storyVisual.src)} width="720" />
                <span><small>{story.moment}</small><strong>{story.storyVisual.title}</strong></span>
              </button>
            ))}
          </div>
          <div className="climate-story-cinema">
            <img
              alt={storyProfile.storyVisual.alt}
              height="900"
              loading="lazy"
              src={assetUrl(storyProfile.storyVisual.src)}
              width="1440"
            />
            <div aria-hidden="true" className="climate-story-weather" />
            <div aria-live="polite" className="climate-story-caption">
              <span>{storyProfile.storyFrames[activeStoryFrame].stage}</span>
              <h4>{storyProfile.storyFrames[activeStoryFrame].title}</h4>
              <p>{storyProfile.storyFrames[activeStoryFrame].line}</p>
            </div>
          </div>
          <div aria-label="故事的三个时刻" className="climate-story-rail" role="group">
            {storyProfile.storyFrames.map((frame, index) => (
              <button
                aria-label={`${frame.stage}：${frame.title}`}
                aria-pressed={activeStoryFrame === index}
                key={frame.stage}
                onClick={() => setActiveStoryFrame(index)}
                type="button"
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                <i aria-hidden="true" />
                <strong>{frame.title}</strong>
              </button>
            ))}
          </div>
          <div className="climate-story-finale">
            <details>
              <summary>好奇为什么是它？</summary>
              <p>我们从「{candidate.trendEvidence[0]?.label}」里看见这份小情绪，才让 {candidate.flavor} 出现在「{candidate.scenario}」的那一刻。</p>
              <button onClick={onOpenTrends} type="button">回看我们找到的趋势</button>
            </details>
            <button
              aria-label="就这个故事，听听 AI 怎么说"
              className="climate-jury-cta"
              onClick={handleConfirm}
              type="button"
            >
              <span>03</span>
              就这个故事，听听 AI 怎么说
            </button>
          </div>
        </section>
      ) : null}

      <VisualChapterStrip placement="climate" />

    </section>
  )
}
