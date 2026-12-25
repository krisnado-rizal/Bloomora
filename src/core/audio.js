// All audio is played from the bundled recordings.
let music,
  tap,
  chime,
  audioEnabled = false,
  lastTickSound = -1000
function syncAudio() {
  if (!music) return
  if (voiceSession || voiceGuestKey || db.mute || document.hidden || journey?.paused) {
    for (const snd of [music, tap, chime]) snd.pause()
    return
  }
  if (db.noMusic) return music.pause()
  music.volume = portOpen ? 0.4 : journey ? 0.31 : 0.2
  if (audioEnabled && music.paused) music.play().catch(() => {})
}
function sound(n = 1) {
  if (voiceSession || voiceGuestKey || !audioEnabled || db.mute || document.hidden) return
  const clip = n >= 3 ? chime : tap
  const now = performance.now()
  if (clip === tap && now - lastTickSound < 95) return
  lastTickSound = now
  clip.currentTime = 0
  clip.play().catch(() => {})
}
function startAudio() {
  if (audioEnabled || typeof Audio === 'undefined') return
  audioEnabled = true
  music = new Audio('assets/audio/music.mp3')
  music.loop = true
  tap = new Audio('assets/audio/click.mp3')
  tap.volume = 0.51
  chime = new Audio('assets/audio/reward.mp3')
  chime.volume = 0.55
  syncAudio()
}
document.addEventListener(
  'click',
  (e) => {
    startAudio()
    if (e.target.closest('button,select,[type=radio]')) sound()
    queueMicrotask(syncAudio)
  },
  true,
)
document.addEventListener('keydown', (e) => {
  if (!e.isComposing) startAudio()
})
document.addEventListener('visibilitychange', () => {
  syncAudio()
  if (portOpen) syncMovie()
})
