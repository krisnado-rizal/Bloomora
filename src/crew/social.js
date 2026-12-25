// Local player directory. An accepted friendship is a single shared edge.
const nameKey = (s) =>
  String(s).normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase()
const net = (db.social ??= { players: [], links: [], rooms: [], current: null })
const sailor = (id) => net.players.find((u) => u.id === id)
const namedPlayer = (name) =>
  net.players.find((u) => nameKey(name) === nameKey(u.name))
const nextAvatar = () => [2, 0, 1, 3, 4, 5, 6, 7, 8][net.players.length % 9]
function newPlayer(name, av = nextAvatar()) {
  name = name.trim().replace(/\s+/g, ' ')
  if (!name || name.startsWith('#') || name.length > 18 || namedPlayer(name))
    return
  const user = { id: uid(), name, av, code: String(10001 + net.players.length) }
  net.players.push(user)
  return user
}
// Old address-book entries can be found, but are never auto-accepted.
if (!net.initialized) {
  const adopt = (m) => m && (namedPlayer(m.name) || newPlayer(m.name, m.av))
  net.current = adopt(db.captain)?.id || null
  for (const f of db.friends || []) adopt(f)
  for (const v of db.projects) {
    for (const m of v.members) m.playerId ??= adopt(m)?.id
    net.current ??= v.members[v.lead || 0]?.playerId
  }
  net.initialized = true
  save()
}
const linkOf = (a, b) =>
  net.links.find(
    (l) => (l.from === a && l.to === b) || (l.from === b && l.to === a),
  )
const mutual = (a, b) => !!linkOf(a, b)?.accepted
const palsOf = (id) => net.players.filter((u) => mutual(id, u.id))
const roomById = (id) => net.rooms.find((r) => r.id === id)
const dockRoom = (host) => net.rooms.find((r) => r.host === host && !r.sailing)
const shipFor = (r) =>
  r?.sailing ? db.projects.find((v) => v.roomId === r.id) : undefined
const guestIn = (r, id) => r?.guests.find((g) => g.id === id)
const waitingFor = (r, id) => guestIn(r, id)?.status === 'waiting'
const crewSnapshot = (u) => ({ ...person(u.name, u.av), playerId: u.id })
function sendFriend(from, to) {
  if (!sailor(from) || !sailor(to) || from === to || linkOf(from, to))
    return false
  net.links.unshift({ from, to, accepted: false })
  save()
  return true
}
function answerFriend(who, sender, yes) {
  const l = linkOf(sender, who)
  if (!l || l.accepted || l.to !== who) return false
  if (yes) l.accepted = true
  else net.links.splice(net.links.indexOf(l), 1)
  save()
  return true
}
function unlinkPlayer(who, id) {
  const l = linkOf(who, id)
  if (!l || (!l.accepted && l.from !== who)) return false
  net.links.splice(net.links.indexOf(l), 1)
  for (const r of net.rooms)
    if ([who, id].includes(r.host)) {
      const other = r.host === who ? id : who
      r.guests = r.guests.filter((g) => g.id !== other)
    }
  save()
  return true
}
function prepareRoom(host, name) {
  name = name.trim()
  if (!sailor(host) || !name || name.length > 36 || dockRoom(host)) return
  const r = { id: uid(), host, name, guests: [] }
  net.rooms.unshift(r)
  save()
  return r
}
function existingRoom(v) {
  let r = roomById(v.roomId)
  if (!r) {
    const lead = v.members[v.lead || 0]
    const u =
      sailor(lead.playerId) ||
      namedPlayer(lead.name) ||
      newPlayer(lead.name, lead.av)
    if (!u) return
    lead.playerId = u.id
    v.roomId = uid()
    r = { id: v.roomId, host: u.id, name: v.name, sailing: true, guests: [] }
    net.rooms.push(r)
    save()
  }
  return r
}
const onboard = (v, u) =>
  v?.members.some(
    (m) => m.playerId === u.id || nameKey(m.name) === nameKey(u.name),
  )
function sendInvite(who, r, id) {
  const f = sailor(id),
    v = shipFor(r)
  if (
    !r ||
    roomById(r.id) !== r ||
    who !== r.host ||
    !f ||
    !mutual(who, id) ||
    guestIn(r, id) ||
    (r.sailing && !v) ||
    onboard(v, f)
  )
    return false
  r.guests.unshift({ id, status: 'waiting' })
  save()
  return true
}
function withdrawInvite(who, r, id) {
  if (!r || r.host !== who || !guestIn(r, id)) return false
  r.guests = r.guests.filter((g) => g.id !== id)
  save()
  return true
}
function answerInvite(who, r, accept) {
  if (!r || roomById(r.id) !== r || !waitingFor(r, who) || !mutual(r.host, who))
    return false
  const v = shipFor(r),
    u = sailor(who)
  if (!u || (r.sailing && !v) || onboard(v, u)) return false
  if (accept && !r.sailing) guestIn(r, who).status = 'joined'
  else {
    r.guests = r.guests.filter((g) => g.id !== who)
    if (accept) {
      v.members.push(crewSnapshot(u))
      v.logs.unshift({
        m: v.members.length - 1,
        action: ['bergabung dengan kru', 'joined the crew'],
        obj: v.name,
        time: Date.now(),
      })
      if (v.voyage === 8)
        damagePlan(v.members.length - 1).forEach((qty, i) => {
          if (qty > v.tasks.filter((a) => a.part === i && a.s === 2).length) {
            v.homecoming = 0
            v.ship = (v.ship || 0) & ~(1 << i)
          }
        })
      if (v === p && !portOpen) advanceFrontier()
    }
  }
  save()
  return true
}
const joinedCrew = (r) =>
  (r?.guests || [])
    .filter((g) => g.status === 'joined' && mutual(r.host, g.id))
    .map((g) => sailor(g.id))
    .filter(Boolean)
function sailWithCrew(who, r) {
  const guests = joinedCrew(r)
  if (!r || r !== dockRoom(who) || !guests.length || !sailor(who)) return
  const v = createVoyage(r.name, [sailor(who), ...guests].map(crewSnapshot))
  v.roomId = r.id
  r.sailing = true
  r.guests = r.guests.filter((g) => g.status === 'waiting' && mutual(who, g.id))
  db.projects.push(v)
  save()
  return v
}
function inboxOf(id) {
  return [
    ...net.links
      .filter((l) => !l.accepted && l.to === id)
      .map((l) => ({ from: l.from })),
    ...net.rooms
      .filter((r) => waitingFor(r, id) && mutual(r.host, id))
      .map((r) => ({ from: r.host, room: r.id })),
  ]
}
