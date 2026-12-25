// Exercise the real channel and audio logic with in-memory tabs and fake devices.
const assert = require('node:assert/strict')
const vm = require('node:vm')
const { read } = require('./project.cjs')
let requests = 0,
  stops = 0,
  closedPeers = 0,
  answers = 0,
  plays = 0,
  tab
const network = new Set()
class Channel {
  constructor(key) {
    this.key = key
    network.add(this)
  }
  postMessage(data) {
    for (const peer of network)
      if (peer !== this && peer.key === this.key) {
        const value = structuredClone(data)
        queueMicrotask(() => {
          if (network.has(peer)) peer.onmessage({ data: value })
        })
      }
  }
  close() {
    network.delete(this)
  }
}
class Peer {
  iceGatheringState = 'complete'
  addTrack() {}
  createOffer() {
    return { type: 'offer' }
  }
  createAnswer() {
    return { type: 'answer' }
  }
  setLocalDescription(desc) {
    this.localDescription = { toJSON: () => desc }
  }
  setRemoteDescription(desc) {
    if (desc.type === 'answer') answers++
    else this.ontrack({ streams: [{}] })
  }
  close() {
    closedPeers++
  }
}
class Playback {
  async play() {
    plays++
  }
  pause() {}
  remove() {}
}
const stream = () => {
  const track = {
    stop: () => {
      stops++
    },
  }
  return { getTracks: () => [track], getAudioTracks: () => [track] }
}
const input = {
  async getUserMedia({ video }) {
    assert.equal(video, false)
    requests++
    return stream()
  },
}
const tick = () => new Promise((resolve) => setImmediate(resolve))
let serial = 0
const env = vm.createContext({
  db: { en: false },
  t: (a) => a,
  uid: () => String(++serial).padStart(9, '0'),
  location: new URL('http://localhost:5500/'),
  window: {
    open: (url) => {
      tab = url
      return {}
    },
  },
  BroadcastChannel: Channel,
  RTCPeerConnection: Peer,
  Audio: Playback,
  navigator: { mediaDevices: input },
  URL,
  setInterval,
  clearInterval,
  setTimeout,
  clearTimeout,
  save() {},
  log() {},
  p: {
    active: 0,
    lead: 0,
    members: [{ name: 'A' }, { name: 'B' }, { name: 'C' }],
    meetings: [{ id: 'one', messages: [], attendees: [0] }],
  },
})
for (const file of ['voice', 'channel', 'meetings'])
  vm.runInContext(read('src/team/' + file + '.js'), env)
async function run() {
  const project = env.p,
    meeting = project.meetings[0]
  let notice = '',
    ended = ''
  const opts = {
    refresh() {},
    notice: (msg) => {
      notice = msg
    },
    closed: (why) => {
      ended = why
    },
  }
  const host = env.startCrewChannel({ ...opts, project, meeting })
  host.openGuest(0)
  assert(!tab)
  host.openGuest(1)
  const guestProject = {},
    guestMeeting = {}
  const guest = env.startCrewChannel({
    ...opts,
    project: guestProject,
    meeting: guestMeeting,
    guest: new URL(tab).hash.slice(7),
  })
  try {
    await tick()
    assert.equal(guest.connected, true)
    assert.equal(guestProject.active, 1)
    assert.equal(host.members.length, 2)
    assert.equal(requests, 0)
    assert.equal(guest.mesh.mic, false)
    assert(!guest.sendMessage('  '))
    assert(guest.sendMessage('Halo kru'))
    await tick()
    assert.equal(meeting.messages[0].m, 1)
    assert.equal(guestMeeting.messages.length, 1)
    host.sendMessage('Siap!')
    await tick()
    assert.equal(guestMeeting.messages[1].text, 'Siap!')
    await Promise.all([guest.mesh.toggleMic(), host.mesh.toggleMic()])
    await tick()
    assert.equal(answers, 2)
    assert.equal(plays, 2)
    assert.equal(
      host.members.every((m) => m.mic),
      true,
    )
    guest.mesh.toggleListening()
    assert.equal(guest.mesh.quiet, true)
    guest.mesh.mute()
    await tick()
    assert.equal(stops, 1)
    assert.equal(closedPeers, 2)
    input.getUserMedia = async () => {
      throw { name: 'NotAllowedError' }
    }
    await guest.mesh.toggleMic()
    assert.match(notice, /ditolak/)
    assert(!guest.mesh.mic)
    assert(guest.sendMessage('tanpa mic'))
    await tick()
    assert.equal(meeting.messages.length, 3)
    let finish
    input.getUserMedia = () =>
      new Promise((resolve) => {
        finish = resolve
      })
    const delayed = guest.mesh.toggleMic()
    assert(guest.mesh.pending)
    host.dispose()
    await tick()
    assert.equal(ended, 'end')
    assert.equal(guest.sendMessage('sesi sudah berakhir'), false)
    guest.dispose()
    finish(stream())
    await delayed
    assert.equal(stops, 3)
    assert.equal(closedPeers, 4)
    assert.equal(network.size, 0)
    console.log(
      'OK  Dua tab simulasi, chat dua arah, negosiasi audio tiruan, izin ditolak, bisu dan keluar',
    )
  } finally {
    guest.dispose()
    host.dispose()
  }
}
async function directRoom() {
  const project = env.p,
    meeting = project.meetings[0]
  const opened = []
  env.window.open = (url) => {
    opened.push(url)
    return env.window
  }
  const opts = {
    refresh() {},
    notice() {},
    closed() {},
    inputDevice: () => ({ getUserMedia: async () => stream() }),
  }
  const host = env.startCrewChannel({ ...opts, project, meeting })
  const clients = [host]
  const previous = plays
  try {
    await host.mesh.toggleMic()
    for (const seat of [1, 2]) {
      host.openGuest(seat)
      const ticket = new URL(opened.at(-1)).hash.slice(7)
      const other = env.startCrewChannel({
        ...opts,
        guest: ticket,
        project: {},
        meeting: {},
      })
      clients.push(other)
      await tick()
      assert(other.connected)
      assert(host.members.every((row) => row.direct))
      await other.mesh.toggleMic()
      await tick()
    }
    assert.equal(plays - previous, 6, 'Each participant hears the other two')
    assert.equal(answers, 2, 'The direct path does not need ICE')
    assert.equal(host.members.length, 3)
    clients[2].dispose()
    await tick()
    assert.equal(host.members.length, 2)
    const oldStops = stops
    host.mesh.mute()
    await tick()
    assert.equal(stops, oldStops + 1)
    assert(!clients[1].members[0].mic)
    console.log(
      'OK  Tiga tab, enam jalur langsung, peserta terlambat bergabung, bisu dan keluar',
    )
  } finally {
    for (const client of clients) client.dispose()
  }
  assert.equal(network.size, 0)
}
run()
  .then(directRoom)
  .catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
