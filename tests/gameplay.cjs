// Run with Node.js. Only core app state is exercised here.
// The browser UI, paths, audio, and local attachments need separate manual tests.
const assert = require('node:assert/strict')
const { scripts, read } = require('./project.cjs')
const vm = require('node:vm')
const realm = vm.createContext({
  URL,
  console,
  assert,
  localStorage: {
    getItem() {
      return null
    },
    setItem() {},
  },
  document: {
    addEventListener() {},
    querySelector() {
      return { open: true, addEventListener() {} }
    },
  },
  World: {
    atSite() {
      return true
    },
    burst() {},
    control() {},
    location() {
      return { x: 0, z: 0.84 }
    },
  },
  setInterval() {},
})
// Use the real script order. The renderer is tested separately.
for (const file of scripts) {
  if (['src/main.js', 'src/game/world.js'].includes(file)) continue
  vm.runInContext(read(file), realm, { filename: file })
}
async function verify() {
  function sample() {
    const p = project(['Festival Kampus', 'Campus Festival'], 'Mochi', [
      person('Nara', 0),
      person('Raka', 1),
      person('Mika', 3),
      person('Bimo', 2),
    ])
    const list = [
      ['Desain poster utama', 'Design the main poster', 0, 1, 3, 0, 2],
      ['Hubungi sponsor acara', 'Contact event sponsors', 1, 1, 5, 1, 1],
      ['Susun rundown acara', 'Prepare the event schedule', 2, 0, 4, 2, 1],
      [
        'Buat konten media sosial',
        'Create social media content',
        0,
        0,
        2,
        3,
        0,
      ],
      ['Konfirmasi bintang tamu', 'Confirm the guest star', 1, 0, 7, 4, 2],
      ['Siapkan denah stan', 'Prepare the booth layout', 2, 0, 3, 5, 1],
      ['Susun naskah pembukaan', 'Write the opening script', 0, 0, 3, 6, 1],
      ['Rancang tiket masuk', 'Design entry tickets', 2, 0, 3, 7, 0],
    ]
    p.tasks = list.map(([id, en, m, s, h, d, r]) => ({
      id: uid(),
      title: [id, en],
      m,
      s,
      h,
      d: date(d),
      r,
      paid: s === 2,
      note: '',
    }))
    p.tasks
      .filter((a) => a.s)
      .forEach((a, i) => {
        if (a.paid) {
          p.members[a.m].xp += 10 * a.h
          p.members[a.m].gold += 5 * a.h
        }
        p.logs.push({
          m: a.m,
          action:
            a.s === 2 ? ['menyelesaikan', 'completed'] : ['memulai', 'started'],
          obj: a.title,
          time: Date.now() - 60000 * (10 + i * 54),
        })
      })
    p.lead = 3
    p.active = p.lead
    p.tasks[0].d = date(0)
    p.tasks[0].note = [
      'Siapkan poster dengan judul, tanggal, dan lokasi festival. Unggah desain atau sertakan tautannya.',
      'Prepare a poster with the festival name, date and venue. Upload the design or add a link.',
    ]
    let test = p.tasks[2]
    test.s = 3
    test.reports = [
      {
        m: 2,
        body: [
          'Rundown final. Registrasi 08.00, pembukaan 09.00, pertunjukan 10.00–12.00. Semua pengisi acara sudah mengonfirmasi jadwal.',
          'Final schedule. Check-in at 08:00, opening at 09:00, performances from 10:00 to 12:00. All performers have confirmed.',
        ],
        time: Date.now() - 540000,
      },
    ]
    p.logs.unshift({
      m: 2,
      action: ['mengirim laporan', 'submitted a report'],
      obj: test.title,
      time: Date.now() - 540000,
    })
    return p
  }
  assert.equal(db.projects.length, 0)
  const group = createVoyage('Luna', [
    person('Tia'),
    person('Sal'),
    person('Kim'),
  ])
  p = group
  assert.equal(group.tasks.length, 0)
  assert.equal(group.voyage, 8)
  group.voyage = 7 // earlier crews keep the three-part route
  assert.equal(cargo(), 0)
  assert.equal(readyToSail(), false)
  db.projects = [sample()]
  db.idx = 0

  // Intercept rendering so the tests do not require a DOM.
  animateBuild =
    render =
    modal =
    detail =
    room =
    closeModal =
    go =
    sound =
    celebrate =
    toast =
    minutes =
      () => {}
  // A new crew must earn every component before assembly can start.
  const savedStart = startStory
  const scenes = []
  startStory = (end, found) => scenes.push(found.part)
  me = p.members[0]
  migrate()
  const ff = { isConnected: true }
  const duties = ['Analisis data', 'Susun grafik', 'Presentasi']
  duties.forEach((title, i) =>
    saveOrder(ff, 'new', {
      title,
      part: i,
      r: 1,
      m: 1 + (i % 2),
      h: 2,
      d: date(1),
      clock: '16:03',
    }),
  )
  assert.equal(p.tasks.length, 3)
  assert.equal(p.tasks.map((a) => a.title).join('/'), duties.join('/'))
  assert.deepEqual(
    p.tasks.map((a) => a.site),
    [1, 2, 3],
  )
  assert.equal(missingParts().length, 0)
  const first = p.tasks[0],
    dueAt = deadline(first)
  assert.equal(wallClock(new Date(dueAt)), '16:03')
  assert.equal(newWarnings(dueAt - hourMs - 1).length, 0)
  assert.equal(newWarnings(dueAt - hourMs).length, 3)
  stampWarnings(newWarnings(dueAt - hourMs), dueAt - hourMs)
  assert.equal(newWarnings(dueAt - 10).length, 0)
  assert.equal(newWarnings(dueAt).length, 3)
  p.active = 1
  assert.equal(newWarnings(dueAt - 42).length, 2)
  assert.equal(roleQueue(dueAt - 42, 2).length, 1)
  assert.equal(countdown(first, dueAt), t('Jatuh tempo sekarang', 'Due now'))
  assert.equal(late(first, dueAt - 1), 0)
  assert.equal(late(first, dueAt + 1), 1)
  first.s = 1
  const submit = async (a, body) => {
    dispatchOrder = { a, f: ff }
    await submitWork(ff, 'report', a.id, { body }, 'dispatch')
  }
  await submit(first, 'Belum main')
  assert.equal(first.s, 1)
  first.solved = true
  await submit(first, 'Versi awal')
  assert.equal(first.s, 3)
  assert.equal(roleQueue(dueAt - 42).length, 1)
  historyOf(first).time = Date.now() - 120000
  p.active = p.lead
  revisionDialog = () => {}
  await submitWork(
    ff,
    'decision',
    first.id,
    { feedback: 'Ulangi sampel' },
    'revise',
  )
  assert.equal(first.s, 4)
  assert.equal(first.solved, false)
  assert(first.pause >= 120000)
  assert.equal(earned(0), false)
  assert.equal(cargo(), 0)
  assert(!readyToSail())
  assert(newWarnings(deadline(first) - 1).includes(first))
  assert.equal(historyOf(first).feedback, 'Ulangi sampel')
  console.log(
    'OK  Jam lokal, peringatan satu jam per peran, revisi tanpa bahan dan jeda',
  )
  for (const a of p.tasks) {
    if (a.s === 0) a.s = 1
    p.active = a.m
    await submit(a, 'Versi akhir')
    assert([1, 4].includes(a.s))
    a.solved = true
    await submit(a, 'Versi akhir')
    assert.equal(a.s, 3)
    p.active = 0
    assert.equal(fitPiece(a.part), false)
    await submitWork(ff, 'decision', a.id, {}, 'approve')
    assert.equal(cargo(), a.part + 1)
  }
  assert.equal(scenes.join(''), '012')
  assert(readyToSail())
  p.tasks.push({ s: 0 })
  assert(!readyToSail())
  p.tasks.pop()
  assert.equal(arriveHome(), false)
  ;[1, 0, 2].forEach((i) => assert(fitPiece(i)))
  assert(arriveHome())
  // Only the designated crewmate can review a lead's own report.
  p = createVoyage('Arunika', [
    person('Ayu', 0),
    person('Risa', 1),
    person('Tama', 2),
  ])
  migrate()
  me = p.members[p.active]
  const selfTask = {
    title: 'Kerangka presentasi',
    m: 0,
    part: 0,
    h: 2,
    r: 1,
    d: date(1),
    clock: '16:03',
  }
  for (const reviewer of [0, undefined, 5, 1.5, '']) {
    saveOrder(ff, 'new', { ...selfTask, reviewer })
    assert.equal(p.tasks.length, 0)
  }
  saveOrder(ff, 'new', { ...selfTask, reviewer: 2 })
  saveOrder(ff, 'new', {
    ...selfTask,
    title: 'Visual',
    part: 2,
    m: 1,
    reviewer: 2,
  })
  const [own, member] = p.tasks
  assert.equal(reviewerFor(own), 2)
  assert.equal(reviewerFor(member), 0)
  assert.equal(salvageLines(own)[1][1], p.members[2])
  assert.equal(salvageLines(member)[1][1], p.members[0])
  assert.equal(own.m, p.lead)
  assert.equal(missingParts().length, 0)
  assert.equal(load(0), 2)
  own.s = 1
  await submit(own, 'Belum main')
  assert.equal(own.reports.length, 0)
  own.solved = true
  await submit(own, 'Kerangka')
  assert.equal(own.s, 3)
  assert.equal(myReviews().length, 0)
  for (const role of [0, 1]) {
    p.active = role
    await submitWork(ff, 'decision', own.id, {}, 'approve')
    await submitWork(ff, 'decision', own.id, { feedback: 'Revisi' }, 'revise')
    assert.equal(own.s, 3)
    assert.equal(historyOf(own).reviewed, undefined)
  }
  p.active = 2
  assert.deepEqual(
    myReviews().map((a) => a.id),
    [own.id],
  )
  historyOf(own).time = Date.now() - 70000
  await submitWork(
    ff,
    'decision',
    own.id,
    { feedback: 'Tambah data' },
    'revise',
  )
  assert.equal(own.s, 4)
  assert.equal(own.solved, false)
  assert(own.pause >= 70000)
  assert.equal(cargo(), 0)
  assert.equal(p.members[0].xp, 0)
  p.active = 0
  saveOrder(ff, own.id, { ...selfTask, reviewer: 1 })
  assert.equal(own.reviewer, 2)
  own.solved = true
  await submit(own, 'Kerangka dan data')
  p.active = 2
  for (let i = 0; i < 2; i++)
    await submitWork(ff, 'decision', own.id, {}, 'approve')
  assert.equal(historyOf(own).reviewer, 2)
  assert.equal(own.reports.length, 2)
  assert.equal(p.members[0].xp, 20)
  assert.equal(p.members[0].gold, 10)
  assert.equal(cargo(), 1)
  // Personal coins earned on missionIsland can purchase and place 3D decorations.
  p.active = 0
  me = p.members[0]
  me.gold += 30
  placing = 2 // Jamur (30 coins)
  chooseSpot(-2.5, 0)
  assert.equal(me.gold, 10)
  assert(p.owned.includes(2))
  assert.equal(p.decor.length, 1)
  // Repositioning an owned decoration does not charge coins again.
  placing = 2
  chooseSpot(2.5, -1)
  assert.equal(me.gold, 10)
  assert.equal(p.decor.length, 1)
  p.active = 2
  me = p.members[2]
  assert(!readyToSail())
  p.active = 1
  member.s = 1
  member.solved = true
  await submit(member, 'Visual lengkap')
  p.active = 2
  await submitWork(ff, 'decision', member.id, {}, 'approve')
  assert.equal(member.s, 3)
  p.active = 0
  await submitWork(ff, 'decision', member.id, {}, 'approve')
  assert(readyToSail())
  assert(fitPiece(0) && fitPiece(2) && arriveHome())
  console.log(
    'OK  Tugas ketua, peninjau per tugas, revisi, larangan menilai sendiri, hadiah tunggal dan pulang',
  )
  // Exercise the new project rules with one through eight assignees.
  for (let members = 1; members <= 8; members++) {
    p = createVoyage(
      'Nusa',
      Array.from({ length: members + 1 }, (_, i) => person('Crew ' + i, i % 9)),
    )
    migrate()
    me = p.members[0]
    assert.equal(sections(), Math.min(3, members))
    assert.equal(
      plan().reduce((a, b) => a + b),
      members,
    )
    assert.equal(shipCount(), 0)
    assert.equal(readyToSail(), false)
    assert.equal(shipMask(), members === 1 ? 6 : members === 2 ? 2 : 0)
    assert.equal(cargo(), 0)
    const base = stormReport()
    const idLines = arrivalLines()
    assert.equal(idLines[2][1][2], base)
    db.en = true
    assert.notEqual(base, stormReport())
    const enLines = arrivalLines()
    assert.equal(enLines[2][1][2], stormReport())
    assert.equal(idLines.length, 5)
    assert.equal(enLines.length, idLines.length)
    for (const [shot, lines] of idLines.entries()) {
      assert.equal(enLines[shot].length, lines.length)
      for (const [index, [time, who, line]] of lines.entries()) {
        const [enTime, enWho, english] = enLines[shot][index]
        assert(p.members.includes(who))
        assert.equal(who, enWho)
        assert.equal(time, enTime)
        assert(index ? time > lines[index - 1][0] : time === 0)
        assert(line.trim() && english.trim())
        assert.notEqual(line, english)
        assert.doesNotMatch(line + english, /undefined|\[object Object\]/)
      }
    }
    db.en = false
    assert.equal(neededParts().length, sections())
    for (let j = 1; j <= members; j++) {
      const part = nextPart()
      assert(shortage(part) > 0)
      saveOrder(ff, 'new', {
        title: 'Work ' + j,
        part,
        r: 1,
        m: j,
        h: 1,
        d: date(1),
        clock: '12:00',
      })
      const task = p.tasks.at(-1)
      task.s = 1
      assert.equal(task.m, j)
      p.active = j
      task.solved = true
      await submit(task, 'Work complete')
      assert.equal(task.s, 3)
      p.active = 0
      assert.equal(readyToSail(), false)
      await submitWork(ff, 'decision', task.id, {}, 'approve')
      assert.equal(task.s, 2)
      assert.equal(readyToSail(), j === members)
    }
    assert.equal(missingParts().length, 0)
    for (let i of [0, 1, 2]) {
      assert.equal(fitPiece(i), !!required(i))
      assert.equal(fitPiece(i), false)
    }
    assert.equal(shipCount(), sections())
    assert(shipReady())
    assert(arriveHome())
    if (members === 3) {
      saveOrder(ff, 'new', {
        title: 'Tambahan',
        part: 2,
        m: 1,
        r: 1,
        h: 1,
        d: date(1),
        clock: '14:00',
      })
      assert.equal(shipMask(), 3)
      assert(!shipReady())
      saveOrder(ff, p.tasks.at(-1).id, {
        title: 'Ubah',
        part: 2,
        m: 1,
        r: 1,
        h: 1,
        d: date(1),
        clock: '15:00',
      })
      assert.equal(shipMask(), 3)
    }
  }
  assert.equal(nameKey('  Ana   Sari  '), nameKey('ANA SARI'))

  {
    const a = newPlayer('Mia'),
      b = newPlayer('Ali'),
      c = newPlayer('Bima')
    assert.equal(newPlayer('  mia  '), undefined)
    assert(!sendFriend(a.id, a.id))
    assert(sendFriend(a.id, b.id))
    assert(!sendFriend(b.id, a.id))
    assert(!answerFriend(a.id, b.id, true))
    assert(!mutual(a.id, b.id))
    const firstRoom = prepareRoom(a.id, 'Ombak')
    assert(!sendInvite(a.id, firstRoom, b.id))
    assert.equal(inboxOf(b.id).length, 1)
    assert(answerFriend(b.id, a.id, false))
    assert(!mutual(a.id, b.id))
    assert(sendFriend(a.id, b.id))
    assert(answerFriend(b.id, a.id, true))
    assert.equal(palsOf(b.id)[0], a)
    assert.equal(palsOf(a.id)[0], b)
    assert.equal(palsOf(c.id).length, 0)
    assert(!sendInvite(c.id, firstRoom, b.id))
    assert(!sendInvite(a.id, firstRoom, c.id))
    assert(sendInvite(a.id, firstRoom, b.id))
    assert(!sendInvite(a.id, firstRoom, b.id))
    assert(!answerInvite(a.id, firstRoom, true))
    assert(!answerInvite(c.id, firstRoom, true))
    assert(!sailWithCrew(a.id, firstRoom))
    assert(answerInvite(b.id, firstRoom, false))
    assert(!sailWithCrew(a.id, firstRoom))
    assert(sendInvite(a.id, firstRoom, b.id))
    assert(withdrawInvite(a.id, firstRoom, b.id))
    assert(!answerInvite(b.id, firstRoom, true))
    assert(sendInvite(a.id, firstRoom, b.id))
    assert(answerInvite(b.id, firstRoom, true))
    assert.equal(joinedCrew(firstRoom).length, 1)
    assert(!sailWithCrew(b.id, firstRoom))
    p = sailWithCrew(a.id, firstRoom)
    assert(p && p.members.length === 2)
    assert(!sailWithCrew(a.id, firstRoom))
    assert(!sendInvite(a.id, firstRoom, b.id))
    assert(!sendInvite(a.id, firstRoom, c.id))
    assert(sendFriend(c.id, a.id))
    assert(answerFriend(a.id, c.id, true))
    assert(sendInvite(a.id, firstRoom, c.id))
    assert.equal(p.members.length, 2)
    assert(unlinkPlayer(c.id, a.id))
    assert(!answerInvite(c.id, firstRoom, true))
    assert(!mutual(a.id, c.id))
    assert(sendFriend(a.id, c.id))
    assert(answerFriend(c.id, a.id, true))
    assert(sendInvite(a.id, firstRoom, c.id))
    assert(answerInvite(c.id, firstRoom, true))
    assert.equal(sections(), 2)
    assert.equal(p.members.length, 3)
    assert(!answerInvite(c.id, firstRoom, true))
    const secondRoom = prepareRoom(b.id, 'Danau')
    assert(sendInvite(b.id, secondRoom, a.id))
    assert(answerInvite(a.id, secondRoom, true))
    assert(unlinkPlayer(a.id, b.id))
    assert.equal(joinedCrew(secondRoom).length, 0)
    assert.equal(p.members.length, 3)
    assert(!sailWithCrew(b.id, secondRoom))
    console.log(
      'OK  Permintaan dua arah, penolakan, pembatalan, undangan, bergabung, hapus pertemanan dan isolasi ruang',
    )
    db.projects.pop()
  }
  console.log(
    'OK  Teman, duplikasi, ukuran tim 1–8 anggota, kerusakan, penugasan, persetujuan, perakitan dan kepulangan',
  )

  startStory = savedStart
  console.log(
    'OK · Kelompok baru, tiga tantangan, persetujuan, galangan dan kepulangan',
  )
  p = db.projects[0]
  me = p.members[p.active]
  migrate()
  const eq = assert.equal
  const testForm = { isConnected: true }
  eq(p.wood + p.rock, 0)
  eq(p.built.join(''), '00000000')
  eq(pending().length, 1)
  const report = pending()[0]
  eq(leader(), true)
  eq(venue(hasHall()), 'Api Unggun')
  construct(0)
  eq(p.built[0], 0)
  p.active = report.m
  await submitWork(testForm, 'decision', report.id, {}, 'approve')
  eq(report.s, 3)
  eq(p.wood, 0)
  councilSubmit('call', null, { topic: 'test' }, testForm)
  eq(p.meetings.length, 0)
  p.active = p.lead
  await submitWork(testForm, 'decision', report.id, {}, 'approve')
  eq(report.s, 2)
  eq(p.wood, 6)
  eq(p.rock, 3)
  await submitWork(testForm, 'decision', report.id, {}, 'approve')
  eq(p.wood, 6)
  eq(p.rock, 3)
  construct(0)
  eq(p.built[0], 1)
  eq(p.wood, 1)
  eq(p.rock, 0)
  eq(venue(hasHall()), 'Balai Kru')
  console.log(
    'OK  Lahan awal, hak ketua, persetujuan tunggal, biaya pembangunan',
  )
  const a = p.tasks[0]
  const due = new Date(a.d + 'T23:59:59.999').getTime()
  eq(late(a, due), 0)
  eq(damage(a.site, due + 1000), 1)
  eq(damage(a.site, due + DAY + 1000), 2)
  p.active = a.m
  await submitWork(testForm, 'report', a.id, { body: 'Hasil awal' })
  eq(a.s, 3)
  eq(late(a, due + 5 * DAY), 0)
  const then = Date.now() - 1000 * 60
  historyOf(a).time = then
  p.active = p.lead
  await submitWork(
    testForm,
    'decision',
    a.id,
    { feedback: 'Tambahkan lokasi' },
    'revise',
  )
  eq(a.s, 4)
  assert(a.pause >= 60000)
  eq(late(a, due + 59999), 0)
  eq(p.wood, 1)
  p.active = a.m
  await submitWork(testForm, 'report', a.id, { body: 'Perbaikan' })
  eq(a.reports.length, 2)
  p.active = p.lead
  await submitWork(testForm, 'decision', a.id, {}, 'approve')
  eq(a.s, 2)
  eq(late(a, due + 3 * DAY), 0)
  eq(damage(a.site, due + DAY + 1000), 0)
  eq(p.wood, 6)
  eq(p.rock, 3)
  console.log('OK  Kerusakan bertahap, jeda penilaian, revisi, pemulihan')
  councilArrival()
  const r = liveMeeting()
  eq(r.place, true)
  eq('link' in r, false)
  eq(appendChat(r, 0, 'Belum hadir'), false)
  eq(appendChat(r, p.lead, '  '), false)
  eq(appendChat(r, p.lead, 'a'.repeat(501)), false)
  eq(appendChat(r, p.lead, '  Halo  '), true)
  eq(r.messages[0].text, 'Halo')
  councilSubmit('call', null, { topic: 'Duplikat' }, testForm)
  eq(p.meetings.length, 1)
  p.active = 0
  councilArrival()
  councilArrival()
  eq(r.attendees.length, 2)
  councilSubmit('finish', r.id, { decision: 'Terlalu cepat' }, testForm)
  eq(r.end, 0)
  p.active = p.lead
  councilSubmit('finish', r.id, { decision: 'Buat poster' }, testForm)
  eq(r.decision, 'Buat poster')
  eq(appendChat(r, 0, 'sudah berakhir'), false)
  eq(r.messages.length, 1)
  eq(liveMeeting(), undefined)
  eq(p.meetings[0].attendees.length, 2)
  db.en = true
  eq(nameOf(0), 'Crew Hall')
  eq(nameOf(2), 'Stone Hill')
  console.log('OK  Ruang suara, chat, kehadiran, notulen, bahasa')
  p = project('Pekan Seni', 'Seruni', [person('Rai'), person('Lea')])
  migrate()
  eq(p.built.join(''), '00000')
  eq(p.wood + p.rock, 0)
  eq(p.meetings.length, 0)
  eq(p.lead, 0)
  eq(db.projects[0].built[0], 1)
  console.log('OK  Proyek baru dan pemisahan data')
  // Each project tracks the greatest amount of land it has earned.
  eq(readyToSail(), false)
  p.members.push(person('Rio'), person('Kiki'))
  eq(growIsland(), 1)
  eq(lots.length, 6)
  const before = landScale
  const task = {
    id: uid(),
    s: 1,
    m: 1,
    site: 0,
    d: date(),
    pause: 0,
    h: 3,
    reports: [],
  }
  p.tasks.push(task)
  eq(growIsland(), 1)
  eq(lots.length, 7)
  assert(landScale > before)
  p.tasks.pop()
  eq(growIsland(), 0)
  eq(lots.length, 7)
  p.tasks.push(task)
  p.active = task.m
  await submitWork(testForm, 'report', task.id, { body: 'Jalur aman' })
  eq(readyToSail(), false)
  eq(fitPiece(1), false)
  eq(arriveHome(), false)
  let trips = 0
  startStory = (end) => {
    assert(end)
    trips++
  }
  p.active = p.lead
  await submitWork(testForm, 'decision', task.id, {}, 'approve')
  eq(readyToSail(), true)
  eq(trips, 1)
  const bank = [p.wood, p.rock].join()
  eq(shipReady(), false)
  eq(fitPiece(2), true)
  eq(fitPiece(2), false)
  eq(fitPiece(0), true)
  eq(shipCount(), 2)
  eq(arriveHome(), false)
  p = JSON.parse(JSON.stringify(p))
  eq(shipCount(), 2)
  eq(fitPiece(1), true)
  eq(shipReady(), true)
  eq(bank, [p.wood, p.rock].join())
  eq(arriveHome(), true)
  eq(arriveHome(), false)
  completeTrip()
  eq(trips, 1)
  for (let i = 1; i <= 40; i++) {
    p.tasks.push({ ...task, id: uid(), s: 0 })
    growIsland()
    eq(lots.length, Math.min(15, 5 + Math.ceil(distancePoints() / 4)))
    eq(lots.length, p.built.length)
    eq(readyToSail(), false)
  }
  eq(lots.length, 15)
  eq(p.reach, 40)
  const saved = JSON.stringify(p)
  storyAction('preview')
  assert(panorama.built.every((v) => v === 1))
  eq(JSON.stringify(p), saved)
  panorama = null
  for (let i = 0; i < 15; i++) {
    assert(cost(i).every((v) => v > 0))
    p.wood = 99
    p.rock = 99
    const [w, r] = cost(i)
    construct(i)
    eq(p.built[i], 1)
    eq(p.wood, 99 - w)
    eq(p.rock, 99 - r)
    construct(i)
    eq(p.built[i], 2)
    eq(p.wood, 99 - w - 8)
    eq(p.rock, 99 - r - 5)
  }
  p = db.projects[0]
  migrate()
  eq(lots.length, 8)
  eq(p.built[0], 1)
  eq(p.built[1], 0)
  console.log(
    'OK  Perluasan, 15 bangunan, peningkatan, isolasi pratinjau dan akhir cerita',
  )
  // Exercise IndexedDB attachment put/get/remove/prune/clear helpers.
  const blobStore = new Map()
  const defer = (fn) => Promise.resolve().then(fn)
  globalThis.indexedDB = {
    open() {
      const req = {}
      const storeDb = {
        objectStoreNames: { contains: () => true },
        close() {},
        transaction() {
          const tx = {}
          let scheduled = false
          const done = () => {
            if (scheduled) return
            scheduled = true
            defer(() => tx.oncomplete?.())
          }
          return Object.assign(tx, {
            objectStore() {
              return {
                put(val, k) {
                  blobStore.set(k, val)
                  done()
                  return { result: k }
                },
                get(k) {
                  done()
                  return { result: blobStore.get(k) }
                },
                delete(k) {
                  blobStore.delete(k)
                  done()
                },
                getAllKeys() {
                  const kr = { result: [...blobStore.keys()] }
                  defer(() => {
                    kr.onsuccess?.()
                    done()
                  })
                  return kr
                },
                clear() {
                  blobStore.clear()
                  done()
                },
              }
            },
          })
        },
      }
      defer(() => {
        req.result = storeDb
        req.onsuccess?.()
      })
      return req
    },
  }
  await attachment('keep-1', { name: 'a.png' })
  await attachment('orphan-1', { name: 'b.png' })
  await attachment('drop-1', { name: 'c.png' })
  eq((await attachment('keep-1')).name, 'a.png')
  eq(await removeAttachments(['drop-1']), 1)
  eq(blobStore.has('drop-1'), false)
  eq(await pruneAttachments(['keep-1']), 1)
  eq([...blobStore.keys()].join(','), 'keep-1')
  eq(await clearAttachments(), true)
  eq(blobStore.size, 0)
  delete globalThis.indexedDB
  console.log('OK  Penyimpanan, penghapusan, prune dan bersihkan lampiran IndexedDB')

  // Exercise Quick Demo preset, JSON export/import round-trip, validation & reset.
  let embarked = -1,
    openedPort = 0
  embark = (i) => {
    embarked = i
    db.idx = i
    p = db.projects[i]
    me = p.members[p.active]
    migrate()
  }
  openPort = () => {
    openedPort++
  }
  const demo = launchDemo()
  assert(embarked >= 0)
  eq(demo.voyage, 8)
  eq(demo.members.length, 4)
  eq(demo.tasks.length, 3)
  eq(demo.tasks.map((t) => t.s).join(','), '2,3,0')
  eq(myReviews().length, 1)
  eq(roleQueue().length, 1)
  eq(demo.decor.length, 1)
  eq(demo.members[0].gold, 120)
  const savedPlayerCount = net.players.length
  const snapshot = buildBackupJson()
  // Reject malformed / invalid JSON without corrupting current state.
  eq(importBackupText('{bad json').ok, false)
  eq(importBackupText('{"app":"bloomora","data":{"projects":"nope"}}').ok, false)
  eq(db.projects.length > 0, true)
  // Full reset clears local data and social links while preserving preferences.
  const prevCam = db.cam
  resetAllData()
  eq(db.projects.length, 0)
  eq(net.players.length, 0)
  eq(db.cam, prevCam)
  assert(openedPort > 0)
  // Import restores projects, tasks, decorations, and social directory cleanly.
  eq(importBackupText(snapshot).ok, true)
  eq(p.name, 'Tim Bloomora')
  eq(p.tasks.length, 3)
  eq(net.players.length, savedPlayerCount)
  eq(p.decor.length, 1)
  console.log('OK  Mode demo 1-klik, ekspor/impor JSON tervalidasi, dan reset data')

  // Exercise Guided Demo Mode autofill & state-driven step progression.
  eq(demoFill('signup'), '')
  demoGuide.active = true
  portOpen = true
  draft = { stage: 'signup', name: '', av: 0 }
  assert(demoFill('signup').length > 0)
  assert(demoFill('find').length > 0)
  assert(demoFill('room').length > 0)
  assert(demoFill('taskTitle', 0).length > 0)
  assert(demoFill('reportBody', { s: 1 }).length > 0)
  assert.notEqual(
    demoFill('reportBody', { s: 1 }),
    demoFill('reportBody', { s: 4 }),
  )
  assert.notEqual(
    demoFill('reviewNote', { reports: [{}] }),
    demoFill('reviewNote', { reports: [{}, {}] }),
  )
  eq(currentDemoStep().step, 1)
  portOpen = false
  eq(currentDemoStep().step, 8) // Tim Bloomora has task[1] in review (s=3)
  demoGuide.active = false
  eq(currentDemoStep(), null)
  eq(demoFill('taskTitle', 0), '')
  console.log('OK  Mode demo terpandu: autofill kontekstual dan panduan langkah otomatis')
}
vm.runInContext('(' + verify.toString() + ')()', realm).catch((e) => {
  console.error(e)
  process.exitCode = 1
})
