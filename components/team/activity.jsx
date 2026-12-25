function tools() {
  const memberItems = [
    ['-1', t('Semua anggota', 'All members')],
    ...p.members.map((m, i) => [String(i), esc(m.name)]),
  ]
  return (
    <>
      <div className="tools">
        <label className="searchBox">
          {I('Search', 17)}
          <input
            id="search"
            type="search"
            placeholder={t('Cari tugas atau aktivitas', 'Search tasks or activity') + '…'}
            aria-label={t('Cari', 'Search')}
            defaultValue={esc(query)}
          />
        </label>
        <FilterSelect
          id="who"
          iconName="Users"
          value={String(who)}
          label={t('Filter anggota', 'Filter by member')}
          options={memberItems}
          onSelect={(val) => {
            who = +val
            render()
          }}
        />
      </div>
    </>
  )
}
const matches = (m, x) =>
  (who === -1 || m === who) && tr(x).toLowerCase().includes(query.toLowerCase())
function CrewActivity() {
  return (
    <>
      {summaryPanel()}
      {tools()}
      <section id="results">
        <BloomoraUI.Region name="results">{logs()}</BloomoraUI.Region>
      </section>
    </>
  )
}
function logs() {
  return (
    viewList(
      p.logs
        .filter((a) =>
          matches(
            a.m,
            [p.members[a.m].name, tr(a.action), tr(a.obj)].join(' '),
          ),
        )
        .map((a) => (
          <>
            <div className="log">
              {ava(p.members[a.m])}
              <div>
                <b>{esc(p.members[a.m].name)}</b> {esc(a.action)}{' '}
                <b>{esc(a.obj)}</b>
                <small>
                  {new Date(a.time).toLocaleString(t('id-ID', 'en-GB'), {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </small>
              </div>
            </div>
          </>
        )),
    ) || empty(t('Belum ada aktivitas', 'No activity yet'))
  )
}
function boardStats() {
  const lost = p.tasks.filter((a) => late(a)).length
  return (
    <>
      <div className="questSummary">
        <div>
          <div className="spread">
            <b>
              {done}/{total} {t('misi selesai', 'quests done')}
            </b>
            <b>{percent}%</b>
          </div>
          {progress(percent)}
        </div>
        <span className={lost ? 'red' : ''}>
          {I('CalendarClock', 16)} {lost} {t('terlambat', 'overdue')}
        </span>
        {btn(
          'meetHistory',
          <>
            {I('NotebookText', 17)}
            {t('Riwayat suara', 'Voice history')}
          </>,
          'soft',
        )}
        {btn(
          'nav:3',
          <>
            {I('ChartNoAxesColumn', 17)}
            {t('Ringkasan', 'Overview')}
          </>,
          'soft',
        )}
      </div>
    </>
  )
}
function summaryPanel() {
  const lateList = p.tasks.filter((a) => late(a)),
    review = pending()
  const next = p.tasks.filter((a) => a.s !== 2 && a.s !== 3).sort(byDeadline)[0]
  return (
    <>
      <div className="reportGrid">
        <section>
          <h3>
            {I('ChartPie')}
            {t('Progres tim', 'Team progress')}
          </h3>
          <div className="spread">
            <strong>{percent}%</strong>
            <b>
              {done} / {total} {t('selesai', 'done')}
            </b>
          </div>
          {progress(percent)}
          <div className="statsBtns">
            {btn(
              'review',
              <>
                {I('ClipboardCheck', 17)}
                {review.length} {t('ditinjau', 'in review')}
              </>,
              'soft',
            )}
            {btn(
              'impact',
              <>
                {I('CalendarClock', 17)}
                {lateList.length} {t('terlambat', 'overdue')}
              </>,
              'soft',
            )}
          </div>
          {next
            ? btn(
                'task:' + next.id,
                <>
                  {I('Flag', 18)}
                  <div className="fill">
                    <small>
                      {t('Prioritas tenggat', 'Next deadline')} ·{' '}
                      {dueLabel(next)}
                    </small>
                    <b>{esc(next.title)}</b>
                  </div>
                  {I('ChevronRight', 14)}
                </>,
                'pick',
              )
            : ''}
          {viewList(
            p.members.map((m, i) => {
              const assigned = p.tasks.filter((a) => a.m === i),
                n = assigned.filter((a) => a.s === 2).length
              const label =
                i === p.lead && !assigned.length
                  ? t('Ketua', 'Lead')
                  : n + '/' + assigned.length + ' ' + t('selesai', 'done')
              return (
                <>
                  <div className="contributor">
                    {ava(m, 33)}
                    <div>
                      <b>{esc(m.name)}</b>
                      <small>{label}</small>
                    </div>
                    <div>
                      {i === p.lead ? (
                        I('Crown', 18)
                      ) : (
                        <>
                          <small className={load(i) > m.cap ? 'red' : ''}>
                            {load(i)} / {m.cap} {t('jam aktif', 'active h')}
                          </small>
                          {progress((100 * load(i)) / m.cap)}
                        </>
                      )}
                    </div>
                  </div>
                </>
              )
            }),
          )}
          {btn(
            'nav:2',
            <>
              {t('Atur beban tim', 'Manage workload')}
              {I('ArrowRight', 17)}
            </>,
            'more',
          )}
        </section>
        <section>
          <div className="spread">
            <h3>
              {I('MessagesSquare')}
              {t('Ruang suara', 'Voice room')}
            </h3>
            {btn(
              'meetGo',
              <>
                {I(liveMeeting() ? 'Radio' : 'Bell', 17)}
                {liveMeeting()
                  ? t('Gabung', 'Join')
                  : t('Buka ruang', 'Open room')}
              </>,
              'green',
            )}
          </div>
          <p>
            {t('Lokasi', 'Venue')} · {venue(hasHall())}
          </p>
          <div className="summaryMinutes">{minuteRows()}</div>
          {missionIsland() ? (
            <>
              <h3>
                {sailIcon(22)}
                {t('Galangan', 'Shipyard')} · {cargo()}/{sections()}
              </h3>
              {shipStrip()}
              <small>{sizeLabel()}</small>
            </>
          ) : (
            <>
              <h3>
                {I('Hammer')}
                {t('Peralatan pelayaran', 'Sailing equipment')} ·{' '}
                {p.built.filter(Boolean).length}/{lots.length}
              </h3>
              <small>{sizeLabel()}</small>
              <div className="row">
                {amt(1, p.wood)} {amt(2, p.rock)}{' '}
                {btn(
                  'gear',
                  <>
                    {t('Lihat lokasi', 'See sites')}
                    {I('ArrowRight', 16)}
                  </>,
                  'more',
                )}
              </div>
            </>
          )}{' '}
        </section>
      </div>
      <h2 className="logTitle">
        {I('History')} {t('Aktivitas tim', 'Team activity')}
      </h2>
    </>
  )
}
