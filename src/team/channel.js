// Only the main game tab writes to the save. Companion tabs use this
// short-lived channel for messages, presence and WebRTC signalling.
const voiceGuestKey =
  typeof location !== 'undefined' && /^#voice=[a-z0-9]+$/.test(location.hash)
    ? location.hash.slice(7)
    : ''
function startCrewChannel({
  meeting,
  project,
  guest,
  refresh,
  closed,
  notice,
  inputDevice,
  createPlayback,
}) {
  const host = !guest
  const channelKey = guest ? guest.slice(0, -12) : uid() + uid()
  const id = host ? 'main' : uid() + uid()
  let active = true,
    connected = host,
    lastPing = Date.now(),
    members = [],
    lastMode = ''
  let channel = null
  try {
    channel = new BroadcastChannel('bloomora-voice-' + channelKey)
  } catch {}
  const invites = new Map(),
    visitors = new Map()
  const post = (payload) => {
    if (active) channel?.postMessage({ ...payload, from: id })
  }
  // Exchange a one-use reference only with the window opened for this invitation.
  // BroadcastChannel never carries microphone data. Detached tabs use WebRTC.
  const slot = 'bloomoraVoice_' + guest
  const bridge = { id, read: null, stream: () => (active ? mesh.stream : null) }
  function sourceFor(peer) {
    if (!active) return null
    return peer === id ? mesh.stream : visitors.get(peer)?.bridge?.stream()
  }
  function attach(child, ticket, peer) {
    try {
      const key = 'bloomoraVoice_' + channelKey + ticket
      const link = child?.[key]
      if (!link || link.id !== peer) return null
      delete child[key]
      link.read = (target) =>
        active && visitors.get(peer)?.bridge === link ? sourceFor(target) : null
      return link
    } catch {
      return null
    }
  }
  const mesh = createVoiceMesh({
    inputDevice,
    createPlayback,
    readLocal: (target) => (host ? sourceFor(target) : bridge.read?.(target)),
    id,
    send: post,
    notify: notice,
    changed: syncMode,
  })
  function broadcast() {
    if (!host || !active) return
    members = [
      {
        id,
        seat: project.active,
        direct: true,
        mic: mesh.mic,
        speaking: mesh.speaking,
      },
      ...Array.from(visitors, ([id, o]) => ({
        id,
        seat: o.seat,
        direct: !!o.bridge,
        mic: o.mic,
        speaking: o.speaking,
      })),
    ]
    post({ type: 'presence', members })
    mesh.roster(members)
    refresh()
  }
  function syncMode() {
    if (!active) return
    const mode = String(mesh.mic) + String(mesh.speaking)
    if (lastMode !== mode) {
      lastMode = mode
      if (host) return broadcast()
      else post({ type: 'mode', mic: mesh.mic, speaking: mesh.speaking })
    }
    refresh()
  }
  function snapshot(to) {
    // A guest only receives names, portraits, role names and meeting data.
    post({
      type: 'snapshot',
      to,
      project: {
        name: project.name,
        lead: project.lead,
        members: project.members.map(({ name, av }) => ({ name, av })),
      },
      seat: visitors.get(to).seat,
      meeting: {
        id: meeting.id,
        topic: meeting.topic,
        place: meeting.place,
        start: meeting.start,
        messages: meeting.messages,
        attendees: meeting.attendees,
      },
      en: db.en,
    })
  }
  function sendMessage(text, who = project.active) {
    if (!active || !connected || !text.trim() || text.length > 500) return false
    if (host) {
      if (!appendChat(meeting, who, text)) return false
      post({ type: 'chat', entry: meeting.messages.at(-1) })
      refresh()
    } else post({ type: 'write', text })
    return true
  }
  function remove(peer) {
    if (!visitors.delete(peer)) return
    broadcast()
  }
  function processGuest(data) {
    const other = visitors.get(data.from)
    if (data.type === 'hello') {
      const offer = invites.get(data.ticket)
      if (
        !offer ||
        Date.now() > offer.expires ||
        members.some((m) => m.seat === offer.seat)
      ) {
        post({ type: 'reject', to: data.from })
        return
      }
      invites.delete(data.ticket)
      visitors.set(data.from, {
        bridge: attach(offer.child, data.ticket, data.from),
        seat: offer.seat,
        mic: false,
        speaking: false,
        last: Date.now(),
      })
      markAttendance(meeting, offer.seat)
      snapshot(data.from)
      broadcast()
      return
    }
    if (!other) return
    other.last = Date.now()
    if (data.type === 'bye') remove(data.from)
    if (data.type === 'mode') {
      other.mic = !!data.mic
      other.speaking = other.mic && !!data.speaking
      broadcast()
    }
    if (data.type === 'write' && typeof data.text === 'string')
      sendMessage(data.text, other.seat)
  }
  function receive(data) {
    if (!active || !data || (data.to && data.to !== id)) return
    if (data.type === 'sdp') return mesh.signal(data)
    if (host) return processGuest(data)
    if (data.from !== 'main') return
    lastPing = Date.now()
    if (data.type === 'reject' || data.type === 'end') {
      connected = false
      return closed(data.type)
    }
    if (data.type === 'snapshot') {
      Object.assign(project, data.project, { active: data.seat })
      db.en = data.en
      Object.assign(meeting, data.meeting)
      connected = true
      refresh()
    }
    if (!connected) return
    if (data.type === 'presence') {
      members = data.members
      if (!members.some((row) => row.id === id)) return closed('end')
      mesh.roster(members)
      refresh()
    }
    if (data.type === 'chat') {
      meeting.messages.push(data.entry)
      refresh()
    }
  }
  if (channel) channel.onmessage = (e) => receive(e.data)
  if (guest) {
    window[slot] = bridge
    const ticket = guest.slice(-12)
    post({ type: 'hello', ticket })
  }
  const pulse = setInterval(() => {
    if (!active) return
    const now = Date.now()
    post({ type: 'pulse' })
    if (host) {
      for (const [peer, user] of visitors)
        if (now - user.last > 135000) remove(peer)
      for (const [ticket, o] of invites)
        if (now > o.expires) invites.delete(ticket)
    } else if (now - lastPing > (connected ? 135000 : 8000)) closed('end')
  }, 4000)
  function openGuest(seat) {
    if (
      !host ||
      !channel ||
      !project.members[seat] ||
      seat === project.lead ||
      members.some((row) => row.seat === seat)
    )
      return
    const ticket = (uid() + uid() + '000000000000').slice(0, 12)
    invites.set(ticket, { seat, expires: Date.now() + 45000 })
    const url = new URL(location.href)
    url.hash = 'voice=' + channelKey + ticket
    const child = window.open(url.href, '_blank')
    if (child) {
      invites.get(ticket).child = child
      child.opener = null
    } else {
      invites.delete(ticket)
      notice(
        t(
          'Izinkan pop-up untuk membuka tab kru.',
          'Allow pop-ups to open a crew tab.',
        ),
      )
    }
  }
  if (host)
    members = [{ id, seat: project.active, mic: false, speaking: false }]
  return {
    mesh,
    openGuest,
    broadcast,
    sendMessage,
    get connected() {
      return connected
    },
    get members() {
      return members
    },
    get multi() {
      return !!channel
    },
    dispose() {
      if (!active) return
      post({ type: host ? 'end' : 'bye' })
      active = false
      connected = false
      if (guest) delete window[slot]
      bridge.read = null
      visitors.clear()
      invites.clear()
      clearInterval(pulse)
      mesh.dispose()
      channel?.close()
    },
  }
}
