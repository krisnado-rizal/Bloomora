function askPlayer(id) {
  if (!sendFriend(hub.user, id)) return
  hub.term = ''
  hub.tab = 'friends'
  drawHub()
}
function socialSubmit(k, f, v) {
  if (k === 'signup' && portOpen) {
    const u = newPlayer(v.playerName, draft.av)
    if (!u)
      return validation(
        f.elements.playerName,
        t(
          'Pilih nama unik tanpa awalan #.',
          'Choose a unique name without a leading #.',
        ),
      )
    net.current = u.id
    save()
    return enterHub()
  }
  if (k === 'find') {
    const hit = searchMatches().find(
      (u) =>
        nameKey(u.name) === nameKey(hub.term) ||
        [u.code, '#' + u.code].includes(hub.term.trim()),
    )
    if (hit && !linkOf(hub.user, hit.id)) return askPlayer(hit.id)
    $('.hits button')?.focus()
  }
  if (k === 'name') $('.portList button')?.focus()
}
function socialAction(k, id) {
  if (
    !portOpen &&
    (!leader() || !hub.activeRoom || hub.activeRoom.id !== p.roomId)
  )
    return
  const u = sailor(id),
    r = hubRoom(),
    mine = hub.user
  if (k === 'people' && portOpen) return enterHub(true)
  if (k === 'home' && portOpen) return openPort()
  if (k === 'switch' && portOpen) return chooseProfile()
  if (k === 'host' && portOpen) {
    const target = waitingRooms(mine).find((a) => a.id === id)
    if (!target) return
    net.current = target.host
    save()
    return enterHub()
  }
  if (k === 'use' && u && portOpen) {
    net.current = id
    save()
    return enterHub(true)
  }
  if (k === 'new' && portOpen) {
    draft.stage = 'signup'
    draft.name = ''
    draft.av = nextAvatar()
    return drawHub()
  }
  if (['prev', 'next', 'choose', 'face'].includes(k)) {
    readDraft()
    if (k === 'choose')
      return modal(
        t('Pilih karakter', 'Choose a character'),
        <>
          <div className="faces">
            {viewList(
              Array.from(
                {
                  length: 9,
                },
                (_, i) =>
                  sb(
                    'face:' + i,
                    ava(
                      {
                        name: '',
                        av: i,
                      },
                      65,
                    ),
                    draft.av === i ? 'selectedFace' : '',
                    t('Karakter ', 'Character ') + (i + 1),
                  ),
              ),
            )}
          </div>
        </>,
      )
    draft.av = k === 'face' ? +id : (draft.av + (k === 'next' ? 1 : 8)) % 9
    drawHub()
    return port
      .querySelector('[data-do="social:' + (k === 'face' ? 'choose' : k) + '"]')
      ?.focus({
        preventScroll: true,
      })
  }
  if (k === 'back') return drawHub()
  if (['friends', 'mail', 'room', 'find'].includes(k)) {
    hub.tab = k
    hub.term = ''
    drawHub()
    if (k === 'find')
      $('#findSailor')?.focus({
        preventScroll: true,
      })
    else if (k === 'room' && !r)
      $('#roomName')?.focus({
        preventScroll: true,
      })
    else
      $('[data-do="social:' + k + '"]')?.focus({
        preventScroll: true,
      })
    return
  }
  if (k === 'ask') return askPlayer(id)
  if (k === 'createAsk') {
    const f = newPlayer(hub.term)
    if (f) return askPlayer(f.id)
    return
  }
  if (k === 'read') {
    const l = inboxOf(mine)[+id]
    if (l) return openLetter(mine, l.from, l.room)
    return
  }
  if (k === 'readFriend') return openLetter(id, mine)
  if (k === 'readInvite' && r) return openLetter(id, mine, r.id)
  if (k === 'accept' || k === 'decline') return replyLetter(k === 'accept')
  if (k === 'more' && u) {
    return modal(
      t('Profil teman', 'Friend profile'),
      <>
        <div className="friendHub">
          {playerLine(u, t('Berteman · ', 'Friends · ') + '#' + u.code)}
          {sb(
            'room',
            <>
              {I('Users', 18)}
              {r
                ? t('Buka ruang', 'Go to room')
                : t('Buat ruang', 'Create room')}
            </>,
            'castOff',
          )}
          {sb(
            'forget:' + id,
            t('Hapus pertemanan', 'Unfriend'),
            'subNav destructive',
          )}
        </div>
      </>,
      'invitePanel',
    )
  }
  if (k === 'forget' && u)
    return confirmation(
      t('Hapus pertemanan?', 'Unfriend?'),
      esc(u.name) +
        t(
          ' akan dihapus dari teman dan undangan terbuka dibatalkan. Pelayaran yang sudah berjalan tetap tersimpan.',
          ' will be removed from your friends and open invites will be cancelled. Active voyages are kept.',
        ),
      'unlink:' + id,
      t('Hapus', 'Remove'),
    )
  if (k === 'unlink' || k === 'cancel') {
    if (k === 'cancel' && linkOf(mine, id)?.accepted) return
    if (unlinkPlayer(mine, id))
      drawHub(
        k === 'cancel'
          ? t('Permintaan dibatalkan.', 'Request cancelled.')
          : t('Pertemanan dihapus.', 'Friend removed.'),
      )
    return
  }
  if (k === 'invite' && u && mutual(mine, id)) {
    let target = r
    if (!target) {
      const el = $('#roomName')
      if (!el || !el.value.trim())
        return (
          el &&
          validation(
            el,
            t('Beri nama kelompokmu dulu.', 'Name your crew first.'),
          )
        )
      target = prepareRoom(mine, el.value)
    }
    if (sendInvite(mine, target, id)) drawHub()
    return
  }
  if (k === 'kick' && u)
    return confirmation(
      t('Keluarkan dari ruang?', 'Remove from room?'),
      esc(u.name) +
        t(' tetap ada di daftar temanmu.', ' will stay on your friend list.'),
      'withdraw:' + id,
      t('Keluarkan', 'Remove'),
    )
  if (k === 'withdraw' && withdrawInvite(mine, r, id)) return drawHub()
  if (k === 'reset' && r && !r.sailing)
    return confirmation(
      t('Bubarkan ruang?', 'Disband room?'),
      t(
        'Semua undangan ruang ini dibatalkan. Daftar temanmu tetap tersimpan.',
        'All invites to this room will be cancelled. Your friend list stays intact.',
      ),
      'disband',
      t('Bubarkan', 'Disband'),
    )
  if (k === 'disband' && r && !r.sailing && r.host === mine) {
    net.rooms = net.rooms.filter((a) => a !== r)
    hub.roomName = ''
    hub.tab = 'friends'
    save()
    return drawHub()
  }
  if (k === 'launch' && portOpen && !r?.sailing) {
    const v = sailWithCrew(mine, r)
    if (v) embark(db.projects.indexOf(v), true)
  }
}
