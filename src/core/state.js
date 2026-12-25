// Shared by all screens. Keep the storage key stable across releases.
const key = 'bloomora-v1',
  uid = () => Math.random().toString(36).slice(2, 11)
function date(n = 0) {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-')
}
const person = (name, av = 0, cap = 10) => ({ name, av, cap, xp: 0, gold: 0 })
function project(name, isle, members) {
  return {
    name,
    isle,
    members,
    tasks: [],
    logs: [],
    owned: [],
    placed: [],
    active: 0,
    wood: 0,
    rock: 0,
    built: [0, 0, 0, 0, 0],
    decor: [],
    meetings: [],
  }
}
let db
try {
  db = JSON.parse(localStorage.getItem(key))
} catch {}
if (!db || !Array.isArray(db.projects))
  db = { projects: [], idx: -1, en: false, era: 6 }
// p = current project, me = character selected in this project.
let p,
  me,
  total,
  done,
  percent,
  level,
  page = 0,
  filter = 0,
  who = -1,
  query = '',
  timer,
  game = null,
  dragID,
  chosen = 0

function save() {
  if (typeof location !== 'undefined' && location.hash.startsWith('#voice='))
    return
  try {
    localStorage.setItem(key, JSON.stringify(db))
  } catch {
    toast(t('Penyimpanan tidak tersedia', 'Storage unavailable'))
  }
}
function log(action, obj = '', m = p.active) {
  p.logs.unshift({ m, action, obj, time: Date.now() })
  save()
}

const leader = () => p.active === p.lead
const role = (i) => (i === p.lead ? t('Ketua', 'Lead') : t('Anggota', 'Member'))

const gain = (a) => [2 + a.h, 1 + Math.ceil(a.h / 2)]
const historyOf = (a) => a.reports.at(-1)

function migrate() {
  if (p.lead === undefined && p.tasks.length) {
    let loads = p.members.map(
      (_, i) => p.tasks.filter((a) => a.m === i && a.s !== 2).length,
    )
    p.lead = loads.indexOf(Math.min(...loads))
  }
  p.lead ??= 0
  p.meetings ??= []
  for (const room of p.meetings) {
    room.attendees ??= [room.host ?? p.lead]
    room.messages ??= []
    room.decision ??= ''
    room.topic ??= tr(p.name)
    room.start ??= Date.now()
  }
  p.wood ??= 0
  p.rock ??= 0
  p.built ??= [0, 0, 0, 0, 0]
  growIsland()
  p.decor ??= p.placed.map((j, i) => ({
    j,
    x: [-3, 6, -8, 4, 2, -1][i],
    z: [2, 2, -1, -4, 7, 6][i],
  }))
  p.tasks.forEach((a, i) => {
    a.site ??= [2, 0, 3, 1, 4][i % 5]
    a.reports ??= []
    a.pause ??= 0
  })
}
