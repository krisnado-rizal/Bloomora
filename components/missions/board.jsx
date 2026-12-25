const pending = () => p.tasks.filter((a) => a.s === 3)
function stateTag(a) {
  return (
    <>
      <span className={'tag s' + a.s}>{statuses()[a.s]}</span>
    </>
  )
}
function quest(a, card = false) {
  const m = p.members[a.m],
    d = late(a)
  return (
    <>
      <article
        draggable={card && a.s !== 2}
        data-key={a.id}
        className={card ? 'card' : 'linequest'}
      >
        {btn(
          'task:' + a.id,
          <>
            <div className="spread">
              {stateTag(a)}
              <span className={'rank r' + a.r}>
                {I('Flag', 12)} {ranks()[a.r]}
              </span>
            </div>
            <strong>{esc(a.title)}</strong>
            <div className="meta">
              {I('MapPin', 14)} {nameOf(a.site)} · {a.h} {t('jam', 'h')}
            </div>
            <div className="spread">
              <span className="row">
                {ava(m, 27)} {esc(m.name)}
              </span>
              <small className={d ? 'red' : ''}>
                {I('CalendarDays', 14)} <DueDate task={a} />
              </small>
            </div>
          </>,
          'qbtn',
        )}
      </article>
    </>
  )
}
function TaskBoard() {
  if (missionIsland()) return <MissionBoard />
  return (
    <>
      {boardStats()}
      <div className="toolsWrap">
        {btn(
          'build',
          <>
            {sailIcon(17)}
            {t('Galangan', 'Shipyard')}
          </>,
          'soft',
        )}
        {tools()}
        {btn(
          'review',
          <>
            {I('FileText', 17)}
            {t('Laporan', 'Reports')} ({pending().length})
          </>,
          'soft',
        )}
      </div>
      <div id="results" className="columns">
        <BloomoraUI.Region name="results">{columns()}</BloomoraUI.Region>
      </div>
    </>
  )
}
function columns() {
  return viewList(
    [0, 1, 3, 2].map((i) => {
      let list = p.tasks.filter(
        (a) =>
          (a.s === i || (i === 1 && a.s === 4)) &&
          matches(a.m, a.title) &&
          (!missionIsland() || matchStatus(a)),
      )
      return (
        <>
          <div className={'column c' + i} data-column={i}>
            <h3>
              <i />
              {statuses()[i]} <small>{list.length}</small>
            </h3>
            {viewList(list.map((a) => quest(a, true))) || empty()}
          </div>
        </>
      )
    }),
  )
}
function attemptMove(a, s) {
  if (s === 2) {
    detail(a)
    return
  }
  if ((leader() && !missionIsland()) || a.s > 1 || a.m !== p.active) {
    detail(a)
    return
  }
  if (s === 3) {
    if (a.s === 1 && here(a.site)) reportForm(a)
    else detail(a)
    return
  }
  if (s === 1 && !here(a.site)) return World.visit(a.site, a.id)
  if (s === 1 || s === 0) {
    a.s = s
    log(s ? ['memulai', 'started'] : ['menunda', 'paused'], a.title)
    render()
  }
}
function playAs(a) {
  if (!a || [2, 3].includes(a.s) || (a.m === p.lead && !missionIsland())) return
  p.active = a.m
  save()
  go(0)
  if (missionIsland()) return arrivalFor(a)
  if (here(a.site)) detail(a)
  else World.visit(a.site, a.id)
}
let ledgerFilter = 'all',
  ledgerView = 'list'
function shipStrip() {
  return (
    <>
      <div
        className="shipStrip"
        style={{
          '--sections': sections(),
        }}
      >
        {viewList(
          neededParts().map((i) => {
            const assigned = ordersFor(i),
              count = assigned.filter((a) => a.s === 2).length
            const label = shortage(i)
              ? leader()
                ? t('Bagi tugas', 'Assign task') +
                  (shortage(i) > 1 ? ' × ' + shortage(i) : '')
                : t('Belum dibagi', 'Unassigned')
              : earned(i)
                ? t('Siap', 'Ready')
                : count +
                  '/' +
                  assigned.length +
                  ' ' +
                  t('disetujui', 'approved')
            return btn(
              shortage(i) && leader() ? 'assignPart:' + i : 'partList:' + i,
              <>
                {partPic(i)}
                <span>
                  <b>{component(i)}</b>
                  <small>{label}</small>
                </span>
                {count && earned(i) ? I('CircleCheck', 17) : ''}
              </>,
              'shipBox' + (earned(i) && count ? ' doneBox' : ''),
            )
          }),
        )}
      </div>
    </>
  )
}
function MissionBoard() {
  const missing = missingParts()
  const next = myReviews().length
    ? t(
        'Periksa laporan yang ditandai Ditinjau.',
        'Check submissions marked In review.',
      )
    : leader()
      ? t(
          'Pilih Kerjakan untuk tugasmu atau Main sebagai untuk tugas anggota.',
          'Select Start for your task or Play as for a teammate’s task.',
        )
      : t(
          'Pilih tugasmu untuk pergi ke lokasi.',
          'Select your task to walk to its location.',
        )
  return (
    <>
      <div className="ledgerTop">
        <div className="shipIntro">
          {sailIcon(29)}
          <div>
            <b>
              {t('Progres kapal', 'Ship progress')} · {cargo()}/{sections()}
            </b>
            <small>
              {p.homecoming
                ? t('Kru sudah kembali ke kota.', 'The crew is home.')
                : readyToSail()
                  ? t(
                      'Seluruh tugas disetujui. Kapal siap dirakit.',
                      'All work approved. Ready to assemble.',
                    )
                  : missing.length
                    ? (leader()
                        ? t('Bagi tugas untuk ', 'Assign work for ')
                        : t(
                            'Menunggu tugas untuk ',
                            'Waiting for assignments for ',
                          )) +
                      missing
                        .map(
                          (i) =>
                            component(i) +
                            (shortage(i) > 1 ? ' × ' + shortage(i) : ''),
                        )
                        .join(', ') +
                      '.'
                    : next}
            </small>
          </div>
        </div>
        {shipStrip()}
      </div>
      <div className="ledgerNav">
        <div className="switchList">
          {
            <>
              {btn(
                'listMode:list',
                <>
                  {I('ListChecks', 17)}
                  {t('Daftar', 'List')}
                </>,
                ledgerView === 'list' ? 'active' : '',
              )}
              {btn(
                'listMode:cards',
                <>
                  {I('Columns3', 16)}
                  {t('Papan', 'Board')}
                </>,
                ledgerView === 'cards' ? 'active' : '',
              )}
            </>
          }
        </div>
        {tools()}
        <select
          defaultValue={ledgerFilter}
          id="statusFilter"
          aria-label={t('Filter tugas', 'Filter work')}
        >
          {viewList(
            [
              ['all', t('Semua status', 'All statuses')],
              ['urgent', t('Segera & terlambat', 'Due soon & overdue')],
              ...statuses().map((s, i) => [String(i), s]),
            ].map(([v, s]) => (
              <>
                <option value={v}>{s}</option>
              </>
            )),
          )}
        </select>
      </div>
      <div className="ledgerSub">
        <b>
          {done}/{total} {t('tugas selesai', 'tasks complete')}
        </b>
        {btn(
          readyToSail() ? 'story:outro' : 'build',
          <>
            {sailIcon(17)}
            {readyToSail() ? boatLabel() : t('Galangan', 'Shipyard')}
          </>,
          'soft',
        )}
      </div>
      <div
        id="results"
        className={ledgerView === 'cards' ? 'columns' : 'taskList'}
      >
        <BloomoraUI.Region name="results">{ledgerResults()}</BloomoraUI.Region>
      </div>
    </>
  )
}
const matchStatus = (a) =>
  ledgerFilter === 'all' ||
  (ledgerFilter === 'urgent'
    ? unresolved(a) && deadline(a) - Date.now() <= 3600000
    : String(a.s) === ledgerFilter)
function urgencyOrder(a, b) {
  const priority = (x) => (x.s === 2 ? 2 : x.s === 3 ? 1 : 0)
  return priority(a) - priority(b) || byDeadline(a, b)
}
function ledgerResults() {
  if (!missionIsland() || ledgerView === 'cards') return columns()
  const tasks = p.tasks
    .filter((a) => matches(a.m, a.title) && matchStatus(a))
    .sort(urgencyOrder)
  return (
    viewList(tasks.map((task) => <TaskRow key={task.id} a={task} />)) ||
    empty(
      !p.tasks.length
        ? t(
            'Belum ada tugas. Pilih bahan kapal di atas untuk memulai.',
            'No work yet. Pick a ship material above to start.',
          )
        : t('Tidak ada tugas yang cocok.', 'No matching tasks.'),
    )
  )
}
function TaskRow({ a }) {
  const now = useMissionClock()
  const m = p.members[a.m]
  const act =
    a.s === 3
      ? canReview(a)
        ? 'task:'
        : 'asReviewer:'
      : a.s === 2
        ? 'task:'
        : a.m === p.active
          ? 'startJob:'
          : 'playAs:'
  const label =
    a.s === 3
      ? canReview(a)
        ? t('Tinjau', 'Review')
        : t('Tinjau sebagai ', 'Review as ') + reviewerName(a)
      : a.s === 2
        ? t('Lihat hasil', 'View result')
        : a.m !== p.active
          ? t('Main sebagai ', 'Play as ') + esc(m.name)
          : a.s === 4
            ? t('Perbaiki', 'Revise')
            : a.s === 1
              ? t('Kirim hasil', 'Report')
              : t('Kerjakan', 'Start')
  return (
    <>
      <article className={'listRow ' + clockClass(a, now)}>
        {btn(
          'task:' + a.id,
          <>
            {ava(m, 43)}
            <span className="taskName">
              <b>{esc(a.title)}</b>
              <small>
                {esc(m.name)} · {rewardText(a.part)}
              </small>
            </span>
          </>,
          'jobName',
        )}
        <div className="jobDate">
          <span>
            {I('CalendarClock', 15)} <DueDate task={a} />
          </span>
          <Countdown task={a} />
        </div>
        <div>{stateTag(a)}</div>
        <div className="jobDo">
          {
            <>
              {btn(act + a.id, label, a.s === 2 ? 'soft' : 'green')}
              {icon(
                'task:' + a.id,
                'ChevronRight',
                t('Detail ', 'Details ') + tr(a.title),
                'openJob',
              )}
            </>
          }
        </div>
      </article>
    </>
  )
}
function refreshList() {
  const region = $('#results')
  if (!region || page !== 1) return
  region.className = ledgerView === 'cards' ? 'columns' : 'taskList'
  BloomoraUI.show('results', ledgerResults())
}
