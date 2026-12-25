// The harbour is a real empty start state. No sample projects are inserted.
let portOpen = false
const sailIcon = (size = 24) => (
  <>
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d="M15 21V3l12 16H15M11 9l-8 10h8zM3 22h26l-5 6H9z" />
      <path d="M1 30q4-2 8 0t8 0t8 0t6 0" />
    </svg>
  </>
)
function portAction(k, b) {
  readDraft()
  if (k === 'resume') {
    modal(
      t('Perjalanan tersimpan', 'Saved journeys'),
      <>
        {viewList(
          db.projects
            .map((v, i) =>
              btn(
                'port:load:' + i,
                <>
                  {ava(v.members[v.lead || 0], 38)}
                  <div className="fill">
                    <b>{esc(v.name)}</b>
                    <small>
                      {esc(v.isle)} · {v.tasks.filter((a) => a.s === 2).length}/
                      {v.tasks.length} {t('misi', 'quests')}
                    </small>
                  </div>
                  {I(v.homecoming ? 'Award' : 'Compass', 19)}
                </>,
                'pick',
              ),
            )
            .reverse(),
        )}
        {btn(
          'port:import',
          <>
            {I('Upload', 17)}
            {t('Impor cadangan (JSON)', 'Import backup (JSON)')}
          </>,
          'more',
        )}
      </>,
    )
    return
  }
  if (k === 'load') return embark(+b)
  return roomAction(k, b)
}
function embark(index, newTrip = false) {
  if (!db.projects[index]) return
  db.idx = index
  p = db.projects[index]
  $('#opening')?.pause()
  portOpen = false
  port.hidden = true
  BloomoraUI.show('port', '')
  save()
  go(0)
  if (newTrip) {
    log(['membentuk kru', 'formed crew'], p.name)
    startStory()
  } else if (
    p.unbriefed &&
    leader() &&
    (missionIsland() || p.tasks.some((a) => a.core && a.s === 0))
  )
    briefing()
}
let draft
const port = $('#port')
function openPort() {
  closeModal()
  clearWarning()
  portOpen = true
  document.body.className = 'harbour'
  port.hidden = false
  draft = {
    stage: 'title',
    name: '',
    av: nextAvatar(),
    paused: stillMode() || db.eco,
  }
  BloomoraUI.show(
    'port',
    <>
      <video
        id="opening"
        loop
        muted
        playsInline
        poster="assets/images/harbor.webp"
        aria-hidden="true"
        preload={draft.paused ? 'none' : 'auto'}
        src="assets/video/voyage.mp4"
      />
      <div className="portTools">
        <BloomoraUI.Region name="portTools"></BloomoraUI.Region>
      </div>
      <div className="manifest">
        <BloomoraUI.Region name="manifest"></BloomoraUI.Region>
      </div>
    </>,
  )
  drawPort()
  syncMovie()
}
function syncMovie() {
  let movie = $('#opening')
  if (!movie) return
  if (draft.paused || document.hidden) movie.pause()
  else
    movie.play().catch(() => {
      if (portOpen && movie.isConnected && !document.hidden && movie.paused) {
        draft.paused = true
        portControls()
      }
    })
}
function portControls() {
  port.toggleAttribute('data-still', draft.paused)
  BloomoraUI.show(
    'portTools',
    <>
      {icon(
        'port:movie',
        draft.paused ? 'Play' : 'Pause',
        draft.paused
          ? t('Putar video', 'Play video')
          : t('Jeda video', 'Pause video'),
        'portRound',
      )}
      {btn(
        'port:language',
        <>
          {I('Globe', 18)}
          {t('ID', 'EN')}
        </>,
        'portRound',
        t('Ganti ke Inggris', 'Switch to Indonesian'),
      )}
      {icon(
        'port:sound',
        db.mute ? 'VolumeX' : 'Volume2',
        db.mute
          ? t('Nyalakan suara', 'Sound on')
          : t('Matikan suara', 'Sound off'),
        'portRound',
      )}
    </>,
  )
}
const savedTrips = () =>
  db.projects.length
    ? btn(
        'port:resume',
        <>
          {I('BookOpen', 18)}
          {t('Lanjutkan perjalanan', 'Continue journey')}
        </>,
        'resumeCrew',
      )
    : ''
function drawPort() {
  document.documentElement.lang = t('id', 'en')
  document.title = t('Bloomora · Layar Pulang', 'Bloomora · Homeward Bound')
  port.className = 'at-' + draft.stage
  portControls()
  const logo = (
    <>
      <div className="masthead">
        <h1>Bloomora</h1>
        <div className="pennon">{t('Layar Pulang', 'Homeward Bound')}</div>
      </div>
    </>
  )
  if (draft.stage === 'title') {
    BloomoraUI.show(
      'manifest',
      <>
        <HarborLagoon />
        {logo}
        <div className="titleActions">
          {btn(
            'port:friends',
            <>
              {sailIcon(25)}
              {dockRoom(net.current)
                ? t('Lanjut ke ruang', 'Return to room')
                : t('Petualangan baru', 'New adventure')}
            </>,
            'castOff',
          )}
          {savedTrips()}
          {btn(
            'port:demo',
            <>
              {I('Play', 18)}
              {t('Mode demo terpandu', 'Guided demo mode')}
            </>,
            'demoLaunch',
          )}
          <div className="portLinks">
            {net.current
              ? btn(
                  'social:people',
                  <>
                    {I('Users', 18)}
                    {t('Teman', 'Friends')}
                    {mailBadge(net.current)}
                  </>,
                  'portHelp',
                )
              : ''}
            {btn(
              'port:help',
              <>
                {I('CircleHelp', 19)}
                {t('Cara bermain', 'How to play')}
              </>,
              'portHelp',
            )}
          </div>
        </div>
      </>,
    )
    syncDemoGuide()
    return
  }
  BloomoraUI.show(
    'manifest',
    <>
      <div className="paperChart book">
        <i className="tack left" />
        <i className="tack right" />
        <CrewHub />
      </div>
    </>,
  )
  syncDemoGuide()
}
function readDraft() {
  const el = port.querySelector('[name="playerName"]')
  if (el) draft.name = el.value
}
function crewPreview(n) {
  const counts = damagePlan(n)
  return (
    <>
      <b>
        {n + 1} {t('kru', 'crew')} · {n}{' '}
        {t('tugas minimal', n === 1 ? 'task minimum' : 'tasks minimum')}
      </b>
      <small>
        {t('Bagian rusak · ', 'Damage · ')}
        {counts
          .map((qty, i) =>
            qty
              ? component(i).toLowerCase() + (qty > 1 ? ' × ' + qty : '')
              : '',
          )
          .filter(Boolean)
          .join(' · ')}
      </small>
    </>
  )
}
function validation(el, msg) {
  el.setCustomValidity(msg)
  el.reportValidity()
  return false
}
function showHelp() {
  const tips = db.en
    ? [
        'Find a player and send a friend request. Select “Open as” to accept as the other player.',
        'Invite friends to your room. Once they join, set sail and assign real tasks.',
        'Play as the assignee, submit a report and complete a short challenge.',
        'The lead reviews crew reports. A chosen member reviews the lead’s own work. Collect materials, rebuild and sail home.',
      ]
    : [
        'Cari pemain dan kirim permintaan. Pilih “Buka sebagai” untuk menjawab dari profil penerima.',
        'Undang teman ke ruang. Setelah mereka bergabung, berlayar dan bagikan tugas.',
        'Main sebagai anggota, tulis laporan, lalu tuntaskan tantangan singkat.',
        'Ketua meninjau laporan anggota. Jika ketua ikut bertugas, anggota yang ditunjuk menilai laporannya. Kumpulkan bahan lalu rakit kapal untuk pulang.',
      ]
  modal(
    t('Cara bermain', 'How to play'),
    <>
      <ol className="howTo">
        {viewList(
          tips.map((s) => (
            <>
              <li>{s}</li>
            </>
          )),
        )}
      </ol>
      <p>
        {t(
          'Main bergantian di satu browser. Musik mulai setelah interaksi pertama.',
          'Take turns in one browser. Music starts on your first interaction.',
        )}
      </p>
      {btn(
        'port:friends',
        t('Petualangan baru', 'New adventure'),
        'green wide',
      )}
    </>,
  )
}
function roomAction(k, b) {
  if (k === 'help') return showHelp()
  if (k === 'demo') return startGuidedDemo()
  if (k === 'import') return importBackupModal()
  if (k === 'sound' || k === 'language' || k === 'movie') {
    if (k === 'sound') {
      db.mute = !db.mute
      syncAudio()
    }
    if (k === 'movie') {
      draft.paused = !draft.paused
      syncMovie()
    }
    if (k === 'language') {
      db.en = !db.en
      drawPort()
    }
    save()
    portControls()
    port.querySelector('[data-do="port:' + k + '"]')?.focus({
      preventScroll: true,
    })
    return
  }
  if (k === 'friends') enterHub()
}
