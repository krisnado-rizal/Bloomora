function CrewRoom() {
  const r = hubRoom(),
    v = shipFor(r),
    joined = joinedCrew(r)
  if (!r && !hub.roomName && demoGuide?.active) hub.roomName = demoFill('room')
  const all = palsOf(hub.user).filter((u) => !onboard(v, u))
  const waiting = all.filter((u) => waitingFor(r, u.id))
  const ready = all.filter((u) => !guestIn(r, u.id))
  const nameField = r ? (
    <>
      <div className="roomTitle">
        {I('Flag', 18)}
        <strong>{esc(r.name)}</strong>
        {!v ? sb('reset', t('Bubarkan', 'Disband'), 'subNav') : ''}
      </div>
    </>
  ) : (
    <>
      <form data-form="social:name">
        <label>
          {t('Nama kelompok', 'Crew name')}
          <input
            id="roomName"
            name="roomName"
            maxLength="36"
            defaultValue={esc(hub.roomName)}
            required
            placeholder={t('Misalnya, Ombak Timur', 'For example, East Wind')}
          />
        </label>
      </form>
    </>
  )
  const readyCards = viewList(
    ready.map((u) =>
      playerLine(
        u,
        <>
          {I('CheckCheck', 15)}
          {t('Berteman', 'Friends')}
        </>,
        sb(
          'invite:' + u.id,
          <>
            {I('Send', 15)}
            {t('Undang', 'Invite')}
          </>,
          'green mini',
          t('Undang ', 'Invite ') + u.name,
        ),
      ),
    ),
  )
  const guests = viewList(
    joined.map((u) =>
      playerLine(
        u,
        <>
          {I('CircleCheck', 15)}
          {t('Bergabung', 'Joined')}
        </>,
        icon(
          'social:kick:' + u.id,
          'X',
          t('Keluarkan ', 'Remove ') + u.name,
          'socialDots',
        ),
        'isPal',
      ),
    ),
  )
  const heading = (
    <>
      <div className="sfSpread">
        <b>
          {t('Teman di ruang', 'Friends in room') +
            ' · ' +
            (v ? v.members.length - 1 : joined.length)}
        </b>
        {sb(
          'find',
          <>
            {I('UserPlus', 15)}
            {t('Cari teman', 'Find friends')}
          </>,
          'subNav',
        )}
      </div>
    </>
  )
  const rows = (
    <>
      {viewList(waiting.map((u) => pendingCard(u, true)))}
      {readyCards}
      {guests}
    </>
  )
  let note = ''
  if (waiting.length)
    note = t(
      'Buka profil penerima untuk menjawab undangan.',
      'Open the recipient’s profile to answer the invite.',
    )
  else if (!all.length)
    note = t(
      'Cari teman baru untuk mengundang lebih banyak pemain.',
      'Find new friends to invite more players.',
    )
  else if (!joined.length)
    note = t(
      'Undang teman yang sudah menerima permintaanmu.',
      'Invite friends who accepted your request.',
    )
  if (v && !waiting.length && all.length)
    note = t(
      'Anggota baru dapat menambah kebutuhan perbaikan.',
      'New members may increase repair needs.',
    )
  return (
    <>
      {nameField}
      {heading}
      {note ? caption(note) : ''}
      {portList(rows)}
      {!v && joined.length ? (
        <>
          <div className="roomPlan" role="status">
            {crewPreview(joined.length)}
          </div>
          {sb(
            'launch',
            <>
              {sailIcon(23)}
              {t('Mulai petualangan', 'Start adventure')}
            </>,
            'castOff',
          )}
        </>
      ) : (
        ''
      )}
      {!v && !joined.length ? (
        <>
          <div className="readyHint">
            {I('Lock', 15)}
            {t(
              'Berangkat setelah 1 teman bergabung.',
              'Set sail after one friend joins.',
            )}
          </div>
        </>
      ) : (
        ''
      )}
      {sb(
        'friends',
        <>
          {I('Users', 16)}
          {t('Daftar teman', 'Friend list')}
        </>,
        'subNav',
      )}
    </>
  )
}
