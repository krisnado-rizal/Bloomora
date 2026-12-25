let hub = {}
const sb = (key, text, cls = 'soft mini', hint = '') =>
  btn('social:' + key, text, cls, hint)
const mailBadge = (id) =>
  inboxOf(id).length ? (
    <>
      <b className="mailCount">{inboxOf(id).length}</b>
    </>
  ) : (
    ''
  )
const waitingRooms = (id) =>
  net.rooms.filter((r) => !r.sailing && guestIn(r, id)?.status === 'joined')
const choiceTab = (id) =>
  inboxOf(id).length || waitingRooms(id).length
    ? 'mail'
    : palsOf(id).length || net.links.some((l) => l.from === id)
      ? 'friends'
      : 'find'
const hubRoom = () => hub.activeRoom || dockRoom(hub.user)
function resetHub(user, tab, activeRoom = null) {
  hub = {
    user,
    tab,
    activeRoom,
    term: tab === 'find' ? demoFill('find') : '',
    roomName: tab === 'room' && !activeRoom ? demoFill('room') : '',
    notice: '',
    letter: null,
  }
}
function enterHub(people = false) {
  const id = net.current
  resetHub(id, !people && dockRoom(id) ? 'room' : choiceTab(id))
  draft.stage = sailor(id) ? 'hub' : 'signup'
  port.scrollTop = 0
  drawHub()
}
function inviteFriends() {
  if (!leader()) return
  const r = existingRoom(p)
  if (!r) return
  resetHub(r.host, 'room', r)
  drawHub()
}
function drawHub(note = '') {
  hub.notice = note
  hub.letter = null
  if (portOpen) {
    closeModal()
    drawPort()
  } else modal(t('Undang teman', 'Invite friends'), <CrewHub />, 'invitePanel')
}
const localCopy = () => t('Simulasi satu browser', 'One-browser demo')
const caption = (s) => (
  <>
    <div className="portHint">{s}</div>
  </>
)
const portList = (s) => (
  <>
    <div className="portList">{s}</div>
  </>
)
const footer = () => (
  <>
    <div className="hubFoot">
      {portOpen
        ? sb(
            'home',
            <>
              {I('ArrowLeft', 15)}
              {t('Menu utama', 'Main menu')}
            </>,
            'subNav',
          )
        : btn('close', t('Selesai', 'Done'), 'subNav')}
      <small>{localCopy()}</small>
    </div>
  </>
)
function playerLine(u, status, actions = '', cls = '') {
  return (
    <>
      <div className={'playerLine ' + cls}>
        {ava(u, cls === 'pilot' ? 47 : 40)}
        <div className="tagName">
          <b>{esc(u.name)}</b>
          <small>{status}</small>
        </div>
        {actions}
      </div>
    </>
  )
}
function CrewHub() {
  if (portOpen && draft.stage === 'signup')
    return (
      <>
        <div className="friendHub">
          <h2>{t('Profil pelaut', 'Sailor profile')}</h2>
          <p>
            {t(
              'Pilih karakter dan beri nama untuk mulai berteman.',
              'Pick a character and name to make friends.',
            )}
          </p>
          <form data-form="social:signup" autoComplete="off">
            <div className="pilotPicker">
              {sb(
                'prev',
                I('ArrowLeft'),
                'soft mini',
                t('Karakter sebelumnya', 'Previous character'),
              )}
              {sb(
                'choose',
                <>
                  {ava(
                    {
                      name: '',
                      av: draft.av,
                    },
                    91,
                  )}
                  {I('Pencil', 14)}
                </>,
                'pilotFace',
                t('Pilih karakter', 'Choose a character'),
              )}
              {sb(
                'next',
                I('ArrowRight'),
                'soft mini',
                t('Karakter berikutnya', 'Next character'),
              )}
            </div>
            <label>
              {t('Nama pemain', 'Player name')}
              <input
                name="playerName"
                defaultValue={esc(draft.name)}
                placeholder={t('Tulis namamu', 'Your name')}
                maxLength="18"
                required
              />
            </label>
            <button className="castOff">
              {I('UserPlus', 19)}
              {t('Lanjut ke teman', 'Continue to friends')}
            </button>
          </form>
          {footer()}
        </div>
      </>
    )
  const id = hub.user,
    u = sailor(id),
    room = hub.tab === 'room'
  const meCard = playerLine(
    u,
    <>
      {room ? (
        <>
          {I('Crown', 14)}
          {t(' Ketua · ', ' Lead · ')}
        </>
      ) : (
        ''
      )}
      #{u.code}
    </>,
    portOpen
      ? sb(
          'switch',
          <>
            {I('ArrowRightLeft', 15)}
            {t('Ganti profil', 'Switch player')}
          </>,
        )
      : '',
    'pilot',
  )
  const tab = (k, i, l) =>
    sb(
      k,
      <>
        {I(i, 16)}
        {l}
      </>,
      hub.tab === k ? 'tabOn' : '',
      k === 'mail' ? t('Kotak masuk', 'Inbox') : '',
    )
  const steps = (
    <>
      <div className="hubSteps">
        {tab('friends', 'Users', t('Teman ', 'Friends ') + palsOf(id).length)}
        {tab('find', 'Search', t('Cari', 'Find'))}
        {tab(
          'mail',
          'Bell',
          <>
            {t('Kotak masuk', 'Inbox')}
            {mailBadge(id)}
          </>,
        )}
      </div>
    </>
  )
  return (
    <>
      <div className="friendHub">
        {portOpen ? (
          <>
            <h2>
              {room ? (
                <>
                  {sailIcon(28)}
                  {t('Ruang kru', 'Crew room')}
                </>
              ) : (
                <>
                  {I('Users', 25)}
                  {t('Daftar teman', 'Friend list')}
                </>
              )}
            </h2>
          </>
        ) : (
          ''
        )}
        {meCard}
        {room ? '' : steps}
        <div className="hubStatus" role="status">
          {hub.notice ? (
            <>
              {I('CircleCheck', 17)}
              {esc(hub.notice)}
            </>
          ) : (
            ''
          )}
        </div>
        {room ? <CrewRoom /> : <FriendList />}
        {footer()}
      </div>
    </>
  )
}
function pendingCard(u, room) {
  const text = room
    ? t('Undangan terkirim', 'Invite sent')
    : t('Permintaan terkirim', 'Request sent')
  return (
    <>
      <div className="awaitReply">
        {playerLine(
          u,
          <>
            {I('Clock3', 14)}
            {text}
          </>,
          sb(
            (room ? 'withdraw:' : 'cancel:') + u.id,
            t('Batalkan', 'Cancel'),
            'subNav',
          ),
        )}
        {sb(
          (room ? 'readInvite:' : 'readFriend:') + u.id,
          <>
            {I('ArrowRightLeft', 16)}
            {t('Buka sebagai ', 'Open as ')}
            {esc(u.name)}
          </>,
          'soft mini quickRead',
        )}
      </div>
    </>
  )
}
function FriendList() {
  const id = hub.user,
    pals = palsOf(id),
    outgoing = net.links.filter((l) => l.from === id && !l.accepted)
  if (hub.tab === 'find' && !hub.term && demoGuide?.active)
    hub.term = demoFill('find')
  let body = ''
  if (hub.tab === 'find') {
    body = (
      <>
        <form
          className="friendSearch"
          autoComplete="off"
          data-form="social:find"
        >
          <label htmlFor="findSailor">
            {t('Cari nama atau ID pemain', 'Search by player name or ID')}
          </label>
          <div className="lookup">
            {I('Search', 18)}
            <input
              id="findSailor"
              type="search"
              name="searchPlayer"
              placeholder={t(
                'Nama teman atau #10002',
                'Friend’s name or #10002',
              )}
              defaultValue={esc(hub.term)}
              maxLength="18"
              required
            />
          </div>
        </form>
        <div className="hits" aria-live="polite">
          <BloomoraUI.Region name="hits">{playerHits()}</BloomoraUI.Region>
        </div>
      </>
    )
  } else if (hub.tab === 'friends') {
    const rows = viewList(
      pals.map((f) =>
        playerLine(
          f,
          <>
            {I('CheckCheck', 16)}
            {t('Berteman', 'Friends')} · #{f.code}
          </>,
          icon(
            'social:more:' + f.id,
            'Ellipsis',
            t('Kelola ', 'Manage ') + f.name,
            'socialDots',
          ),
          'isPal',
        ),
      ),
    )
    body = (
      <>
        {outgoing.length
          ? caption(
              t(
                'Tunggu jawaban atau coba profil penerima di sini.',
                'Wait for a response or try the recipient’s view here.',
              ),
            )
          : ''}
        {portList(
          <>
            {viewList(outgoing.map((l) => pendingCard(sailor(l.to), false)))}
            {rows}
          </>,
        )}
      </>
    )
    if (!pals.length && !outgoing.length)
      body = (
        <>
          {body}
          {
            <>
              {caption(
                t(
                  'Teman yang menerima permintaanmu akan muncul di sini.',
                  'Friends who accept your request will appear here.',
                ),
              )}
              {sb(
                'find',
                <>
                  {I('UserPlus', 18)}
                  {t('Cari pemain', 'Find players')}
                </>,
                'castOff',
              )}
            </>
          }
        </>
      )
  } else {
    const letters = inboxOf(id)
    const waiting = portOpen ? waitingRooms(id) : []
    const active = viewList(
      waiting.map((room) => {
        const host = sailor(room.host)
        return (
          <>
            <div className="awaitReply">
              {playerLine(
                host,
                esc(room.name) +
                  ' · ' +
                  t('Menunggu ketua', 'Waiting for lead'),
              )}
              {sb(
                'host:' + room.id,
                <>
                  {I('ArrowRightLeft', 16)}
                  {t('Lanjut sebagai ', 'Continue as ')}
                  {esc(host.name)}
                </>,
                'soft mini quickRead',
              )}
            </div>
          </>
        )
      }),
    )
    body =
      letters.length || active
        ? portList(
            <>
              {active}
              {viewList(
                letters.map((l, i) => {
                  const r = roomById(l.room)
                  return playerLine(
                    sailor(l.from),
                    r
                      ? t('Undangan · ', 'Invitation · ') + esc(r.name)
                      : t('Permintaan pertemanan', 'Friend request'),
                    sb(
                      'read:' + i,
                      <>
                        {t('Buka', 'Open')}
                        {I('ChevronRight', 16)}
                      </>,
                    ),
                  )
                }),
              )}
            </>,
          )
        : caption(
            t(
              'Belum ada permintaan pertemanan atau undangan ruang.',
              'No friend requests or room invitations yet.',
            ),
          )
  }
  const r = hubRoom()
  if (
    hub.tab === 'mail' &&
    portOpen &&
    (inboxOf(id).length || waitingRooms(id).length)
  )
    return body
  if (pals.length || r)
    body = (
      <>
        {body}
        {sb(
          'room',
          <>
            {sailIcon(21)}
            {r
              ? t('Ke ruang kru', 'Go to room')
              : t('Buat ruang', 'Create room')}
          </>,
          'castOff',
        )}
      </>
    )
  return body
}
function filterSailors(el) {
  el.setCustomValidity('')
  hub.term = el.value
  BloomoraUI.show('hits', playerHits())
}
const searchMatches = () => {
  const term = nameKey(hub.term)
  return net.players.filter(
    (u) =>
      u.id !== hub.user &&
      (!term ||
        nameKey(u.name).includes(term) ||
        '#' + u.code === term ||
        u.code === term),
  )
}
function playerHits() {
  const val = hub.term.trim(),
    found = searchMatches()
  const hits = viewList(
    found.map((u) => {
      const edge = linkOf(hub.user, u.id)
      if (!edge)
        return playerLine(
          u,
          '#' + u.code,
          sb(
            'ask:' + u.id,
            <>
              {I('UserPlus', 16)}
              {t('Tambah', 'Add')}
            </>,
            'green mini',
            t('Kirim permintaan ke ', 'Send request to ') + u.name,
          ),
        )
      if (edge.accepted)
        return playerLine(
          u,
          <>
            {I('CheckCheck', 16)}
            {t('Berteman', 'Friends')} · #{u.code}
          </>,
        )
      return edge.from === hub.user
        ? pendingCard(u, false)
        : playerLine(
            u,
            t('Ingin berteman', 'Wants to be friends'),
            sb('mail', t('Tinjau', 'Review')),
          )
    }),
  )
  const me = sailor(hub.user)
  if (
    val &&
    !hits &&
    (nameKey(me.name) === nameKey(val) ||
      [me.code, '#' + me.code].includes(val))
  )
    return caption(
      t(
        'Itu profilmu. Coba nama pemain lain.',
        'That’s you. Try another player.',
      ),
    )
  if (val && !hits && val.startsWith('#'))
    return caption(
      t('ID ini belum ada di perangkat ini.', 'This ID isn’t on this device.'),
    )
  const canCreate =
    val &&
    !namedPlayer(val) &&
    !val.startsWith('#') &&
    !found.some((u) => u.code === val)
  const add = canCreate ? (
    <>
      <div className="newSailor">
        {playerLine(
          {
            av: nextAvatar(),
            name: val,
          },
          t('Profil baru di perangkat ini', 'New profile on this device'),
        )}
        {sb(
          'createAsk',
          <>
            {I('UserPlus', 17)}
            {t(
              'Buat profil & kirim permintaan',
              'Create profile & send request',
            )}
          </>,
          'green mini quickRead',
        )}
      </div>
    </>
  ) : (
    ''
  )
  return (
    <>
      {hits ? portList(hits) : ''}
      {add}
      {!val
        ? caption(
            t(
              'Ketik nama teman untuk membuat profil lokal atau menemukan pemain yang sudah ada.',
              'Type a friend’s name to create a local profile or find an existing player.',
            ),
          )
        : ''}
    </>
  )
}
function chooseProfile() {
  modal(
    t('Ganti profil', 'Switch player'),
    <>
      <div className="friendHub">
        {caption(
          t(
            'Pilih pemain di perangkat ini untuk membuka daftar teman dan undangannya.',
            'Choose a local player to view their friends and invitations.',
          ),
        )}
        {portList(
          viewList(
            [...net.players]
              .sort((a, b) => inboxOf(b.id).length - inboxOf(a.id).length)
              .map((u) =>
                sb(
                  'use:' + u.id,
                  <>
                    {ava(u, 37)}
                    <span className="tagName">
                      <b>{esc(u.name)}</b>
                      <small>#{u.code}</small>
                    </span>
                    {mailBadge(u.id)}
                    {I(u.id === hub.user ? 'Check' : 'ChevronRight', 18)}
                  </>,
                  'playerLine',
                ),
              ),
          ),
        )}
        {sb(
          'new',
          <>
            {I('Plus', 16)}
            {t('Buat profil lain', 'New profile')}
          </>,
          'soft wide',
        )}
      </div>
    </>,
    'invitePanel',
  )
}
function confirmation(title, txt, key, accept) {
  modal(
    title,
    <>
      <div className="friendHub">
        <p>{txt}</p>
        <div className="replyRow">
          {sb('back', t('Batal', 'Cancel'))}
          {sb(key, accept, 'remove mini')}
        </div>
      </div>
    </>,
    'invitePanel',
  )
}
