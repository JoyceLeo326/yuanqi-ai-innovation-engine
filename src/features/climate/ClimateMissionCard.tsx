import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react'

import { assetUrl } from '../../lib/assets'
import {
  buildClimateMissionMarkdown,
  climateMissionOptions,
  createClimateMission,
  normalizeClimateMissionProfile,
  type ClimateMissionFeedback,
  type ClimateMissionProfile,
} from './climate-mission'
import type { ClimateProfileId } from './climate-system'

const storageKey = 'light-climate:visitor-mission:v2'

type ClimateMissionJourney = {
  profile: ClimateMissionProfile
  selectedProfileId: ClimateProfileId | null
  confirmed: boolean
  feedback: ClimateMissionFeedback[]
  round: number
}

function loadJourney(): ClimateMissionJourney {
  try {
    const value = window.localStorage.getItem(storageKey)
    const saved = value ? JSON.parse(value) as Partial<ClimateMissionJourney> : undefined
    const selectedProfileId = ['sunlit-breeze', 'peach-haze', 'ice-shower'].includes(saved?.selectedProfileId ?? '')
      ? saved?.selectedProfileId as ClimateProfileId
      : null
    const feedback = Array.isArray(saved?.feedback)
      ? saved.feedback.filter((item): item is ClimateMissionFeedback =>
          ['too-salty', 'focus-too-soft', 'needs-sharing'].includes(item),
        )
      : []
    return {
      profile: normalizeClimateMissionProfile(saved?.profile),
      selectedProfileId,
      confirmed: Boolean(saved?.confirmed && selectedProfileId),
      feedback,
      round: Number.isSafeInteger(saved?.round) && Number(saved?.round) > 0 ? Number(saved?.round) : 1,
    }
  } catch {
    return {
      profile: normalizeClimateMissionProfile(),
      selectedProfileId: null,
      confirmed: false,
      feedback: [],
      round: 1,
    }
  }
}

function downloadMarkdown(journey: ClimateMissionJourney) {
  if (!journey.confirmed || !journey.selectedProfileId) return false
  const text = buildClimateMissionMarkdown(journey.profile, journey.selectedProfileId, journey.feedback)
  const blob = new Blob([`\ufeff${text}`], { type: 'text/markdown;charset=utf-8' })
  const isBlobUrl = typeof URL.createObjectURL === 'function'
  const url = isBlobUrl
    ? URL.createObjectURL(blob)
    : `data:text/markdown;charset=utf-8,${encodeURIComponent(`\ufeff${text}`)}`
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `轻气候-${journey.profile.name}-今日决策卡.md`
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  if (isBlobUrl) window.setTimeout(() => URL.revokeObjectURL(url), 0)
  return true
}

type ClimateMissionCardProps = {
  onChooseProfile: (profileId: ClimateProfileId) => void
  onOpenValidation: () => void
}

export function ClimateMissionCard({ onChooseProfile, onOpenValidation }: ClimateMissionCardProps) {
  const [journey, setJourney] = useState(loadJourney)
  const [feedbackChoice, setFeedbackChoice] = useState<ClimateMissionFeedback | ''>('')
  const [status, setStatus] = useState('改一个选择，三条路线的排序、理由与代价都会变化。')
  const mission = useMemo(
    () => createClimateMission(journey.profile, journey.feedback),
    [journey.feedback, journey.profile],
  )
  const selectedCandidate = mission.candidates.find((candidate) => candidate.profileId === journey.selectedProfileId)

  useEffect(() => {
    try {
      if (typeof window.localStorage?.setItem === 'function') {
        window.localStorage.setItem(storageKey, JSON.stringify(journey))
      }
    } catch {
      // The full journey remains usable when browser storage is unavailable.
    }
    if (journey.selectedProfileId) onChooseProfile(journey.selectedProfileId)
  }, [journey, mission.recommendedProfileId, onChooseProfile])

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const field = event.target.name as keyof ClimateMissionProfile
    setJourney((current) => ({
      profile: normalizeClimateMissionProfile({ ...current.profile, [field]: event.target.value }),
      selectedProfileId: null,
      confirmed: false,
      feedback: [],
      round: 1,
    }))
    setFeedbackChoice('')
    setStatus('输入已经改变，请重新比较并确认。')
  }

  const handleSelect = (profileId: ClimateProfileId) => {
    setJourney((current) => ({ ...current, selectedProfileId: profileId, confirmed: false }))
    setStatus('已选择一条路线；确认前仍可比较另外两条。')
  }

  const handleConfirm = () => {
    if (!journey.selectedProfileId) return
    setJourney((current) => ({ ...current, confirmed: true }))
    setStatus('路线已由你确认。现在可以下载交付卡，并在试饮后提交一项反馈。')
  }

  const handleDownload = () => {
    if (downloadMarkdown(journey)) {
      setStatus('决策卡已生成并开始下载，文件里保留了你的选择、取舍和下一步。')
    }
  }

  const handleFeedback = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!journey.confirmed || !feedbackChoice) return
    setJourney((current) => ({
      ...current,
      feedback: [...current.feedback, feedbackChoice],
      selectedProfileId: null,
      confirmed: false,
      round: current.round + 1,
    }))
    setFeedbackChoice('')
    setStatus('反馈已进入下一轮：推荐、匹配度、理由和第一步都已重排，请再次选择。')
  }

  const stateVisual = journey.feedback.length
    ? {
        src: '/chapters/mission-feedback-rerank.webp',
        alt: '四位年轻人围绕三杯饮料与反馈标记进行第二轮试饮',
        label: '反馈进入下一轮',
      }
    : journey.confirmed
      ? {
          src: '/chapters/mission-human-confirmation.webp',
          alt: '两位共创者把选中的绿色方案卡放入透明确认框',
          label: '人工确认后才交付',
        }
      : {
          src: '/chapters/mission-conflict-subway.webp',
          alt: '闷热早高峰中，林澈在地铁换乘图前停下判断下一步',
          label: '一项真实冲突',
        }

  return (
    <section aria-label="我的今日气候坐标" className="climate-mission-card" data-mission-card>
      <div className="climate-mission-intro">
        <p className="eyebrow">TODAY / CITY WEATHER / ROUND {String(journey.round).padStart(2, '0')}</p>
        <h2>先说说今天，<br />再确认一瓶。</h2>
        <p>你此刻的位置、真正需要和身边的人会改变三条候选路线。系统只负责把差异说清楚，最后一步由你确认。</p>
        <figure className="climate-mission-state-visual">
          <img alt={stateVisual.alt} height="800" loading="eager" src={assetUrl(stateVisual.src)} width="1280" />
          <figcaption>{stateVisual.label}</figcaption>
        </figure>
      </div>

      <div className="climate-mission-workbench">
        <form className="climate-mission-form" data-mission-form>
          <label>
            <span>今天怎么称呼你</span>
            <input maxLength={20} name="name" onChange={handleChange} value={journey.profile.name} />
          </label>
          <label>
            <span>今天卡在哪个时刻</span>
            <select name="scene" onChange={handleChange} value={journey.profile.scene}>
              {climateMissionOptions.scenes.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </label>
          <label>
            <span>此刻最需要</span>
            <select name="priority" onChange={handleChange} value={journey.profile.priority}>
              {climateMissionOptions.priorities.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </label>
          <label>
            <span>此刻和谁一起</span>
            <select name="company" onChange={handleChange} value={journey.profile.company}>
              {climateMissionOptions.companies.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </label>
        </form>

        <article className="climate-mission-result" aria-live="polite">
          <div className="climate-mission-ticket">
            <span>{mission.moment}</span>
            <small>第 {journey.round} 轮 · 三条路线</small>
          </div>
          <p className="climate-mission-story">{mission.story}</p>
          <dl>
            <div><dt>卡住的地方</dt><dd>{mission.conflict}</dd></div>
            <div><dt>希望发生</dt><dd>{mission.outcome}</dd></div>
          </dl>

          <figure className="climate-mission-comparison-visual">
            <img alt="林澈与宁在工作室同尺比较三杯无品牌饮料样品" height="800" loading="lazy" src={assetUrl('/chapters/mission-candidate-comparison.webp')} width="1280" />
            <figcaption>三条候选放在同一张桌上，价值与代价一起看。</figcaption>
          </figure>

          <fieldset className="climate-candidate-list">
            <legend>选择一条路线</legend>
            {mission.candidates.map((candidate) => (
              <label className={journey.selectedProfileId === candidate.profileId ? 'is-selected' : ''} data-mission-candidate={candidate.profileId} key={candidate.profileId}>
                <input
                  aria-label={`选择${candidate.name}`}
                  checked={journey.selectedProfileId === candidate.profileId}
                  name="climateCandidate"
                  onChange={() => handleSelect(candidate.profileId)}
                  type="radio"
                  value={candidate.profileId}
                />
                <span className="climate-candidate-copy">
                  <b>{candidate.rank}. {candidate.name}</b>
                  <small>{candidate.reason}</small>
                  <p>{candidate.promise}</p>
                  <em>代价：{candidate.tradeoff}</em>
                </span>
                <span className="climate-candidate-score">{candidate.fit}<small>匹配</small></span>
                {candidate.recommended ? <strong>当前推荐</strong> : null}
              </label>
            ))}
          </fieldset>

          <div className="climate-mission-selection">
            <p>{selectedCandidate
              ? journey.confirmed
                ? `已确认“${selectedCandidate.name}”：${selectedCandidate.firstMove}`
                : `已选择“${selectedCandidate.name}”，请确认后再生成交付。`
              : `当前推荐“${mission.candidates[0].name}”，仍需由你选择。`}</p>
            <div className="climate-mission-actions">
              <button data-mission-confirm disabled={!selectedCandidate || journey.confirmed} onClick={handleConfirm} type="button">确认这条路线</button>
              <button data-mission-download disabled={!journey.confirmed} onClick={handleDownload} type="button">下载今日决策卡</button>
              <button className="primary" data-mission-validation disabled={!journey.confirmed} onClick={onOpenValidation} type="button">带着确认路线去试喝</button>
            </div>
          </div>

          <form className="climate-mission-feedback" data-mission-feedback onSubmit={handleFeedback}>
            <fieldset disabled={!journey.confirmed}>
              <legend>试饮后，哪项具体反馈要进入下一轮？</legend>
              {climateMissionOptions.feedback.map((option) => (
                <label key={option.value}>
                  <input
                    checked={feedbackChoice === option.value}
                    name="climateFeedback"
                    onChange={() => setFeedbackChoice(option.value)}
                    type="radio"
                    value={option.value}
                  />
                  {option.label}
                </label>
              ))}
              <button disabled={!feedbackChoice} type="submit">让反馈重排下一轮</button>
            </fieldset>
          </form>
          <small aria-live="polite" className="climate-mission-status" role="status">{status}</small>
        </article>
      </div>
    </section>
  )
}
