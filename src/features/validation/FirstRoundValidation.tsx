import { useMemo, useState, type FormEvent } from 'react'

import { useAppState } from '../../state/AppStateContext'
import { assetUrl } from '../../lib/assets'
import { getCandidateById } from '../concepts/demo-candidates'
import { getJuryReview } from '../jury/demo-jury'

type HumanFeedback = {
  id: string
  candidateId: string
  createdAt: string
  ageGroup: string
  moment: string
  taste: number
  packageAppeal: number
  purchaseIntent: number
  note: string
}

const detailImages = [
  { alt: '青梅盐气的原料细节', src: '/details/qingmei-macro.webp' },
  { alt: '白桃乌龙的原料细节', src: '/details/peach-macro.webp' },
  { alt: '荔枝薄荷的原料细节', src: '/details/lychee-macro.webp' },
] as const

function storageKey(candidateId: string) {
  return `light-climate-feedback:${candidateId}`
}

function loadFeedback(candidateId: string): HumanFeedback[] {
  try {
    const value = window.localStorage.getItem(storageKey(candidateId))
    const parsed = value ? JSON.parse(value) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function average(entries: HumanFeedback[], field: 'taste' | 'packageAppeal' | 'purchaseIntent') {
  if (!entries.length) return 0
  return entries.reduce((sum, entry) => sum + entry[field], 0) / entries.length
}

function RatingField({ label, name, value, onChange }: {
  label: string
  name: string
  value: number
  onChange: (value: number) => void
}) {
  return (
    <fieldset className="real-rating-field">
      <legend>{label}</legend>
      <div>
        {[1, 2, 3, 4, 5].map((score) => (
          <label key={score}>
            <input
              checked={value === score}
              name={name}
              onChange={() => onChange(score)}
              required
              type="radio"
              value={score}
            />
            <span>{score}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function FirstRoundValidation() {
  const {
    candidates,
    confirmProjectApproval,
    firstRoundQuickTest,
    juryReview,
    launchFirstRoundQuickTest,
    projectApproval,
    selectedCandidateId,
  } = useAppState()
  const candidate = getCandidateById(candidates, selectedCandidateId)
  const review = getJuryReview(candidate)
  const [entriesByCandidate, setEntriesByCandidate] = useState<Record<string, HumanFeedback[]>>(
    () => ({ [candidate.id]: loadFeedback(candidate.id) }),
  )
  const [ageGroup, setAgeGroup] = useState('18–24 岁')
  const [moment, setMoment] = useState('通勤路上')
  const [taste, setTaste] = useState(0)
  const [packageAppeal, setPackageAppeal] = useState(0)
  const [purchaseIntent, setPurchaseIntent] = useState(0)
  const [note, setNote] = useState('')

  const entries = entriesByCandidate[candidate.id] ?? loadFeedback(candidate.id)

  const juryComplete = juryReview.candidateId === candidate.id && juryReview.status === 'completed'
  const roundClosed = firstRoundQuickTest.candidateId === candidate.id && firstRoundQuickTest.status === 'completed'
  const projectApproved = projectApproval.candidateId === candidate.id && projectApproval.status === 'approved'
  const liveMetrics = useMemo(() => [
    { label: '入口味', value: average(entries, 'taste') },
    { label: '想拿它', value: average(entries, 'packageAppeal') },
    { label: '愿意买', value: average(entries, 'purchaseIntent') },
  ], [entries])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!taste || !packageAppeal || !purchaseIntent || roundClosed) return
    const entry: HumanFeedback = {
      id: typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now()}`,
      candidateId: candidate.id,
      createdAt: new Date().toISOString(),
      ageGroup,
      moment,
      taste,
      packageAppeal,
      purchaseIntent,
      note: note.trim(),
    }
    const nextEntries = [...entries, entry]
    try {
      if (typeof window.localStorage?.setItem === 'function') {
        window.localStorage.setItem(storageKey(candidate.id), JSON.stringify(nextEntries))
      }
    } catch {
      // Keep the submitted record in this session when browser storage is unavailable.
    }
    setEntriesByCandidate((current) => ({ ...current, [candidate.id]: nextEntries }))
    setTaste(0)
    setPackageAppeal(0)
    setPurchaseIntent(0)
    setNote('')
  }

  const downloadCsv = () => {
    const rows = [
      ['time', 'candidate', 'age_group', 'moment', 'taste', 'package', 'purchase', 'note'],
      ...entries.map((entry) => [
        entry.createdAt,
        candidate.name,
        entry.ageGroup,
        entry.moment,
        entry.taste,
        entry.packageAppeal,
        entry.purchaseIntent,
        entry.note,
      ]),
    ]
    const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `${candidate.code}-feedback.csv`
    anchor.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="real-validation">
      <section className="real-validation-hero">
        <img alt="轻气候消费者共创试饮现场" src={assetUrl('/scenes/consumer-tasting-workshop.webp')} />
        <div>
          <p className="eyebrow">真人试喝 · 数据从零开始</p>
          <h2>把第一口，交给真的人</h2>
          <p>闻一闻，喝一口，再看一眼瓶子。喜欢和不喜欢，都直接留下来。</p>
          <span>{candidate.name}</span>
        </div>
      </section>

      <div className="real-validation-grid">
        <section aria-labelledby="real-feedback-form-title" className="real-feedback-form-card">
          <header>
            <p className="eyebrow">现场就能填</p>
            <h3 id="real-feedback-form-title">这一口，你怎么感觉？</h3>
            <span>{entries.length ? `本机已经收下 ${entries.length} 份` : '第一份反馈，等你来'}</span>
          </header>
          <form onSubmit={handleSubmit}>
            <div className="real-context-fields">
              <label>你的年龄
                <select onChange={(event) => setAgeGroup(event.target.value)} value={ageGroup}>
                  <option>18–24 岁</option><option>25–30 岁</option><option>31–35 岁</option><option>36 岁以上</option>
                </select>
              </label>
              <label>现在最像哪一刻
                <select onChange={(event) => setMoment(event.target.value)} value={moment}>
                  <option>通勤路上</option><option>午后工作</option><option>聚餐热闹</option><option>运动以后</option>
                </select>
              </label>
            </div>
            <RatingField label="味道合不合口" name="taste" onChange={setTaste} value={taste} />
            <RatingField label="看到包装想不想拿" name="package" onChange={setPackageAppeal} value={packageAppeal} />
            <RatingField label="如果在冰柜里，会不会买" name="purchase" onChange={setPurchaseIntent} value={purchaseIntent} />
            <label className="real-note-field">还想说一句
              <textarea onChange={(event) => setNote(event.target.value)} placeholder="酸一点、气泡轻一点，或者只是：这瓶我喜欢。" value={note} />
            </label>
            <button disabled={!taste || !packageAppeal || !purchaseIntent || roundClosed} type="submit">
              {roundClosed ? '这一轮已经收好' : '收下这份真实反馈'}
            </button>
          </form>
        </section>

        <section aria-labelledby="live-feedback-title" className="live-feedback-card">
          <header>
            <p className="eyebrow">只显示真的收到的</p>
            <h3 id="live-feedback-title">此刻的反馈</h3>
          </header>
          {entries.length ? (
            <>
              <div className="live-feedback-metrics">
                {liveMetrics.map((metric) => (
                  <article key={metric.label}><span>{metric.label}</span><strong>{metric.value.toFixed(1)}</strong><small>/ 5</small></article>
                ))}
              </div>
              <div className="live-feedback-notes">
                {entries.filter((entry) => entry.note).slice(-3).reverse().map((entry) => (
                  <blockquote key={entry.id}>“{entry.note}”<small>{entry.moment} · {entry.ageGroup}</small></blockquote>
                ))}
              </div>
              <button className="secondary-action" onClick={downloadCsv} type="button">导出这 {entries.length} 份 CSV</button>
            </>
          ) : (
            <div className="empty-feedback-state">
              <span>0</span><strong>这里不会预填一个漂亮答案</strong><p>收到真人反馈后，平均分和原话会在这里长出来。</p>
            </div>
          )}
        </section>
      </div>

      <section aria-labelledby="ai-human-title" className="ai-human-bridge">
        <div>
          <p className="eyebrow">两种声音，分开看</p>
          <h3 id="ai-human-title">AI 先帮忙挑问题，人来给答案</h3>
        </div>
        <article>
          <span>AI 角色讨论</span>
          {juryComplete ? <><strong>{review.projectIndex}</strong><p>{review.recommendation}</p></> : <p>先去“听听 AI”，把可能忽略的问题找出来。</p>}
        </article>
        <article>
          <span>真人现场反馈</span>
          <strong>{entries.length}</strong>
          <p>{entries.length ? '每一份都来自刚才实际提交的表单。' : '这里还在等第一份真人反馈。'}</p>
        </article>
      </section>

      <section className="next-test-gallery">
        <header><p className="eyebrow">下一轮，换三个角度</p><h3>味道、包装、场景，分别问清楚</h3></header>
        <div>{detailImages.map((image, index) => (
          <article key={image.src}>
            <img alt={image.alt} src={assetUrl(image.src)} />
            <span>0{index + 1}</span>
            <strong>{['盲喝：只听味蕾', '货架：只看第一眼', '带走：问会不会分享'][index]}</strong>
          </article>
        ))}</div>
      </section>

      <section className={projectApproved ? 'real-approval approved' : 'real-approval'}>
        <div>
          <span>{roundClosed ? `这一轮收好 ${firstRoundQuickTest.sampleSize} 份真实记录` : '先收够真实反馈，再一起决定'}</span>
          <strong>{projectApproved ? '这瓶继续往下做' : '觉得信息够了吗？'}</strong>
        </div>
        {!roundClosed ? (
          <button disabled={!juryComplete || entries.length < 1} onClick={() => launchFirstRoundQuickTest(entries.length)} type="button">收好这一轮</button>
        ) : (
          <button disabled={projectApproved} onClick={confirmProjectApproval} type="button">{projectApproved ? '已经继续' : '继续做下去'}</button>
        )}
      </section>
    </div>
  )
}
