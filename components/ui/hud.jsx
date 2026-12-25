let future = 0,
  placing = null,
  preview = null,
  collapsed = false
const art = (i, size = 34) => (
  <>
    <i
      className="art"
      style={{
        width: size + 'px',
        backgroundPosition:
          ((i % 4) * 100) / 3 + '% ' + (Math.floor(i / 4) * 100) / 3 + '%',
      }}
    />
  </>
)
function render() {
  p = panorama || db.projects[db.idx]
  me = p.members[p.active]
  migrate()
  total = p.tasks.length
  done = p.tasks.filter((a) => a.s === 2).length
  percent = total ? Math.floor((100 * done) / total) : 0
  level = 1 + Math.floor(percent / 20)
  document.documentElement.lang = t('id', 'en')
  $('#land').setAttribute(
    'aria-label',
    t(
      'Pulau 3D. Gerak dengan panah, interaksi dengan E.',
      '3D island. Move with arrows and interact with E.',
    ),
  )
  document.title = 'Bloomora • ' + p.isle
  document.body.className = page ? 'overlay' : ''
  BloomoraUI.show('island', page ? null : <IslandHUD />)
  main.hidden = !page
  BloomoraUI.show('workspace', page ? <Workspace page={page} /> : null)
  World.sync()
  syncDemoGuide()
}
function Workspace({ page }) {
  const Panel = [null, TaskBoard, CrewRoster, CrewActivity][page]
  return (
    <div className="sheet">
      <div className="pageHeading">
        <div>
          {projectButton()}
          <h1 tabIndex="-1">{tabs()[page]}</h1>
        </div>
        <div className="row">
          {page === 1
            ? leader()
              ? btn(
                  'task:new',
                  <>
                    {I('Plus', 17)}
                    {t('Bagi tugas', 'Assign work')}
                  </>,
                  'green',
                )
              : btn(
                  'profile',
                  <>
                    {I('Crown', 17)}
                    {t('Ganti peran', 'Switch role')}
                  </>,
                  'soft',
                )
            : page === 2 && leader()
              ? btn(
                  'member:new',
                  <>
                    {I('UserPlus')}
                    {t('Undang teman', 'Invite friends')}
                  </>,
                  'green',
                )
              : btn(
                  'profile',
                  <>
                    {ava(me, 34)}
                    {esc(me.name)}
                  </>,
                  'soft',
                )}
          {icon('nav:0', 'X', t('Kembali ke pulau', 'Back to island'))}
        </div>
      </div>
      <Panel />
    </div>
  )
}
const mainMission = () =>
  p.tasks
    .filter((a) => a.m === p.active && ![2, 3].includes(a.s))
    .sort((a, b) => byDeadline(a, b))[0]
function IslandHUD() {
  if (panorama)
    return (
      <>
        <div className="hud panorama">
          <div className="panel placing">
            {I('Map', 20)}{' '}
            <b>{t('Peralatan pelayaran', 'Sailing equipment')}</b>
            {btn('story:exit', t('Kembali', 'Return'), 'green')}
          </div>
          <div className="camera panel">
            {icon('camera:left', 'RotateCcw', t('Putar kiri', 'Rotate left'))}
            {icon('camera:out', 'Minus', 'Zoom out')}
            {icon('camera:home', 'LocateFixed', t('Pusatkan', 'Center'))}
            {icon('camera:in', 'Plus', 'Zoom in')}
            {icon('camera:right', 'RotateCw', t('Putar kanan', 'Rotate right'))}
          </div>
        </div>
      </>
    )
  let a = mainMission(),
    n = myReviews().length,
    lv = 1 + Math.floor(me.xp / 100)
  const t1 = t('Pulau ', '') + p.isle + t('', ' Island')
  const actions = missionIsland()
    ? [
        ['nav:1', 4, t('Tugas', 'Tasks')],
        ['build', 5, t('Galangan', 'Shipyard')],
        ['shop', 6, t('Dekor', 'Decor')],
        ['nav:2', 10, t('Tim', 'Team')],
        ['review', 9, t('Laporan', 'Reports')],
        ['meetGo', 11, t('Suara', 'Voice')],
      ]
    : [
        ['nav:1', 4, t('Misi', 'Quests')],
        ['build', 5, t('Galangan', 'Shipyard')],
        ['shop', 6, t('Dekor', 'Decor')],
        ['nav:2', 10, t('Tim', 'Team')],
        ['review', 9, t('Laporan', 'Reports')],
        ['play', 11, t('Main', 'Play')],
      ]
  let tracker =
    leader() && !(missionIsland() && a) ? (
      <>
        {btn(
          'review',
          <>
            <b>
              {n}
              {t(' laporan masuk', ' incoming reports')} {I('ChevronRight', 15)}
            </b>
          </>,
          'trackTask',
        )}
        {btn(
          'task:new',
          <>
            {I('Plus', 17)}
            {t('Bagi tugas', 'Assign work')}
          </>,
          'green wide',
        )}
      </>
    ) : a ? (
      <>
        {btn(
          'task:' + a.id,
          <>
            <b>{esc(a.title)}</b>
            <small>
              {I('MapPin', 15)} {nameOf(a.site)} ·{' '}
              <span className={late(a) ? 'red' : ''}>
                {late(a) ? t('Terlambat', 'Late') : dueLabel(a)}
              </span>
            </small>
          </>,
          'trackTask',
        )}
        {btn(
          here(a.site) ? 'task:' + a.id : 'visit:' + a.site + ':' + a.id,
          <>
            {I('Navigation', 17)}
            {here(a.site)
              ? t('Buka misi', 'Open quest')
              : t('Ke lokasi', 'Go to quest')}
          </>,
          'green wide',
        )}
      </>
    ) : (
      btn(
        'mine',
        p.tasks.some((a) => a.m === p.active && a.s === 3)
          ? t('Menunggu penilaian', 'Waiting for review')
          : t('Tidak ada misi aktif', 'No active quests'),
        'trackTask',
      )
    )
  if (leader() && !pending().length && p.voyage === 6 && !p.homecoming) {
    tracker = (
      <>
        {btn(
          'build',
          <>
            <b>
              {cargo()}/3 {t('bagian siap', 'parts ready')}
            </b>
            {progress((cargo() / 3) * 100)}
          </>,
          'trackTask',
        )}
        {btn(
          'build',
          <>
            {sailIcon(18)}
            {t('Lihat tugas', 'View duties')}
          </>,
          'green wide',
        )}
      </>
    )
  }
  if (missionIsland() && leader() && !a) {
    tracker = (
      <>
        {btn(
          'nav:1',
          <>
            <b>
              {done}/{total} {t('tugas selesai', 'tasks done')}
            </b>
            {progress(percent)}
          </>,
          'trackTask',
        )}
        {btn(
          n ? 'review' : 'task:new',
          n ? (
            <>
              {I('FileText', 16)}
              {n}
              {t(' perlu ditinjau', ' to review')}
            </>
          ) : (
            <>
              {I('Plus', 17)}
              {t('Bagi tugas', 'Assign work')}
            </>
          ),
          'green wide',
        )}
      </>
    )
  }
  if (missionIsland() && n && (!leader() || a))
    tracker = (
      <>
        {a ? btn('task:' + a.id, <b>{esc(a.title)}</b>, 'trackTask') : null}
        {btn(
          'review',
          <>
            {I('FileText', 16)}
            {n}
            {t(' perlu ditinjau', ' to review')}
          </>,
          'green wide',
        )}
      </>
    )
  const docked = readyToSail() && !p.homecoming
  if (missionIsland() && p.homecoming)
    tracker = btn(
      'story:menu',
      <>
        {I('BookOpen', 18)}
        {t('Jurnal pelayaran', 'Ship’s log')}
      </>,
      'green wide',
    )
  if (docked)
    tracker = btn(
      'story:outro',
      <>
        {I(shipReady() ? 'Navigation' : 'Hammer', 18)}
        {boatLabel()}
      </>,
      'green wide',
    )
  return (
    <>
      <div className="hud">
        <div
          className={
            'markers ' +
            (lots.length > 5 ? 'expanded' : '') +
            ' ' +
            (lots.length > 10 ? 'dense' : '')
          }
        >
          {viewList(
            lots.map((l, i) => {
              if (missionIsland()) return mapPin(i)
              let mine = a?.site === i,
                bad = damage(i)
              return (
                <>
                  <button
                    title={nameOf(i)}
                    className={
                      'mark ' +
                      (i >= 5 ? 'outer' : '') +
                      ' ' +
                      (mine ? 'target' : '') +
                      ' ' +
                      (bad ? 'broken' : '')
                    }
                    data-do={'visit:' + i}
                    data-plot={i}
                    aria-label={nameOf(i)}
                  >
                    {mine ? (
                      <>
                        <i>!</i>
                      </>
                    ) : bad ? (
                      I('TriangleAlert', 14)
                    ) : !p.built[i] ? (
                      I(
                        l.icon ||
                          ['Flame', 'TreePine', 'Gem', 'Flower', 'Waves'][i],
                        15,
                      )
                    ) : (
                      I(
                        l.icon ||
                          ['Landmark', 'Wind', 'Hammer', 'Sprout', 'Store'][i],
                        15,
                      )
                    )}
                    <span>{nameOf(i)}</span>
                  </button>
                </>
              )
            }),
          )}
          <div data-plot="-1" className="pointer" />
        </div>
        {future ? (
          <>
            <div className="panel placing">
              <b>
                {t('Simulasi', 'Preview')} +{future} {t('hari', 'days')}
              </b>{' '}
              {btn('exitFuture', t('Kembali', 'Return'), 'green')}
            </div>
          </>
        ) : placing !== null ? (
          <>
            <div className="panel placing">
              <b>{tr(goodies[placing].slice(4))}</b> ·{' '}
              {t(
                'Ketuk lahan atau gunakan panah + Enter',
                'Tap land or use arrows + Enter',
              )}{' '}
              {icon('cancelPlace', 'X', t('Batal', 'Cancel'))}
            </div>
          </>
        ) : (
          <>
            {btn(
              'profile',
              <>
                {ava(me, 58)}
                <div>
                  <div className="row">
                    <strong>{esc(me.name)}</strong>
                    {I('ChevronDown', 15)}
                  </div>
                  <small>
                    {role(p.active)} · Lv. {lv}
                  </small>
                  {progress(me.xp % 100)}
                </div>
              </>,
              'panel user',
            )}
            {btn(
              'projects',
              <>
                <strong>
                  {esc(t1)} {I('ChevronDown', 18)}
                </strong>
                <small>
                  <span>{esc(p.name)}</span> ·{' '}
                  {missionIsland()
                    ? t('Kapal ', 'Ship ') + cargo() + '/' + sections()
                    : percent + '%'}
                </small>
              </>,
              'panel title',
            )}
            <div className="bank">
              {missionIsland() ? (
                <>
                  {btn(
                    'nav:1',
                    <>
                      {I('ListChecks', 18)}
                      {done}/{total}
                    </>,
                    'panel stock',
                    t('Tugas selesai', 'Completed tasks'),
                  )}
                  {btn(
                    'shop',
                    amt(0, me.gold),
                    'panel stock',
                    t('Koin pribadi', 'Personal coins'),
                  )}
                  {btn(
                    'alerts',
                    <>
                      {I('Bell', 19)}
                      <AlertCount />
                    </>,
                    'panel stock clockMenu',
                    t('Pengingat', 'Reminders'),
                  )}
                </>
              ) : (
                <>
                  {btn(
                    'build',
                    <>
                      {amt(1, p.wood)}
                      <u />
                      {amt(2, p.rock)}
                    </>,
                    'panel stock',
                    t('Bahan tim', 'Team materials'),
                  )}
                  {btn(
                    'shop',
                    amt(0, me.gold),
                    'panel stock',
                    t('Koin pribadi', 'Personal coins'),
                  )}
                </>
              )}
              {icon(
                'settings',
                'Settings',
                t('Pengaturan', 'Settings'),
                'panel cog',
              )}
            </div>
            {councilHUD()}
            <div className={'panel tracker ' + (collapsed ? 'mini' : '')}>
              {btn(
                'collapse',
                <>
                  {I(docked ? 'Wind' : leader() ? 'Crown' : 'Flag', 17)}
                  {docked
                    ? t('Waktunya pulang', 'Time to go home')
                    : leader()
                      ? t('Ketua Tim', 'Team Lead')
                      : a?.s === 4
                        ? t('Perlu revisi', 'Needs revision')
                        : t('Misi Aktif', 'Active Quest')}
                  {I(collapsed ? 'Plus' : 'Minus', 17)}
                </>,
                'fold',
              )}
              {collapsed ? '' : tracker}
            </div>
            <div className="dock panel">
              {viewList(
                actions.map(([act, i, label]) =>
                  btn(
                    act,
                    <>
                      {act === 'meetGo' ? I('Radio', 32) : art(i, 42)}
                      <span>{label}</span>
                      {act === 'review' && n ? (
                        <>
                          <i>{n}</i>
                        </>
                      ) : (
                        ''
                      )}
                    </>,
                    'slot',
                  ),
                ),
              )}
            </div>
            <div className="toolsLeft">
              {icon('guide', 'CircleHelp', t('Panduan', 'Guide'), 'panel cog')}
              {icon(
                'audio',
                db.mute ? 'VolumeX' : 'Volume2',
                db.mute
                  ? t('Nyalakan audio game', 'Unmute game audio')
                  : t('Matikan audio game', 'Mute game audio'),
                'panel cog',
              )}
              {btn(
                'language',
                t('ID', 'EN'),
                'panel cog',
                t('Switch to English', 'Ganti ke Indonesia'),
              )}
            </div>
          </>
        )}
        <div id="stick">
          <i />
        </div>
        <div className="camera panel">
          {viewList(
            [
              ['left', 'RotateCcw', t('Putar kiri', 'Rotate left')],
              ['out', 'Minus', 'Zoom out'],
              ['home', 'LocateFixed', t('Pusatkan', 'Center')],
              ['in', 'Plus', 'Zoom in'],
              ['right', 'RotateCw', t('Putar kanan', 'Rotate right')],
            ].map(([k, i, title]) => icon('camera:' + k, i, title)),
          )}
        </div>
      </div>
    </>
  )
}
