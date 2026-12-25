// Broken pieces are stored independently from the spendable village stock.
const parts = [
  ['Lambung', 'Hull'],
  ['Kemudi', 'Helm'],
  ['Layar', 'Sail'],
]
const shipMask = () => (p.homecoming ? 7 : ((p.ship || 0) | intactMask()) & 7)
const shipCount = () =>
  neededParts().filter((i) => shipMask() & (1 << i)).length
const shipReady = () => readyToSail() && shipMask() === 7
const boatLabel = () =>
  p.homecoming
    ? t('Putar ulang kepulangan', 'Replay homecoming')
    : shipReady()
      ? t('Berlayar pulang', 'Sail home')
      : t('Rakit kapal', 'Rebuild boat') +
        ' · ' +
        shipCount() +
        '/' +
        sections()
function fitPiece(i) {
  if (
    !readyToSail() ||
    !Number.isInteger(i) ||
    !parts[i] ||
    shipMask() & (1 << i)
  )
    return false
  p.ship = (p.ship || 0) | (1 << i)
  log(['memasang bagian kapal', 'fitted a ship part'], parts[i])
  return true
}
function arriveHome() {
  if (!shipReady() || p.homecoming) return false
  p.homecoming = Date.now()
  log(['tiba kembali di kota', 'arrived back in the city'], p.name)
  return true
}
function completeTrip() {
  if (readyToSail() && !p.homecoming && !panorama && !journey) startStory(true)
}
function partProgress(i) {
  if (!(shipMask() & (1 << i))) return 0
  const start = journey.installed[i]
  if (start == null || journey.still) return 1
  const a = Math.max(0, Math.min(1, (journey.localTime - start) / 1.12))
  return a * a * (3 - 2 * a)
}
const recovery = [
  {
    site: 1,
    title: ['Pilih papan lambung', 'Select hull boards'],
    note: [
      'Cari kayu pinus kering dan ukur papan untuk menutup lubang di lambung.',
      'Find dry pine and measure boards to patch the hull.',
    ],
    proof: [
      'Tiga papan kering sudah kuurutkan dari yang terpendek. Semuanya pas untuk menutup kebocoran lambung.',
      'I sorted three dry planks by length. All fit the damaged hull.',
    ],
  },
  {
    site: 2,
    title: ['Selaraskan kemudi', 'Align the helm'],
    note: [
      'Temukan roda kemudi di sela batu dan sejajarkan penunjuknya dengan utara.',
      'Recover the wheel caught in the rocks and point its marker north.',
    ],
    proof: [
      'Roda kemudi sudah sejajar dengan utara. Porosnya dapat diputar ke kedua arah.',
      'The helm is aligned to north and the shaft turns both ways.',
    ],
  },
  {
    site: 3,
    title: ['Jahit layar yang robek', 'Mend the torn sail'],
    note: [
      'Ikuti jejak kain merah di padang bunga. Jahit kedua sisi sobekan agar layar bisa menahan angin.',
      'Follow the red cloth into the meadow. Stitch both edges of the tear so the sail can catch the wind.',
    ],
    proof: [
      'Lima titik sobekan sudah dijahit rapat. Layar siap dipasang pada tiang.',
      'I stitched all five points of the tear. The sail is ready for the mast.',
    ],
  },
]
function createVoyage(name, members) {
  const v = project(name, 'Sora', members)
  v.lead = 0
  v.voyage = 8
  v.unbriefed = true
  return v
}
function briefing() {
  if (missionIsland()) return leader() ? customOrder('new') : openLedger()
  if (!leader()) return build()
  const jobs = p.tasks.filter((a) => a.core && a.s === 0)
  if (!jobs.length) return build()
  modal(
    t('Bagi tugas kru', 'Crew assignments'),
    <>
      <div className="noteStory">
        {I('Compass', 26)}{' '}
        <div>
          <b>
            {t('Pulau ', '') +
              esc(p.isle) +
              t(' · Pagi pertama', ' Island · First morning')}
          </b>
          <p>
            {t(
              'Kita perlu memperbaiki lambung, kemudi, dan layar supaya bisa pulang.',
              'We need to fix the hull, wheel and sail to get home.',
            )}
          </p>
        </div>
      </div>
      {form(
        'brief',
        <>
          {viewList(
            jobs.map((a) => (
              <>
                <div className="assignPart">
                  <div>
                    {partPic(a.part)}
                    <b>{esc(a.title)}</b>
                  </div>
                  <select
                    defaultValue={a.m}
                    name={'job' + a.part}
                    aria-label={esc(a.title)}
                  >
                    {viewList(
                      p.members.map((m, j) =>
                        j === p.lead ? (
                          ''
                        ) : (
                          <>
                            <option value={j}>{esc(m.name)}</option>
                          </>
                        ),
                      ),
                    )}
                  </select>
                </div>
              </>
            )),
          )}
          <small>
            {t(
              'Ketua meninjau laporan. Pilih anggota untuk setiap tugas, lalu mainkan perannya.',
              'The lead reviews reports. Assign each task, then play as a crew member.',
            )}
          </small>
        </>,
        t('Tetapkan tugas', 'Assign duties'),
      )}
    </>,
  )
}
function briefCrew(v) {
  if (!leader()) return
  for (const a of p.tasks.filter((a) => a.core && a.s === 0)) {
    const m = +v['job' + a.part]
    if (!p.members[m] || m === p.lead) return
    a.m = m
    log(
      ['menugaskan ' + p.members[m].name, 'assigned ' + p.members[m].name],
      a.title,
    )
  }
  p.unbriefed = false
  save()
  render()
  build()
}
function partPic(i) {
  return (
    <>
      <span className={'partPic piece' + i} aria-hidden="true">
        <svg
          viewBox="0 0 48 48"
          width="41"
          height="41"
          stroke="#73411f"
          strokeWidth="1.8"
          strokeLinejoin="round"
          fill="#efaf59"
        >
          {
            [
              <>
                <g transform="rotate(-20 24 24)">
                  <rect x="5" y="13" width="38" height="11" rx="2" />
                  <rect
                    x="5"
                    y="24"
                    width="38"
                    height="11"
                    rx="2"
                    fill="#d98a46"
                  />
                  <path d="M9 18h2m26 0h2M9 30h2m26 0h2" />
                  <path stroke="#c57532" d="M14 17h12m2 3h5" />
                </g>
              </>,
              <>
                <circle cx="24" cy="24" r="15" strokeWidth="4" fill="none" />
                {viewList(
                  Array.from(
                    {
                      length: 8,
                    },
                    (_, j) => (
                      <>
                        <path
                          transform={'rotate(' + j * 45 + ' 24 24)'}
                          d="M24 24V4"
                          strokeWidth="3.7"
                          strokeLinecap="round"
                        />
                      </>
                    ),
                  ),
                )}
                <circle cx="24" cy="24" r="6" fill="#ffc657" />
                <circle cx="24" cy="24" r="2" fill="#157275" />
              </>,
              <>
                <path d="M12 40V4h1v36" />
                <path d="M15 8Q36 17 40 35H15Z" fill="#fffae1" />
                <path d="M16 25h19l2 5H16Z" fill="#e56541" stroke="none" />
                <path d="M12 5H2l10 6" fill="#d94c34" />
                <path d="M6 40h36" />
              </>,
            ][i]
          }
        </svg>
      </span>
    </>
  )
}
const earned = (i) =>
  missionIsland()
    ? required(i) > 0 &&
      ordersFor(i).length >= required(i) &&
      ordersFor(i).every((a) => a.s === 2)
    : p.tasks.some((a) => a.core && a.part === i && a.s === 2)
const cargo = () => parts.filter((_, i) => earned(i)).length
function build() {
  if (missionIsland()) return missionDock()
  const jobs = p.tasks.filter((a) => a.core).sort((a, b) => a.part - b.part)
  const extras = p.tasks.filter((a) => !a.core && a.s !== 2)
  modal(
    <>
      {sailIcon(24)}
      {t('Galangan kapal', 'Shipyard')}
    </>,
    <>
      <div className="dockSketch">
        <div className="spread">
          <b>{t('Komponen siap', 'Parts ready')}</b>
          <b>{cargo()}/3</b>
        </div>
        {progress((cargo() * 100) / 3)}
        <small>
          {readyToSail()
            ? t(
                'Semua misi disetujui. Kapal menunggumu di pantai.',
                'All quests approved. Your boat awaits on the beach.',
              )
            : t(
                'Pilih tugas untuk memainkannya sebagai anggota. Ketua memeriksa hasilnya.',
                'Choose a job to play as its assignee. The lead checks the work.',
              )}
        </small>
      </div>
      {viewList(
        jobs.map((a) =>
          btn(
            'task:' + a.id,
            <>
              {partPic(a.part)}
              <div className="fill">
                <b>{esc(a.title)}</b>
                <small>
                  {esc(p.members[a.m].name)} · {nameOf(a.site)}
                </small>
              </div>
              {a.s === 2 ? I('CircleCheck', 22) : stateTag(a)}
            </>,
            'pick',
          ),
        ),
      )}
      {extras.length ? (
        <>
          <h3>{t('Tugas tambahan', 'Additional duties')}</h3>
          {viewList(
            extras.map((a) =>
              btn(
                'task:' + a.id,
                <>
                  {I('Flag', 16)}
                  <div className="fill">
                    {esc(a.title)}
                    <small>{esc(p.members[a.m].name)}</small>
                  </div>
                  {stateTag(a)}
                </>,
                'pick',
              ),
            ),
          )}
        </>
      ) : (
        ''
      )}
      {readyToSail()
        ? btn(
            'story:outro',
            <>
              {sailIcon(21)}
              {boatLabel()}
            </>,
            'green wide',
          )
        : leader() && jobs.some((a) => a.s === 0)
          ? btn(
              'brief',
              <>
                {I('Users', 18)}
                {t('Bagi tugas kru', 'Crew assignments')}
              </>,
              'soft wide',
            )
          : ''}
      {btn(
        'gear',
        <>
          {I('Hammer', 18)}
          {t('Peralatan pelayaran', 'Sailing equipment')}
        </>,
        'soft wide',
      )}
      {btn(
        'nav:1',
        <>
          {I('ListChecks', 17)}
          {t('Papan misi', 'Quest board')}
        </>,
        'more',
      )}
    </>,
  )
}
function expedition() {
  const post = p.homecoming
  modal(
    <>
      {I('BookOpen', 22)}
      {t('Jurnal pelayaran', 'Ship’s log')}
    </>,
    <>
      <div className="noteStory">
        {sailIcon(30)}
        <div>
          <b>
            {esc(p.name)} · {esc(p.isle)}
          </b>
          <p>
            {post
              ? t(
                  'Kita semua sudah sampai di kota. Masih sempat ikut pesta lentera!',
                  'We’re all back in town, just in time for the lantern festival!',
                )
              : t(
                  'Kapal kita rusak saat badai. Kita harus memperbaikinya supaya bisa pulang sebelum pesta selesai.',
                  'The storm damaged our boat. Let’s fix it so we can get back before the festival ends.',
                )}
          </p>
        </div>
      </div>
      {btn(
        'story:intro',
        <>
          {I('Play', 18)}
          {t('Putar kisah awal', 'Replay departure')}
        </>,
        'pick',
      )}
      {viewList(
        p.tasks
          .filter((a) => a.core && a.s === 2)
          .sort((a, b) => historyOf(a).reviewed - historyOf(b).reviewed)
          .map((a) =>
            btn(
              'logScene:' + a.id,
              <>
                {partPic(a.part)}
                <div className="fill">
                  {esc(a.title)}
                  <small>{esc(p.members[a.m].name)}</small>
                </div>
                {I('Play', 17)}
              </>,
              'pick',
            ),
          ),
      )}
      {btn(
        readyToSail() ? 'story:outro' : 'build',
        <>
          {sailIcon(20)}
          {readyToSail()
            ? boatLabel()
            : t('Buka galangan', 'Open shipyard') +
              ' · ' +
              cargo() +
              '/' +
              sections()}
        </>,
        'green wide',
      )}
      <div className="expBanner">
        <b>{sizeLabel()}</b>
        {progress(p.reach * 2.5)}
        <small>{esc(milestone())}</small>
      </div>
      <small>
        {t(
          'Setiap misi membuka jalur baru. Anggota tambahan menyumbang dua poin jelajah.',
          'Each quest adds a point of exploration. Additional crew members contribute two.',
        )}
      </small>
      {missionIsland()
        ? btn('nav:1', t('Daftar tugas', 'Task list'), 'more')
        : btn(
            'gear',
            <>
              {I('Hammer', 17)}
              {t('Peralatan pelayaran', 'Sailing equipment')}
            </>,
            'more',
          )}
    </>,
  )
}

// New crews start with an empty logbook. Preserve earlier journeys.
const missionIsland = () => [7, 8].includes(p?.voyage)
// The lead reviews work. One repair unit per teammate, shared across
// hull, sail and helm. Keep earlier voyages on their original three parts.
function damagePlan(n) {
  const counts = [0, 0, 0]
  for (let j = 0; j < n; j++) counts[[0, 2, 1][j % 3]]++
  return counts
}
const plan = () =>
  p?.voyage === 8 ? damagePlan(p.members.length - 1) : [1, 1, 1]
const required = (i) => plan()[i]
const neededParts = () => [0, 1, 2].filter((i) => required(i) > 0)
const sections = () => neededParts().length
const intactMask = () =>
  [0, 1, 2].reduce((mask, i) => (required(i) ? mask : mask | (1 << i)), 0)
const materialTarget = (i) => Math.max(required(i), ordersFor(i).length)
const shortage = (i) => Math.max(0, required(i) - ordersFor(i).length)
const issueSummary = () =>
  neededParts()
    .map((i) => component(i) + (required(i) > 1 ? ' × ' + required(i) : ''))
    .join(' · ')
function stormReport() {
  if (!required(2))
    return t(
      'Aman. Cuma bagian bawah kapal yang bocor.',
      'We’re okay. We just need to fix a leak in the hull.',
    )
  if (!required(1))
    return t(
      'Aman. Kapalnya bocor dan layarnya sobek.',
      'We’re okay. The boat is leaking and the sail is torn.',
    )
  return t(
    'Aman, tapi kapalnya bocor, layarnya sobek, dan kemudinya rusak.',
    'We’re okay, but the boat leaks, the sail is torn and the wheel is broken.',
  )
}
const material = (i) =>
  tr(
    [
      ['Papan kayu', 'Timber'],
      ['Poros besi', 'Iron shaft'],
      ['Kain kanvas', 'Canvas'],
    ][i],
  )
const component = (i) => tr(parts[i])
const rewardText = (i) => material(i) + ' → ' + component(i)
function missionDock() {
  modal(
    <>
      {sailIcon()}
      {t('Galangan kapal', 'Shipyard')}
    </>,
    <>
      <div className="dockSketch">
        <div className="spread">
          <b>{t('Bagian siap', 'Ready parts')}</b>
          <b>
            {cargo()}/{sections()}
          </b>
        </div>
        {progress((cargo() * 100) / sections())}
        <small>
          {issueSummary() +
            '. ' +
            t(
              'Satu persetujuan memberi satu bahan. Rakit bagian yang rusak setelah semua bahan dan tugas selesai.',
              'One approval earns one material. Fit damaged parts once all materials and jobs are complete.',
            )}
        </small>
      </div>
      {viewList(
        neededParts().map((i) => {
          const jobs = ordersFor(i),
            ok = jobs.filter((a) => a.s === 2).length
          return btn(
            shortage(i) && leader() ? 'assignPart:' + i : 'partList:' + i,
            <>
              {partPic(i)}
              <div className="fill">
                <b>{rewardText(i)}</b>
                <small>
                  {jobs.length
                    ? ok +
                      '/' +
                      materialTarget(i) +
                      t(' bahan terkumpul', ' materials collected') +
                      (shortage(i)
                        ? ' · ' + t('Bagi tugas', 'Assign work')
                        : '')
                    : leader()
                      ? t('Bagi tugas', 'Assign work')
                      : t('Menunggu tugas', 'Unassigned')}
                </small>
              </div>
              {I(earned(i) ? 'CircleCheck' : 'ChevronRight', 18)}
            </>,
            'pick',
          )
        }),
      )}
      {readyToSail()
        ? btn(
            'story:outro',
            <>
              {sailIcon(19)}
              {boatLabel()}
            </>,
            'green wide',
          )
        : btn(
            'nav:1',
            <>
              {I('ListChecks')}
              {t('Daftar tugas', 'Task list')}
            </>,
            'green wide',
          )}
      {leader()
        ? btn(
            'task:new',
            <>
              {I('Plus', 16)}
              {t('Bagi tugas', 'Assign work')}
            </>,
            'more',
          )
        : ''}
    </>,
  )
}
function partJobs(i) {
  modal(
    component(i),
    <>
      <div className="partInfo">
        {partPic(i)}
        {rewardText(i)}
      </div>
      {viewList(
        ordersFor(i)
          .sort(urgencyOrder)
          .map((a) => quest(a)),
      ) || empty()}
      {leader()
        ? btn(
            'assignPart:' + i,
            <>
              {I('Plus', 17)}
              {t('Bagi tugas', 'Assign work')}
            </>,
            'green wide',
          )
        : ''}
      {btn('build', t('Kembali ke galangan', 'Back to shipyard'), 'more')}
    </>,
  )
}
