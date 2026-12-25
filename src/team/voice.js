// Live tracks stay in memory. Same-origin crew tabs can share a stream directly.
// Each unmuted speaker sends one stream to each listener in the same room.
function createVoiceMesh({
  id,
  send,
  changed,
  notify,
  inputDevice = () => navigator.mediaDevices,
  createPeer = (options) => new RTCPeerConnection(options),
  createPlayback = () => new Audio(),
  readLocal = () => null,
}) {
  let live = true,
    generation = 0,
    acquiring = false,
    stream = null,
    peers = [],
    quiet = false
  let meter = null,
    frame = 0,
    speaking = false
  let localPeers = new Set()
  const outgoing = new Map(),
    incoming = new Map()
  function drop(map, target) {
    const entry = map.get(target)
    if (!entry) return
    map.delete(target)
    clearTimeout(entry.timeout)
    entry.pc?.close()
    if (entry.audio) {
      entry.audio.pause()
      entry.audio.srcObject = null
      entry.audio.remove()
    }
  }
  function warn() {
    if (live)
      notify(
        t(
          'Audio terputus. Matikan lalu nyalakan mikrofon pengirim. Chat tetap aktif.',
          'Audio interrupted. Toggle the sender’s mic to retry. Chat still works.',
        ),
      )
  }
  function connect(map, target, token) {
    drop(map, target)
    const pc = createPeer({ iceServers: [] })
    const entry = { pc, token }
    // Some networks never complete ICE. Do not claim that voice is live.
    entry.timeout = setTimeout(() => {
      if (map.get(target) === entry && pc.connectionState !== 'connected') {
        drop(map, target)
        warn()
      }
    }, 18000)
    map.set(target, entry)
    pc.onconnectionstatechange = () => {
      if (map.get(target) !== entry) return
      if (pc.connectionState === 'connected') clearTimeout(entry.timeout)
      if (pc.connectionState === 'failed') {
        drop(map, target)
        warn()
      }
    }
    return entry
  }
  // Send complete descriptions so no candidate can arrive before the offer.
  async function describe(map, target, entry, description) {
    const pc = entry.pc
    if (map.get(target) !== entry) return
    await pc.setLocalDescription(description)
    if (pc.iceGatheringState !== 'complete')
      await new Promise((resolve) => {
        const finish = () => {
          clearTimeout(limit)
          pc.onicegatheringstatechange = null
          resolve()
        }
        const limit = setTimeout(finish, 3000)
        pc.onicegatheringstatechange = () => {
          if (pc.iceGatheringState === 'complete') finish()
        }
      })
    if (live && map.get(target) === entry)
      send({
        type: 'sdp',
        to: target,
        token: entry.token,
        description: pc.localDescription.toJSON(),
      })
  }
  async function publish(target) {
    if (
      !live ||
      !stream ||
      localPeers.has(target) ||
      outgoing.has(target) ||
      target === id
    )
      return
    let entry
    try {
      entry = connect(outgoing, target, uid())
      entry.pc.addTrack(stream.getAudioTracks()[0], stream)
      await describe(outgoing, target, entry, await entry.pc.createOffer())
    } catch {
      if (entry && outgoing.get(target) !== entry) return
      drop(outgoing, target)
      warn()
    }
  }
  function play(entry) {
    const audio = entry.audio
    if (!audio) return
    audio.muted = quiet
    audio.play().catch(() => {
      if (live && audio.srcObject && !quiet) {
        quiet = true
        for (const e of incoming.values()) if (e.audio) e.audio.muted = true
        notify(
          t(
            'Tekan Dengar untuk memutar suara kru.',
            'Press Listen to play crew audio.',
          ),
        )
        changed()
      }
    })
  }
  async function signal(data) {
    const { from, to, description, token } = data
    if (
      !live ||
      to !== id ||
      localPeers.has(from) ||
      !peers.includes(from) ||
      !description
    )
      return
    try {
      if (description.type === 'answer') {
        const slot = outgoing.get(from)
        if (slot?.token === token)
          await slot.pc.setRemoteDescription(description)
        return
      }
      if (description.type !== 'offer') return
      const slot = connect(incoming, from, token)
      slot.pc.ontrack = (e) => {
        if (!live || incoming.get(from) !== slot) return
        slot.audio = createPlayback()
        slot.audio.srcObject = e.streams[0] || new MediaStream([e.track])
        play(slot)
      }
      await slot.pc.setRemoteDescription(description)
      if (incoming.get(from) === slot)
        await describe(incoming, from, slot, await slot.pc.createAnswer())
    } catch {
      if (live && peers.includes(from)) warn()
    }
  }
  function roster(rows) {
    peers = rows.map((o) => o.id).filter((x) => x !== id)
    const self = rows.find((row) => row.id === id)
    localPeers = new Set(
      rows
        .filter((o) => o.direct && self?.direct && o.id !== id)
        .map((o) => o.id),
    )
    for (const target of localPeers) {
      if (!rows.some((o) => o.id === target && o.mic)) continue
      try {
        const remote = readLocal(target)
        if (!remote) {
          drop(incoming, target)
          continue
        }
        if (incoming.get(target)?.stream === remote) continue
        drop(incoming, target)
        const entry = { stream: remote, audio: createPlayback() }
        entry.audio.srcObject = remote
        incoming.set(target, entry)
        play(entry)
      } catch {
        warn()
      }
    }
    for (const target of incoming.keys())
      if (!rows.some((x) => x.id === target && x.mic)) drop(incoming, target)
    for (const target of outgoing.keys())
      if (!peers.includes(target)) drop(outgoing, target)
    if (stream) peers.forEach(publish)
  }
  function monitor(input) {
    try {
      meter = new AudioContext()
      const analyser = meter.createAnalyser()
      analyser.fftSize = 512
      meter.createMediaStreamSource(input).connect(analyser)
      const values = new Uint8Array(analyser.fftSize)
      let last = 0,
        hold = 0
      function sample(now) {
        if (!live || input !== stream) return
        if (now - last > 75) {
          last = now
          analyser.getByteTimeDomainData(values)
          if (values.some((n) => Math.abs(n - 128) > 9)) hold = now + 280
          if (speaking !== now < hold) {
            speaking = now < hold
            changed()
          }
        }
        frame = requestAnimationFrame(sample)
      }
      frame = requestAnimationFrame(sample)
    } catch {} // An unavailable meter does not prevent audio transfer.
  }
  function mute() {
    generation++
    acquiring = false
    if (frame) cancelAnimationFrame(frame)
    if (meter) meter.close().catch(() => {})
    meter = null
    frame = 0
    speaking = false
    const old = stream
    stream = null
    if (old) old.getTracks().forEach((track) => track.stop())
    for (const target of outgoing.keys()) drop(outgoing, target)
    if (live) changed()
  }
  async function toggleMic() {
    if (!live) return
    if (stream || acquiring) {
      mute()
      return
    }
    if (!inputDevice()?.getUserMedia) {
      return notify(
        t(
          'Mikrofon perlu HTTPS atau localhost dan browser yang mendukung audio. Chat tetap bisa dipakai.',
          'The mic requires HTTPS or localhost and a compatible browser. Chat is still available.',
        ),
      )
    }
    const request = ++generation
    acquiring = true
    notify('')
    changed()
    try {
      const input = await inputDevice().getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
        video: false,
      })
      if (!live || request !== generation) {
        input.getTracks().forEach((track) => track.stop())
        return
      }
      stream = input
      acquiring = false
      input.getAudioTracks()[0].onended = () => {
        if (input === stream) mute()
      }
      monitor(input)
      changed()
      peers.forEach(publish)
    } catch (error) {
      if (!live || request !== generation) return
      mute()
      notify(
        error.name === 'NotAllowedError'
          ? t(
              'Izin mikrofon ditolak. Izinkan di browser untuk mencoba lagi atau lanjutkan chat.',
              'Microphone blocked. Allow it in your browser to retry or continue chatting.',
            )
          : t(
              'Mikrofon tidak tersedia. Cek perangkatmu atau gunakan chat.',
              'Microphone unavailable. Check your device or use chat.',
            ),
      )
    }
  }
  return {
    roster,
    signal,
    toggleMic,
    mute,
    get stream() {
      return live ? stream : null
    },
    get mic() {
      return !!stream
    },
    get speaking() {
      return speaking
    },
    get pending() {
      return acquiring
    },
    get quiet() {
      return quiet
    },
    toggleListening() {
      quiet = !quiet
      notify('')
      for (const entry of incoming.values()) play(entry)
      changed()
    },
    dispose() {
      live = false
      mute()
      for (const target of incoming.keys()) drop(incoming, target)
    },
  }
}
