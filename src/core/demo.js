// Quick demo preset, JSON backup export/import, and clean local data reset.
function sanitizeBackup(value) {
  if (Array.isArray(value)) return value.map(sanitizeBackup)
  if (!value || typeof value !== 'object') return value
  const out = {}
  for (const [k, v] of Object.entries(value)) {
    if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue
    out[k] = sanitizeBackup(v)
  }
  return out
}

function validateBackup(raw) {
  if (!raw || typeof raw !== 'object') return null
  const clean = sanitizeBackup(raw)
  const data =
    clean.app === 'bloomora' && clean.data && typeof clean.data === 'object'
      ? clean.data
      : clean
  if (!Array.isArray(data.projects)) return null
  for (const proj of data.projects) {
    if (
      !proj ||
      typeof proj !== 'object' ||
      !proj.name ||
      !Array.isArray(proj.members) ||
      !proj.members.length ||
      !Array.isArray(proj.tasks)
    )
      return null
    for (const m of proj.members) {
      if (!m || typeof m !== 'object' || typeof m.name !== 'string') return null
    }
  }
  const idx =
    data.projects.length &&
    Number.isInteger(data.idx) &&
    data.idx >= 0 &&
    data.idx < data.projects.length
      ? data.idx
      : data.projects.length
        ? data.projects.length - 1
        : -1
  return { ...data, idx }
}

function replaceState(next) {
  db.projects = Array.isArray(next.projects) ? next.projects : []
  db.idx = Number.isInteger(next.idx) ? next.idx : -1
  if (typeof next.en === 'boolean') db.en = next.en
  if (typeof next.eco === 'boolean') db.eco = next.eco
  if (typeof next.mute === 'boolean') db.mute = next.mute
  if (typeof next.noMusic === 'boolean') db.noMusic = next.noMusic
  if (next.cam === 'center' || next.cam === 'zone') db.cam = next.cam
  else delete db.cam
  db.era = next.era ?? 6
  const s = next.social || {}
  net.players = Array.isArray(s.players) ? s.players : []
  net.links = Array.isArray(s.links) ? s.links : []
  net.rooms = Array.isArray(s.rooms) ? s.rooms : []
  net.current = s.current ?? null
  net.initialized = true
  db.social = net
  save()
}

function buildBackupJson() {
  return JSON.stringify(
    {
      app: 'bloomora',
      version: 1,
      exportedAt: new Date().toISOString(),
      data: db,
    },
    null,
    2,
  )
}

function exportBackup() {
  try {
    const blob = new Blob([buildBackupJson()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'bloomora-backup-' + date(0) + '.json'
    document.body.appendChild(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    toast(t('Cadangan JSON diunduh', 'JSON backup downloaded'))
  } catch {
    toast(t('Gagal mengekspor data', 'Export failed'))
  }
}

function importBackupText(text) {
  if (typeof text !== 'string' || !text.trim() || text.length > 5242880)
    return {
      ok: false,
      error: t(
        'File kosong atau terlalu besar (maks 5 MB).',
        'File is empty or too large (max 5 MB).',
      ),
    }
  let parsed
  try {
    parsed = JSON.parse(text)
  } catch {
    return {
      ok: false,
      error: t('Format JSON tidak valid.', 'Invalid JSON format.'),
    }
  }
  const valid = validateBackup(parsed)
  if (!valid)
    return {
      ok: false,
      error: t(
        'Struktur file bukan cadangan Bloomora yang valid.',
        'File structure is not a valid Bloomora backup.',
      ),
    }
  replaceState(valid)
  pruneAttachments().catch(() => {})
  closeModal()
  if (db.projects.length && db.idx >= 0) embark(db.idx)
  else openPort()
  toast(t('Data berhasil dipulihkan', 'Backup restored'))
  return { ok: true }
}

function ensureDemoPlayer(name, av) {
  return namedPlayer(name) || newPlayer(name, av)
}

function launchDemo() {
  const now = Date.now()
  const cast = [
    ensureDemoPlayer('Nara', 0),
    ensureDemoPlayer('Raka', 2),
    ensureDemoPlayer('Mika', 4),
    ensureDemoPlayer('Bimo', 6),
  ]
  const leadUser = cast[0]
  net.current = leadUser.id
  for (let i = 1; i < cast.length; i++) {
    const existing = linkOf(leadUser.id, cast[i].id)
    if (!existing)
      net.links.unshift({ from: leadUser.id, to: cast[i].id, accepted: true })
    else existing.accepted = true
  }
  const prevIdx = db.projects.findIndex((proj) => proj.isDemo)
  if (prevIdx >= 0) {
    const oldRoom = db.projects[prevIdx].roomId
    db.projects.splice(prevIdx, 1)
    if (oldRoom) net.rooms = net.rooms.filter((r) => r.id !== oldRoom)
  }
  const roomId = uid()
  net.rooms.unshift({
    id: roomId,
    host: leadUser.id,
    name: 'Tim Bloomora',
    sailing: true,
    guests: [],
  })
  const members = cast.map((u, i) => ({
    ...person(u.name, u.av),
    playerId: u.id,
    gold: 120,
    xp: i === 3 ? 20 : 0,
  }))
  const v = createVoyage('Tim Bloomora', members)
  v.roomId = roomId
  v.isDemo = true
  v.unbriefed = false
  v.owned = [0]
  v.decor = [{ j: 0, x: -2.8, z: 0.2 }]
  const dueSoon = new Date(now + 45 * 60000)
  const tomorrow = new Date(now + 86400000)
  tomorrow.setHours(17, 0, 0, 0)
  const meetId = uid()
  v.meetings = [
    {
      id: meetId,
      topic: t('Koordinasi awal kru', 'Crew kickoff'),
      host: 0,
      place: false,
      start: now - 3600000,
      end: now - 2700000,
      attendees: [0, 1, 2, 3],
      decision: t(
        'Fokus selesaikan kerangka presentasi, grafik survei, dan rekap uji responsivitas sebelum tenggat.',
        'Focus on finishing the presentation outline, survey charts, and responsive QA recap before the deadline.',
      ),
      messages: [
        {
          m: 0,
          text: t(
            'Halo tim! Kita bagi tiga tugas utama supaya kapal cepat siap pulang.',
            'Hi crew! Let us split the three core tasks so we can rebuild the boat quickly.',
          ),
          time: now - 3500000,
        },
        {
          m: 1,
          text: t(
            'Siap, grafik hasil survei langsung kukerjakan dan kukirim untuk ditinjau.',
            'Got it, I will prepare the survey charts and submit them for review right away.',
          ),
          time: now - 3300000,
        },
      ],
    },
  ]
  v.tasks = [
    {
      id: uid(),
      title: t('Susun kerangka presentasi', 'Draft presentation outline'),
      note: t(
        'Rangkum masalah utama, solusi Bloomora, dan alur demo 3 menit untuk juri.',
        'Summarize the core problem, Bloomora solution, and 3-minute judging demo flow.',
      ),
      m: 3,
      site: 1,
      part: 0,
      h: 2,
      r: 1,
      d: localDay(tomorrow),
      clock: '17:00',
      s: 2,
      paid: true,
      core: true,
      solved: true,
      pause: 0,
      meeting: meetId,
      reports: [
        {
          m: 3,
          body: t(
            'Kerangka 6 slide sudah selesai disusun lengkap dengan pembagian waktu demo 3 menit.',
            'Completed the 6-slide outline along with the 3-minute demo pacing breakdown.',
          ),
          link: '',
          time: now - 2400000,
          reviewed: now - 1800000,
          ok: true,
          reviewer: 0,
          feedback: t(
            'Struktur sudah jelas dan padat. Papan kayu siap dipakai!',
            'Clear and concise structure. Timber is ready for the hull!',
          ),
        },
      ],
    },
    {
      id: uid(),
      title: t('Buat grafik hasil survei', 'Build survey result charts'),
      note: t(
        'Visualisasikan kendala kolaborasi tim dari responden agar mudah dibaca di slide.',
        'Visualize the team collaboration pain points from survey responses for the pitch deck.',
      ),
      m: 1,
      site: 3,
      part: 2,
      h: 2,
      r: 2,
      d: localDay(tomorrow),
      clock: '17:00',
      s: 3,
      paid: false,
      core: true,
      solved: true,
      pause: 0,
      meeting: meetId,
      reports: [
        {
          m: 1,
          body: t(
            'Dua grafik perbandingan sudah selesai dibuat dengan label persentase dan warna kontras tinggi.',
            'Finished two comparison charts with percentage labels and high-contrast colors.',
          ),
          link: '',
          time: now - 900000,
        },
      ],
    },
    {
      id: uid(),
      title: t('Rekap uji responsivitas mobile', 'Recap mobile responsiveness QA'),
      note: t(
        'Uji tampilan layar 360px–430px pada formulir kru, papan tugas, dan ruang suara.',
        'Test 360px–430px viewports across crew forms, task board, and voice room.',
      ),
      m: 2,
      site: 2,
      part: 1,
      h: 2,
      r: 2,
      d: localDay(dueSoon),
      clock: wallClock(dueSoon),
      s: 0,
      paid: false,
      core: true,
      solved: false,
      pause: 0,
      meeting: meetId,
      reports: [],
    },
  ]
  v.logs = [
    {
      m: 1,
      action: ['mengirim laporan', 'submitted a report'],
      obj: v.tasks[1].title,
      time: now - 900000,
    },
    {
      m: 0,
      action: ['menyetujui laporan', 'approved report'],
      obj: v.tasks[0].title,
      time: now - 1800000,
    },
    {
      m: 0,
      action: ['membentuk kru demo', 'started demo crew'],
      obj: v.name,
      time: now - 3600000,
    },
  ]
  db.projects.push(v)
  save()
  embark(db.projects.length - 1)
  toast(t('Mode demo siap dicoba!', 'Quick demo ready!'))
  return v
}

function resetAllData() {
  replaceState({
    projects: [],
    idx: -1,
    en: !!db.en,
    eco: !!db.eco,
    mute: !!db.mute,
    noMusic: !!db.noMusic,
    cam: db.cam,
    era: 6,
    social: { players: [], links: [], rooms: [], current: null },
  })
  try {
    localStorage.removeItem(key)
  } catch {}
  clearAttachments().catch(() => {})
  closeModal()
  openPort()
  toast(t('Semua data lokal dihapus', 'All local data cleared'))
}

// Interactive Guided Demo Mode (state-driven coach + contextual form autofill)
const demoGuide = {
  active: false,
  minimized: false,
}

function demoUniqueName(base) {
  if (!namedPlayer(base)) return base
  for (let i = 2; i < 99; i++) {
    const next = base + ' ' + i
    if (!namedPlayer(next)) return next
  }
  return base
}

function demoFriendTarget() {
  const meId = hub?.user || net.current
  const candidate = net.players.find(
    (u) => u.id !== meId && !linkOf(meId, u.id),
  )
  return candidate ? candidate.name : demoUniqueName('Raka')
}

function demoFill(kind, ctx) {
  if (!demoGuide.active) return ''
  if (kind === 'signup') return demoUniqueName('Nara')
  if (kind === 'find') return demoFriendTarget()
  if (kind === 'room') return t('Tim Bloomora', 'Bloomora Crew')
  if (kind === 'taskTitle') {
    const part = Number(ctx) || 0
    return [
      t('Susun kerangka presentasi', 'Draft presentation outline'),
      t('Rekap uji responsivitas mobile', 'Recap mobile responsiveness QA'),
      t('Buat grafik hasil survei', 'Build survey result charts'),
    ][part % 3]
  }
  if (kind === 'taskNote') {
    const part = Number(ctx) || 0
    return [
      t(
        'Rangkum masalah utama, solusi Bloomora, dan alur demo 3 menit untuk juri.',
        'Summarize the core problem, Bloomora solution, and 3-minute judging flow.',
      ),
      t(
        'Uji tampilan layar 360px–430px pada formulir kru, papan tugas, dan ruang suara.',
        'Test 360px–430px layouts across crew forms, task board, and voice room.',
      ),
      t(
        'Visualisasikan hasil survei kolaborasi tim dengan warna kontras tinggi.',
        'Visualize team collaboration survey findings with high-contrast labels.',
      ),
    ][part % 3]
  }
  if (kind === 'taskDate' || kind === 'taskClock') {
    const d = new Date(Math.ceil(Date.now() / 60000 + 30) * 60000)
    return kind === 'taskDate' ? localDay(d) : wallClock(d)
  }
  if (kind === 'reportBody') {
    const revising = ctx?.s === 4
    if (revising)
      return t(
        'Revisi selesai: ringkasan hasil survei, alur demo 3 menit, dan catatan peninjau sudah dilengkapi.',
        'Revision complete: added survey highlights, 3-minute demo flow, and addressed all review notes.',
      )
    return t(
      'Hasil pengerjaan sudah selesai disusun lengkap dan siap diperiksa untuk mendapatkan bahan kapal.',
      'Completed the assigned deliverable and ready for review to earn the ship material.',
    )
  }
  if (kind === 'reportLink') return 'https://bloomora.demo/hasil-tugas'
  if (kind === 'reviewNote') {
    const count = ctx?.reports?.length || 1
    return count === 1
      ? t(
          'Tambahkan ringkasan hasil survei dan alur demo 3 menit sebelum disetujui.',
          'Please add survey highlights and the 3-minute demo pacing before approval.',
        )
      : t(
          'Revisi sudah lengkap dan rapi. Disetujui!',
          'Revision looks complete and clear. Approved!',
        )
  }
  return ''
}

function currentDemoStep() {
  if (!demoGuide.active) return null
  const total = 10
  if (portOpen) {
    if (draft?.stage === 'title') {
      return {
        step: 1,
        total,
        title: t('Mulai petualangan', 'Start the adventure'),
        hint: t(
          'Klik Petualangan baru untuk membuat profil pelaut yang otomatis terisi.',
          'Click New adventure to open the pre-filled sailor profile form.',
        ),
      }
    }
    if (draft?.stage === 'signup') {
      return {
        step: 1,
        total,
        title: t('Buat profil ketua', 'Create lead profile'),
        hint: t(
          'Nama ketua sudah terisi otomatis. Tinggal klik Lanjut ke teman.',
          'The lead name is already filled in. Just click Continue to friends.',
        ),
      }
    }
    const id = hub?.user || net.current
    const pals = id ? palsOf(id) : []
    const outgoing = id
      ? net.links.filter((l) => l.from === id && !l.accepted)
      : []
    const room = hubRoom?.()
    const joined = room ? joinedCrew(room) : []
    const waiting = room
      ? pals.filter((u) => waitingFor(room, u.id))
      : []
    if (hub?.letter) {
      return {
        step: hub.letter.room ? 4 : 3,
        total,
        title: hub.letter.room
          ? t('Terima undangan ruang', 'Accept room invite')
          : t('Terima pertemanan', 'Accept friend request'),
        hint: hub.letter.room
          ? t(
              'Klik Gabung ruang agar teman masuk ke kru.',
              'Click Join room to add your friend to the crew.',
            )
          : t(
              'Klik Terima supaya kalian saling berteman.',
              'Click Accept so you become mutual friends.',
            ),
      }
    }
    if (!pals.length && !outgoing.length) {
      return {
        step: 2,
        total,
        title: t('Tambah teman kru', 'Add a crew friend'),
        hint: t(
          'Nama teman sudah terisi otomatis. Klik Buat profil & kirim permintaan (atau Tambah).',
          'A friend name is pre-filled. Click Create profile & send request (or Add).',
        ),
      }
    }
    if (!pals.length && outgoing.length) {
      return {
        step: 3,
        total,
        title: t('Buka profil penerima', 'Open recipient profile'),
        hint: t(
          'Klik Buka sebagai di kartu permintaan untuk mencoba sisi teman, lalu klik Terima.',
          'Click Open as on the pending card to switch to your friend, then click Accept.',
        ),
      }
    }
    if (!room) {
      return {
        step: 4,
        total,
        title: t('Buat ruang & undang teman', 'Create room & invite'),
        hint:
          hub?.tab === 'room'
            ? t(
                'Nama kelompok sudah terisi otomatis. Klik Undang di sebelah nama temanmu.',
                'Crew name is pre-filled. Click Invite next to your friend.',
              )
            : t(
                'Sudah berteman! Klik Buat ruang untuk menyiapkan kelompok pelayaran.',
                'You are friends! Click Create room to assemble your sailing crew.',
              ),
      }
    }
    if (waiting.length && !joined.length) {
      return {
        step: 4,
        total,
        title: t('Gabung sebagai teman', 'Join as friend'),
        hint: t(
          'Klik Buka sebagai di kartu undangan, lalu klik Gabung ruang.',
          'Click Open as on the invite card, then click Join room.',
        ),
      }
    }
    return {
      step: 5,
      total,
      title: t('Berlayar ke Pulau Sora', 'Sail to Sora Island'),
      hint: t(
        'Kru siap! Klik Mulai petualangan untuk berangkat (kisah awal bisa dilewati jika mau).',
        'Crew ready! Click Start adventure to depart (you can skip the intro anytime).',
      ),
    }
  }
  if (!p) return null
  if (p.homecoming) {
    return {
      step: 10,
      total,
      title: t('Demo selesai — Pulang bersama!', 'Demo complete — Homeward bound!'),
      hint: t(
        'Kapal berhasil berlayar pulang! Kamu bisa coba Toko Dekorasi 3D, Ruang Suara, atau keluar mode demo.',
        'The boat sailed home! Feel free to explore 3D Decor, Voice Room, or exit demo mode.',
      ),
    }
  }
  if (readyToSail()) {
    return {
      step: 10,
      total,
      title: t('Rakit kapal & pulang!', 'Rebuild boat & sail home!'),
      hint: t(
        'Semua tugas disetujui! Klik Rakit kapal lalu ketuk bagian rusak di pantai untuk berlayar pulang.',
        'All tasks approved! Click Rebuild boat and tap the damaged parts on the beach to sail home.',
      ),
    }
  }
  const tasks = p.tasks || []
  if (!tasks.length || missingParts().length) {
    return {
      step: 6,
      total,
      title: t('Bagi tugas nyata', 'Assign a real task'),
      hint: doc?.open
        ? t(
            'Judul, catatan, dan tenggat +30 menit sudah terisi otomatis. Klik Simpan tugas.',
            'Title, notes, and +30 min deadline are pre-filled. Click Save task.',
          )
        : t(
            'Klik Bagi tugas di kanan atas. Seluruh form akan terisi otomatis — tinggal klik Simpan.',
            'Click Assign work on the top right. The form is pre-filled — just click Save.',
          ),
    }
  }
  const inReview = tasks.find((a) => a.s === 3)
  if (inReview) {
    const firstRound = inReview.reports.length <= 1
    if (canReview(inReview)) {
      return {
        step: firstRound ? 8 : 9,
        total,
        title: firstRound
          ? t('Tinjau & minta revisi', 'Review & request revision')
          : t('Setujui laporan revisi', 'Approve revised report'),
        hint: firstRound
          ? t(
              'Catatan revisi sudah terisi otomatis. Klik Minta revisi (atau langsung Setujui).',
              'Revision feedback is pre-filled. Click Revise (or Approve directly).',
            )
          : t(
              'Catatan persetujuan sudah terisi otomatis. Klik Setujui untuk meraih bahan kapal & koin!',
              'Approval note is pre-filled. Click Approve to earn the ship material & coins!',
            ),
      }
    }
    return {
      step: firstRound ? 8 : 9,
      total,
      title: t('Beralih ke peninjau', 'Switch to reviewer'),
      hint: t(
        'Waktu tenggat dijeda! Klik Tinjau sebagai peninjau (atau buka Laporan) untuk menilai hasil.',
        'Deadline paused! Click Review as reviewer (or open Reports) to evaluate the work.',
      ),
    }
  }
  const needsRevision = tasks.find((a) => a.s === 4)
  if (needsRevision) {
    return {
      step: 9,
      total,
      title: t('Perbaiki & kirim ulang', 'Revise & resubmit'),
      hint:
        needsRevision.m === p.active
          ? t(
              'Klik Perbaiki laporan (teks revisi sudah terisi!), tuntaskan tantangan, lalu kirim ulang.',
              'Click Revise report (updated text is pre-filled!), beat the mini-game, and resubmit.',
            )
          : t(
              'Klik Perbaiki sebagai anggota untuk memperbarui laporan dan mengirim ulang.',
              'Click Revise as the assignee to update the report and resubmit.',
            ),
    }
  }
  const activeTask = tasks.find((a) => a.s === 0 || a.s === 1)
  if (activeTask) {
    return {
      step: 7,
      total,
      title: t('Kerjakan & kirim laporan', 'Do task & submit report'),
      hint:
        activeTask.m === p.active
          ? t(
              'Klik Mulai misi → Kirim hasil (laporan sudah terisi!), selesaikan tantangan singkat, lalu Kirim.',
              'Click Start quest → Submit work (report pre-filled!), finish the short challenge, and Send.',
            )
          : t(
              'Buka tugas lalu klik Main sebagai anggota untuk berjalan ke lokasi dan mengirim hasil.',
              'Open the task and click Play as the assignee to walk to the site and submit work.',
            ),
    }
  }
  return {
    step: 6,
    total,
    title: t('Lanjutkan misi tim', 'Continue crew missions'),
    hint: t(
      'Buka Daftar tugas atau Galangan untuk melanjutkan perjalanan kru.',
      'Open Tasks or Shipyard to continue the crew journey.',
    ),
  }
}

function startGuidedDemo() {
  demoGuide.active = true
  demoGuide.minimized = false
  if (!portOpen) openPort()
  draft.stage = 'signup'
  draft.name = demoFill('signup')
  draft.av = 0
  drawPort()
  toast(
    t(
      'Mode demo terpandu aktif — semua form terisi otomatis!',
      'Guided demo active — all forms are auto-filled!',
    ),
  )
}

function stopGuidedDemo() {
  demoGuide.active = false
  demoGuide.minimized = false
  syncDemoGuide()
  toast(t('Mode demo dimatikan', 'Guided demo ended'))
}

function demoGuideAction(k) {
  if (k === 'start') return startGuidedDemo()
  if (k === 'stop') return stopGuidedDemo()
  if (k === 'toggle') {
    demoGuide.minimized = !demoGuide.minimized
    syncDemoGuide()
    return
  }
  if (k === 'skip') {
    launchDemo()
    syncDemoGuide()
  }
}

