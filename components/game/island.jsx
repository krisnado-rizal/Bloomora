const lots = [
  {
    x: -5.5,
    z: -3.15,
    name: ['Balai Kru', 'Crew Hall'],
  },
  {
    x: 1.52,
    z: -5.58,
    name: ['Penggergajian', 'Sawmill'],
  },
  {
    x: 6.16,
    z: -1.67,
    name: ['Bengkel kemudi', 'Helm workshop'],
  },
  {
    x: -5.5,
    z: 3.23,
    name: ['Meja layar', 'Sail loft'],
  },
  {
    x: 3.28,
    z: 4.1,
    name: ['Gudang bekal', 'Supply depot'],
  },
]
const terrainNames = [
  ['Api Unggun', 'Campfire'],
  ['Hutan Pinus', 'Pine Grove'],
  ['Bukit Batu', 'Stone Hill'],
  ['Padang Bunga', 'Flower Meadow'],
  ['Telaga', 'Pond'],
]
const nameOf = (i) => tr(p.built[i] ? lots[i].name : terrainNames[i])
const here = (i) => World.atSite(i)
function damage(i, now = Date.now() + future * DAY) {
  return Math.max(
    0,
    ...p.tasks
      .filter((a) => a.site === i)
      .map((a) => Math.min(2, late(a, now))),
  )
}
const stateName = (i, d = damage(i)) =>
  !p.built[i]
    ? [
        t('Lahan alami', 'Wild land'),
        t('Layu', 'Wilting'),
        t('Gersang', 'Withered'),
      ][d]
    : d
      ? [null, t('Rusak', 'Damaged'), t('Runtuh', 'Ruined')][d]
      : [
          t('Fondasi', 'Foundation'),
          t('Terbangun', 'Built'),
          t('Ditingkatkan', 'Upgraded'),
        ][p.built[i]]

// Each site has a fixed position so earlier builds never move when land opens.
const frontier = [
  [
    -10.32,
    -2.56,
    ['Mercusuar', 'Lighthouse'],
    ['Tanjung', 'Cape'],
    'Sun',
    [5, 3],
    4.85,
  ],
  [
    10.35,
    3.25,
    ['Gudang papan', 'Plank store'],
    ['Rimbun', 'Woodland'],
    'Trees',
    [5, 2],
    3.6,
  ],
  [
    -1.66,
    7.8,
    ['Bengkel tali', 'Rope works'],
    ['Pesisir', 'Coast'],
    'TreePalm',
    [4, 2],
    3.65,
  ],
  [
    7.02,
    -7.31,
    ['Pos navigasi', 'Navigation post'],
    ['Bukit Bintang', 'Star Hill'],
    'Star',
    [7, 4],
    4.35,
  ],
  [
    -6.15,
    -8.5,
    ['Bengkel jangkar', 'Anchor forge'],
    ['Karang Besi', 'Iron Reef'],
    'Hammer',
    [5, 3],
    3.8,
  ],
  [
    -10.95,
    4.32,
    ['Rak pengering layar', 'Sail drying rack'],
    ['Kebun Liar', 'Wild Garden'],
    'Wind',
    [5, 2],
    3.5,
  ],
  [
    12.52,
    -3.23,
    ['Pos radio', 'Radio post'],
    ['Hutan Gema', 'Echo Grove'],
    'Radio',
    [6, 3],
    3.7,
  ],
  [
    8.22,
    8.5,
    ['Menara Air', 'Water Tower'],
    ['Mata Air', 'Spring'],
    'Waves',
    [5, 3],
    4.8,
  ],
  [
    -7.65,
    9.05,
    ['Landasan peluncur', 'Launch ramp'],
    ['Teluk', 'Bay'],
    'Hammer',
    [6, 4],
    3.8,
  ],
  [
    0.12,
    -11.45,
    ['Menara sinyal', 'Signal tower'],
    ['Bukit Sakura', 'Cherry Hill'],
    'Landmark',
    [7, 4],
    4.9,
  ],
].map(([x, z, name, terrain, icon, cost, height]) => ({
  x,
  z,
  name,
  terrain,
  icon,
  cost,
  height,
}))
const atlas = [...lots, ...frontier]
terrainNames.push(...frontier.map((l) => l.terrain))
let landScale = 1,
  panorama = null
const readyToSail = () =>
  p.tasks.length > 0 &&
  p.tasks.every((a) => a.s === 2) &&
  (![6, 7, 8].includes(p.voyage) || cargo() === sections())
const distancePoints = () =>
  Math.max(0, p.members.length - 2) * 2 + p.tasks.length
function growIsland() {
  const before = p.built.length
  const next = Math.max(p.reach || 0, Math.min(40, distancePoints()))
  const count = Math.min(
    atlas.length,
    Math.max(before, 5 + Math.ceil(next / 4)),
  )
  let changed = p.reach !== next || before !== count
  p.reach = next
  while (p.built.length < count) p.built.push(0)
  lots.splice(0, lots.length, ...atlas.slice(0, count))
  landScale = 1 + 0.013 * next + 0.025 * (count - 5)
  if (changed) save()
  return count - before
}
function advanceFrontier() {
  const old = p.reach,
    added = growIsland()
  if (added) {
    const last = lots.length - 1
    log(['membuka lahan', 'unlocked land'], terrainNames[last])
    return (
      t('Pulau meluas! ', 'Island expanded! ') +
      nameOf(last) +
      ' → ' +
      (missionIsland()
        ? t('Lokasi tugas', 'Mission site')
        : tr(lots[last].name))
    )
  }
  if (old < p.reach)
    return t('Pulau meluas · ', 'Island expanded · ') + p.reach + ' / 40'
  return ''
}
function sizeLabel() {
  return (
    t('Luas pulau', 'Land area') +
    ' ' +
    Math.round(100 * landScale ** 2) +
    '% · ' +
    lots.length +
    '/' +
    atlas.length +
    ' ' +
    t('lokasi', 'sites')
  )
}
function milestone() {
  if (lots.length === atlas.length)
    return t('Semua lahan sudah terbuka.', 'All sites unlocked.')
  const n = lots.length,
    need = 4 * (n - 5) + 1 - distancePoints()
  return (
    t('Berikutnya', 'Next') +
    ' · ' +
    (missionIsland() ? tr(terrainNames[n]) : tr(atlas[n].name)) +
    ' · +' +
    need +
    ' ' +
    t('poin', 'points')
  )
}
function arrivalFor(a) {
  if (!a || a.m !== p.active || !unresolved(a)) return detail(a)
  if (!here(a.site)) return World.visit(a.site, a.id)
  if (a.s === 0) {
    a.s = 1
    log(['memulai', 'started'], a.title)
    render()
  }
  return detail(a)
}
function station(i) {
  if (i === 0) return councilArrival()
  if (i === 4) return missionDock()
  const tasks = atStation(i).sort(urgencyOrder)
  if (!tasks.length && i <= 3 && !required(i - 1)) return missionDock()
  if (!tasks.length)
    return leader()
      ? customOrder('new', null, i <= 3 ? i - 1 : undefined)
      : openLedger()
  if (tasks.length === 1) return arrivalFor(tasks[0])
  modal(
    <>
      {I('MapPin')}
      {nameOf(i)}
    </>,
    <>
      {viewList(tasks.map((a) => quest(a)))}
      {btn('nav:1', t('Daftar tugas', 'Task list'), 'more')}
    </>,
  )
}
function mapPin(i) {
  const jobs = atStation(i).sort(urgencyOrder)
  if (!jobs.length && i >= 1 && i <= 3 && !required(i - 1)) return ''
  if (!jobs.length && (i > 4 || (!leader() && i > 0 && i < 4))) return ''
  const a = jobs.find((a) => a.m === p.active && unresolved(a)) || jobs[0]
  const focused = a?.m === p.active && unresolved(a)
  const text =
    i === 0
      ? t('Api Unggun', 'Campfire')
      : i === 4
        ? t('Galangan', 'Shipyard')
        : a
          ? tr(a.title)
          : leader()
            ? t('Tugas ', 'Assign ') + component(i - 1)
            : component(i - 1)
  const graphic =
    i === 0
      ? I('Flame', 18)
      : i === 4
        ? sailIcon(19)
        : !a
          ? I('Plus', 16)
          : a.s === 2
            ? I('CircleCheck', 16)
            : a.s === 3
              ? I('FileText', 16)
              : a.s === 4
                ? I('Pencil', 16)
                : I('Flag', 16)
  return (
    <>
      <button
        className={
          'mark jobPin ' +
          (focused ? 'target' : '') +
          ' ' +
          (damage(i) ? 'broken' : '') +
          ' ' +
          (a?.s === 2 ? 'cleared' : '')
        }
        data-do={i === 4 ? 'build' : 'visit:' + i}
        data-plot={i}
        aria-label={esc(text)}
        title={esc(text)}
      >
        {graphic}
        <span>
          {esc(text)}
          {jobs.length > 1 ? ' +' + (jobs.length - 1) : ''}
        </span>
      </button>
    </>
  )
}
