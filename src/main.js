// Entry point. Keep this script last in index.html.
doc.addEventListener('cancel', (e) => {
  if (voiceSession || voiceGuestKey) {
    e.preventDefault()
    leaveVoice()
    return
  }
  if (journey || construction) {
    e.preventDefault()
    if (journey) stopStory()
    else finishConstruction()
  }
})
window.addEventListener('pagehide', () => {
  if (!voiceSession) return
  if (voiceGuestKey) guestEnded()
  else closeModal()
})
if (voiceGuestKey) guestVoice()
else {
  openPort()
  setInterval(checkTime, 1000)
  document.addEventListener('visibilitychange', checkTime)
  window.addEventListener('focus', checkTime)
  setInterval(() => {
    if (
      !portOpen &&
      !future &&
      !doc.open &&
      !page &&
      placing === null &&
      lots.some((l, i) => damage(i) !== damage(i, Date.now() - 60000))
    )
      render()
  }, 60000)
}
