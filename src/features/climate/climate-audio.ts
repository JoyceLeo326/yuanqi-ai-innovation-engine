import { getClimateSoundRecipe, type ClimateProfileId } from './climate-system'

let activeContext: AudioContext | null = null

function createNoiseBuffer(context: AudioContext, duration: number) {
  const frameCount = Math.ceil(context.sampleRate * duration)
  const buffer = context.createBuffer(1, frameCount, context.sampleRate)
  const data = buffer.getChannelData(0)

  for (let index = 0; index < frameCount; index += 1) {
    const envelope = Math.sin((Math.PI * index) / frameCount)
    data[index] = (Math.random() * 2 - 1) * envelope
  }

  return buffer
}

function scheduleTone(
  context: AudioContext,
  destination: AudioNode,
  startAt: number,
  frequency: number,
  duration: number,
  volume: number,
) {
  const oscillator = context.createOscillator()
  const gain = context.createGain()

  oscillator.type = 'sine'
  oscillator.frequency.setValueAtTime(frequency, startAt)
  oscillator.frequency.exponentialRampToValueAtTime(Math.max(90, frequency * 0.72), startAt + duration)
  gain.gain.setValueAtTime(0.0001, startAt)
  gain.gain.exponentialRampToValueAtTime(volume, startAt + 0.025)
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration)
  oscillator.connect(gain).connect(destination)
  oscillator.start(startAt)
  oscillator.stop(startAt + duration + 0.02)
}

function scheduleAtmosphere(
  context: AudioContext,
  destination: AudioNode,
  profileId: ClimateProfileId,
  startAt: number,
  duration: number,
) {
  const source = context.createBufferSource()
  const filter = context.createBiquadFilter()
  const gain = context.createGain()

  source.buffer = createNoiseBuffer(context, duration)
  filter.type = profileId === 'ice-shower' ? 'highpass' : 'bandpass'
  filter.frequency.value = profileId === 'sunlit-breeze' ? 720 : profileId === 'peach-haze' ? 1180 : 1850
  filter.Q.value = profileId === 'peach-haze' ? 0.45 : 0.8
  gain.gain.setValueAtTime(0.0001, startAt)
  gain.gain.exponentialRampToValueAtTime(profileId === 'ice-shower' ? 0.1 : 0.075, startAt + 0.18)
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration)
  source.connect(filter).connect(gain).connect(destination)
  source.start(startAt)
  source.stop(startAt + duration)
}

function scheduleAccent(
  context: AudioContext,
  destination: AudioNode,
  profileId: ClimateProfileId,
  startAt: number,
) {
  if (profileId === 'sunlit-breeze') {
    ;[0, 0.11, 0.23, 0.39].forEach((delay, index) => {
      scheduleTone(context, destination, startAt + 0.46 + delay, 920 + index * 145, 0.12, 0.045)
    })
    return
  }

  if (profileId === 'peach-haze') {
    scheduleTone(context, destination, startAt + 0.58, 523.25, 0.72, 0.055)
    scheduleTone(context, destination, startAt + 0.72, 783.99, 0.62, 0.032)
    return
  }

  ;[0, 0.24, 0.47].forEach((delay, index) => {
    scheduleTone(context, destination, startAt + 0.36 + delay, 1060 - index * 130, 0.2, 0.052)
  })
}

export async function playClimateTransition(profileId: ClimateProfileId) {
  if (typeof window === 'undefined') return

  const AudioContextClass = window.AudioContext
  if (!AudioContextClass) return

  if (activeContext && activeContext.state !== 'closed') {
    await activeContext.close().catch(() => undefined)
  }

  const context = new AudioContextClass()
  activeContext = context
  const recipe = getClimateSoundRecipe(profileId)
  const master = context.createGain()
  const startAt = context.currentTime + 0.035
  const duration = recipe.durationMs / 1000

  master.gain.setValueAtTime(0.0001, startAt)
  master.gain.exponentialRampToValueAtTime(0.12, startAt + 0.12)
  master.gain.exponentialRampToValueAtTime(0.0001, startAt + duration)
  master.connect(context.destination)

  await context.resume()
  scheduleAtmosphere(context, master, profileId, startAt, duration)
  scheduleAccent(context, master, profileId, startAt)

  window.setTimeout(() => {
    if (activeContext === context) activeContext = null
    void context.close().catch(() => undefined)
  }, recipe.durationMs + 160)
}
