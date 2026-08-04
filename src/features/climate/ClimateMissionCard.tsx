import { useEffect, useMemo, useState, type ChangeEvent } from 'react'

import {
  buildClimateMissionMarkdown,
  climateMissionOptions,
  createClimateMission,
  normalizeClimateMissionProfile,
  type ClimateMissionProfile,
} from './climate-mission'
import type { ClimateProfileId } from './climate-system'

const storageKey = 'light-climate:visitor-mission:v1'

function loadProfile(): ClimateMissionProfile {
  try {
    const value = window.localStorage.getItem(storageKey)
    return normalizeClimateMissionProfile(value ? JSON.parse(value) : undefined)
  } catch {
    return normalizeClimateMissionProfile()
  }
}

function downloadMarkdown(profile: ClimateMissionProfile) {
  const text = buildClimateMissionMarkdown(profile)
  const url = URL.createObjectURL(new Blob([text], { type: 'text/markdown;charset=utf-8' }))
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `轻气候-${profile.name}-今日决策卡.md`
  anchor.click()
  URL.revokeObjectURL(url)
}

type ClimateMissionCardProps = {
  onChooseProfile: (profileId: ClimateProfileId) => void
  onOpenValidation: () => void
}

export function ClimateMissionCard({ onChooseProfile, onOpenValidation }: ClimateMissionCardProps) {
  const [profile, setProfile] = useState(loadProfile)
  const [status, setStatus] = useState('改一个选择，推荐与故事会一起变化。')
  const mission = useMemo(() => createClimateMission(profile), [profile])

  useEffect(() => {
    try {
      if (typeof window.localStorage?.setItem === 'function') {
        window.localStorage.setItem(storageKey, JSON.stringify(mission.profile))
      }
    } catch {
      // The decision card stays fully usable when browser storage is unavailable.
    }
    onChooseProfile(mission.recommendedProfileId)
  }, [mission, onChooseProfile])

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const field = event.target.name as keyof ClimateMissionProfile
    setProfile((current) => normalizeClimateMissionProfile({ ...current, [field]: event.target.value }))
    setStatus('已经按新的时刻、需要和同行关系重选一瓶。')
  }

  return (
    <section aria-label="我的今日气候坐标" className="climate-mission-card">
      <div className="climate-mission-intro">
        <p className="eyebrow">TODAY / 07:48 / CITY WEATHER</p>
        <h2>先说说今天，<br />再选一瓶。</h2>
        <p>不是做性格测试。你此刻的位置、真正需要和身边的人，会一起改变推荐产品与喝后要验证的问题。</p>
      </div>

      <div className="climate-mission-workbench">
        <form className="climate-mission-form">
          <label>
            <span>今天怎么称呼你</span>
            <input maxLength={20} name="name" onChange={handleChange} value={profile.name} />
          </label>
          <label>
            <span>今天卡在哪个时刻</span>
            <select name="scene" onChange={handleChange} value={profile.scene}>
              {climateMissionOptions.scenes.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </label>
          <label>
            <span>此刻最需要</span>
            <select name="priority" onChange={handleChange} value={profile.priority}>
              {climateMissionOptions.priorities.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </label>
          <label>
            <span>此刻和谁一起</span>
            <select name="company" onChange={handleChange} value={profile.company}>
              {climateMissionOptions.companies.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </label>
        </form>

        <article className="climate-mission-result" aria-live="polite">
          <div className="climate-mission-ticket">
            <span>{mission.moment}</span>
            <small>{mission.recommendedClimateName}</small>
          </div>
          <p className="climate-mission-story">{mission.story}</p>
          <div className="climate-mission-choice">
            <span>今天先选</span>
            <strong>{mission.recommendedProductName}</strong>
            <p>{mission.choice}</p>
          </div>
          <dl>
            <div><dt>卡住的地方</dt><dd>{mission.conflict}</dd></div>
            <div><dt>这次的取舍</dt><dd>{mission.tradeoff}</dd></div>
            <div><dt>希望发生</dt><dd>{mission.outcome}</dd></div>
            <div><dt>喝后回来</dt><dd>{mission.reviewPrompt}</dd></div>
          </dl>
          <div className="climate-mission-actions">
            <button onClick={() => downloadMarkdown(profile)} type="button">下载今日决策卡</button>
            <button className="primary" onClick={onOpenValidation} type="button">带着这张卡去试喝</button>
          </div>
          <small aria-live="polite" className="climate-mission-status" role="status">{status}</small>
        </article>
      </div>
    </section>
  )
}
