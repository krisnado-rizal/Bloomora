function review() {
  const mine = myReviews(),
    queue = pending().filter((a) => !canReview(a))
  modal(
    t('Laporan masuk', 'Review inbox'),
    <>
      {mine.length > 0 && (
        <>
          <h3>
            {I('FileText', 18)} {t('Perlu kamu tinjau', 'For you to review')} ·{' '}
            {mine.length}
          </h3>
          {viewList(mine.map((a) => quest(a)))}
        </>
      )}
      {queue.length > 0 && (
        <>
          <h3>{t('Menunggu peninjau lain', 'Awaiting other reviewers')}</h3>
          {queue.map((a) => (
            <div className="waitingReview" key={a.id}>
              {quest(a)}
              {btn(
                'asReviewer:' + a.id,
                t('Tinjau sebagai ', 'Review as ') + reviewerName(a),
                'soft wide',
              )}
            </div>
          ))}
        </>
      )}
      {!mine.length &&
        !queue.length &&
        empty(t('Semua laporan sudah diperiksa', 'No pending reports'))}
      {btn('nav:1', t('Lihat tugas', 'View tasks'), 'more')}
    </>,
  )
}
function detailedTime(n) {
  return new Date(n).toLocaleString(t('id-ID', 'en-GB'), {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}
function reports(a) {
  return viewList(
    a.reports
      .slice()
      .reverse()
      .map((r, j) => (
        <>
          <div className="paper">
            <b>
              {t('Laporan', 'Report')} #{a.reports.length - j} ·{' '}
              {esc(p.members[r.m].name)}
            </b>
            <small>{detailedTime(r.time)}</small>
            <p>{esc(r.body)}</p>
            {r.link && validLink(r.link) ? (
              <>
                <a
                  className="source soft"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={esc(r.link)}
                >
                  {I('ExternalLink', 16)}
                  {t('Buka tautan', 'Open link')}
                </a>
              </>
            ) : (
              ''
            )}
            {r.file ? <Attachment file={r.file} /> : ''}
            {r.reviewed ? (
              <>
                <div className="response">
                  {I(r.ok ? 'CircleCheck' : 'Pencil', 17)}{' '}
                  <b>
                    {esc(p.members[r.reviewer].name)} ·{' '}
                    {r.ok ? t('Disetujui', 'Approved') : t('Revisi', 'Revise')}
                  </b>
                  <small>{detailedTime(r.reviewed)}</small>
                  <p>{esc(r.feedback)}</p>
                </div>
              </>
            ) : (
              ''
            )}
          </div>
        </>
      )),
  )
}
function detail(a) {
  if (!a) return
  let mine = a.m === p.active,
    active = a.s !== 2 && a.s !== 3,
    d = late(a),
    [w, s] = gain(a)
  let action = ''
  if (active && mine && (!leader() || missionIsland())) {
    action = !here(a.site)
      ? btn(
          'visit:' + a.site + ':' + a.id,
          <>
            {I('Footprints')}
            {t('Jalan ke ', 'Walk to ')}
            {nameOf(a.site)}
          </>,
          'green wide',
        )
      : a.s === 0
        ? btn(
            'begin:' + a.id,
            <>
              {I('Play')}
              {t('Mulai misi', 'Start quest')}
            </>,
            'green wide',
          )
        : btn(
            'write:' + a.id,
            <>
              {I('Send', 17)}
              {missionIsland()
                ? a.s === 4
                  ? t('Perbaiki laporan', 'Revise report')
                  : t('Kirim hasil', 'Submit work')
                : a.core && !a.solved
                  ? t('Lanjutkan misi', 'Continue quest')
                  : t('Kirim laporan', 'Submit report')}
            </>,
            'green wide',
          )
  }
  if (active && mine && leader() && !missionIsland())
    action = (
      <>
        <p>
          {t(
            'Alihkan misi lama ini ke anggota melalui Edit misi.',
            'Use Edit quest to reassign this legacy quest to a member.',
          )}
        </p>
      </>
    )
  if (active && !mine)
    action = btn(
      'playAs:' + a.id,
      <>
        {I('Footprints', 18)}
        {t('Main sebagai ', 'Play as ')}
        {esc(p.members[a.m].name)}
      </>,
      'green wide',
    )
  if (a.s === 3)
    action = canReview(a) ? (
      <>
        <form data-form={'decision:' + a.id}>
          <label>
            {t('Catatan peninjau', 'Review notes')}
            <textarea
              maxLength="900"
              name="feedback"
              defaultValue={esc(demoFill('reviewNote', a))}
              placeholder={t(
                'Wajib untuk permintaan revisi',
                'Required for revision requests',
              )}
            />
          </label>
          <div className="spread">
            <button value="revise" className="soft">
              {I('Pencil', 16)} {t('Minta revisi', 'Revise')}
            </button>
            <button value="approve" className="green">
              {I('Check')} {t('Setujui', 'Approve')}
            </button>
          </div>
        </form>
      </>
    ) : (
      btn(
        'asReviewer:' + a.id,
        <>
          {I('Crown', 17)}
          {t('Tinjau sebagai ', 'Review as ')}
          {reviewerName(a)}
        </>,
        'green wide',
      )
    )
  modal(
    esc(a.title),
    <div className="detailBody">
      <div className="detailHead">
        <div className="detailOwner">
          {ava(p.members[a.m], 44)}
          <div className="detailWho">
            <b>{esc(p.members[a.m].name)}</b>
            {missionIsland() ? (
              <small className="reviewerName">
                {I('Crown', 13)}
                {reviewLabel(a)}
              </small>
            ) : (
              <small>{role(a.m)}</small>
            )}
          </div>
        </div>
        <div className="detailTags">
          {stateTag(a)}
          <span className={'rank r' + a.r}>
            {I('Flag', 12)} {ranks()[a.r]}
          </span>
        </div>
      </div>

      {missionIsland() ? (
        jobHint(a)
      ) : a.part != null ? (
        <div className="partInfo">
          {partPic(a.part)}
          {a.core
            ? t('Komponen · ', 'Component · ')
            : t('Mendukung · ', 'Supports · ')}
          {tr(parts[a.part])}
        </div>
      ) : null}

      <div className="detailMeta">
        <div className="metaTile">
          <span className="metaLabel">
            {I('MapPin', 14)} {t('Lokasi', 'Location')}
          </span>
          <b>{nameOf(a.site)}</b>
        </div>
        <div className="metaTile">
          <span className="metaLabel">
            {I('CalendarClock', 14)} {t('Tenggat', 'Due')}
          </span>
          <b>
            <DueDate task={a} />
          </b>
          <Countdown task={a} />
        </div>
        <div className="metaTile">
          <span className="metaLabel">
            {I('Clock3', 14)} {t('Estimasi', 'Estimate')}
          </span>
          <b>
            {a.h} {t('jam', 'h')}
          </b>
        </div>
        <div className="metaTile">
          <span className="metaLabel">
            {I('Coins', 14)} {t('Hadiah', 'Reward')}
          </span>
          <b>
            +{a.h * 10} XP · +{a.h * 5} {t('koin', 'coins')}
          </b>
        </div>
      </div>

      {a.meeting
        ? btn(
            'meetMinutes:' + a.meeting,
            <>
              {I('NotebookText', 16)}
              {t('Buka catatan kru', 'Crew notes')}
            </>,
            'soft wide',
          )
        : null}

      {a.note ? (
        <div className="detailNote">
          <small>{t('Catatan tugas', 'Task notes')}</small>
          <p className="note">{esc(a.note)}</p>
        </div>
      ) : null}

      {d && !missionIsland() ? (
        <div className="dangerText">
          {stateName(a.site)} · {t('Terlambat ', 'Late by ')}
          {d}
          {t(' hari', ' day(s)')}
        </div>
      ) : null}

      {a.s === 3 ? (
        <div className="pauseBanner">
          {I('Clock3', 16)}
          <span>
            {t(
              'Waktu keterlambatan dibekukan selama laporan ditinjau.',
              'The late timer is paused during review.',
            )}
          </span>
        </div>
      ) : null}

      {a.pause > 0 && active && !missionIsland() ? (
        <small>
          {t('Batas setelah jeda penilaian', 'Deadline after review pause')} ·{' '}
          {detailedTime(deadline(a))}
        </small>
      ) : null}

      {!missionIsland() ? (
        <div className="loot">
          {amt(1, w)} {amt(2, s)} {amt(0, a.h * 5)} {amt(3, a.h * 10)} XP
        </div>
      ) : null}

      {a.reports.length ? (
        <div className="detailReports">
          <h3>
            {I('FileText', 16)} {t('Riwayat laporan', 'Report history')} (
            {a.reports.length})
          </h3>
          {reports(a)}
        </div>
      ) : null}

      <div className="detailActions">
        {action}
        <div className="detailFoot">
          {leader() && a.s < 2
            ? btn(
                'edit:' + a.id,
                <>
                  {I('Pencil', 16)}
                  {t('Edit tugas', 'Edit task')}
                </>,
                'more',
              )
            : null}
          {btn(
            'nav:1',
            <>
              {I('Columns3', 16)}
              {t('Lihat semua tugas', 'All tasks')}
            </>,
            'more',
          )}
        </div>
      </div>
    </div>,
    'detailPanel',
  )
}
function reportForm(a) {
  if (
    !a ||
    (leader() && !missionIsland()) ||
    a.m !== p.active ||
    ![1, 4].includes(a.s) ||
    !here(a.site)
  )
    return
  if (a.core && !a.solved && !missionIsland()) return puzzle(a)
  const d =
    a.draft || (a.s === 4 && historyOf(a)?.m === a.m ? historyOf(a) : null)
  const editor = form(
    'report:' + a.id,
    <>
      <label>
        {t('Hasil pengerjaan', 'Work summary')}
        <textarea
          required
          rows="4"
          name="body"
          maxLength="2400"
          placeholder={t(
            'Apa yang sudah kamu kerjakan?',
            'What did you complete?',
          )}
          defaultValue={
            missionIsland()
              ? esc(d?.body || demoFill('reportBody', a))
              : a.core && a.solved && a.s !== 4
                ? esc(recovery[a.part].proof)
                : ''
          }
        />
      </label>
      <label>
        {t('Tautan hasil (opsional)', 'Work link (optional)')}
        <input
          type="url"
          name="link"
          defaultValue={esc(d?.link || demoFill('reportLink', a))}
          maxLength="700"
          placeholder="https://"
        />
      </label>
      <label>
        {t('Lampiran lokal (opsional)', 'Local attachment (optional)')}
        <input
          type="file"
          name="file"
          accept="image/png,image/jpeg,image/webp,application/pdf"
        />
        <small>PNG, JPG, WebP, PDF · 5 MB</small>
      </label>
      <small role="alert" id="fileError" className="red" />
    </>,
    missionIsland()
      ? t('Lanjut ke permainan', 'Play to submit')
      : t('Kirim ke ketua', 'Send to lead'),
    btn('task:' + a.id, t('Batal', 'Cancel'), 'soft'),
  )
  modal(
    t('Kirim laporan', 'Submit report'),
    missionIsland() ? (
      <BloomoraUI.Region
        name="submitGame"
        editor={
          <>
            <div className="sendStage">
              <b>1 / 3</b> {esc(a.title)}
            </div>
            {a.s === 4 ? (
              jobHint(a)
            ) : (
              <p>
                {t('Hadiah setelah disetujui · ', 'Reward after approval · ')}
                {rewardText(a.part)}.
              </p>
            )}
            <small className="reviewerName">{reviewLabel(a)}</small>
            {editor}
          </>
        }
      />
    ) : (
      <>
        <p>
          {esc(a.title)} · {nameOf(a.site)}
        </p>
        {editor}
      </>
    ),
  )
}
async function submitWork(f, type, k, v, choice) {
  let a = p.tasks.find((a) => a.id === k)
  if (!a || !doc.open || !f.isConnected) return
  const now = Date.now()
  if (!missionIsland() && a.core && !a.solved) return
  if (type === 'report') {
    if (
      (leader() && !missionIsland()) ||
      a.m !== p.active ||
      ![1, 4].includes(a.s) ||
      !here(a.site)
    )
      return
    if (!v.body) {
      f.elements.body.setCustomValidity(
        t('Tulis hasil pekerjaan', 'Describe the result'),
      )
      return f.reportValidity()
    }
    if (v.link && !validLink(v.link)) {
      f.elements.link.setCustomValidity('http:// / https://')
      return f.reportValidity()
    }
    if (missionIsland()) {
      if (choice !== 'dispatch') return prepareDelivery(f, a, v)
      if (!a.solved || dispatchOrder?.a !== a || dispatchOrder?.f !== f) return
    }
    let r = {
      m: p.active,
      body: v.body,
      link: v.link,
      time: now,
    }
    if (v.file?.name) {
      if (
        !['image/jpeg', 'image/png', 'image/webp', 'application/pdf'].includes(
          v.file.type,
        ) ||
        v.file.size > 5242880 ||
        !v.file.size
      ) {
        $('#fileError').textContent = t(
          'Pilih gambar/PDF valid maksimal 5 MB.',
          'Choose a valid image/PDF up to 5 MB.',
        )
        return
      }
      r.file = {
        id: uid() + uid(),
        name: v.file.name,
      }
      let submit = f.querySelector('.green')
      submit.disabled = true
      try {
        await attachment(r.file.id, v.file)
      } catch {
        if (f.isConnected) {
          $('#fileError').textContent = t(
            'Gagal menyimpan. Coba file lebih kecil.',
            'Storage failed. Try a smaller file.',
          )
          submit.disabled = false
        }
        return
      }
      if (!doc.open || !f.isConnected) return
    }
    r.time = Date.now()
    delete a.draft
    a.reports.push(r)
    a.s = 3
    log(['mengirim laporan', 'submitted a report'], a.title)
    render()
    detail(a)
    sound(1)
    return
  }
  if (
    type !== 'decision' ||
    !canReview(a) ||
    a.s !== 3 ||
    !['approve', 'revise'].includes(choice)
  )
    return
  const ok = choice === 'approve'
  if (!ok && !v.feedback) {
    f.elements.feedback.setCustomValidity(
      t('Tuliskan bagian yang perlu diperbaiki', 'Explain what needs changing'),
    )
    return f.reportValidity()
  }
  let r = historyOf(a)
  if (!r || r.m !== a.m || r.m === p.active || r.reviewed) return
  Object.assign(r, {
    reviewed: now,
    ok,
    feedback: v.feedback,
    reviewer: p.active,
  })
  a.pause += Math.max(0, now - r.time)
  if (!ok) {
    a.s = 4
    if (missionIsland()) a.solved = false
    log(['meminta revisi', 'requested changes'], a.title)
    render()
    if (missionIsland()) return revisionDialog(a)
    detail(a)
    return
  }
  let [w, s] = gain(a)
  a.s = 2
  a.paid = true
  if (!missionIsland()) {
    p.wood += w
    p.rock += s
  }
  p.members[a.m].xp += a.h * 10
  p.members[a.m].gold += a.h * 5
  log(['menyetujui laporan', 'approved report'], a.title)
  go(0)
  if (missionIsland() && !earned(a.part)) {
    World.burst(a.site)
    sound(3)
    build()
    toast(
      '+1 ' +
        material(a.part) +
        ' · +' +
        a.h * 5 +
        ' ' +
        t('koin', 'coins'),
    )
    return
  }
  if (a.core) return startStory(false, a)
  if (readyToSail()) return completeTrip()
  World.burst(a.site)
  celebrate()
  sound(3)
  toast(
    t('Disetujui! +', 'Approved! +') +
      w +
      t(' kayu · +', ' wood · +') +
      s +
      t(' batu · Buka Galangan', ' stone · Open Shipyard'),
  )
}
function trackerDialog() {
  modal(
    t('Misi saya', 'My quests'),
    viewList(
      p.tasks.filter((a) => a.m === p.active && a.s !== 2).map((a) => quest(a)),
    ) || empty(),
  )
}
function jobHint(a) {
  const r = historyOf(a)
  if (a.s === 2)
    return (
      <>
        <div className="partInfo">
          {shortReward(a)}
          {I('CircleCheck')}
          {t('Terkumpul', 'Collected')}
        </div>
      </>
    )
  if (a.s === 3)
    return (
      <>
        <div className="partInfo">
          {shortReward(a)}
          <small>{t('Menunggu persetujuan', 'Pending review')}</small>
        </div>
      </>
    )
  if (a.s === 4)
    return (
      <>
        <div className="repairNote">
          {partPic(a.part)}
          <div>
            <b>
              {t('Pembuatan tertunda', 'Crafting on hold')} ·{' '}
              {component(a.part)}
            </b>
            <p>{esc(r?.feedback)}</p>
            <small>
              {t(
                'Perbaiki hasilmu, lalu kirim ulang untuk mendapatkan ',
                'Revise and resubmit to earn ',
              ) + material(a.part).toLowerCase()}
              .
            </small>
          </div>
        </div>
      </>
    )
  return (
    <>
      <div className="jobBrief">
        {partPic(a.part)}
        <div>
          <b>
            {t('Selesaikan “', 'Complete “')}
            {esc(a.title)}
            {t('” agar kru mendapat ', '” to earn ')}
            {material(a.part).toLowerCase()}
            {t(' untuk membuat ', ' for the ')}
            {component(a.part).toLowerCase()}.
          </b>
          <small>
            {t(
              'Saat hasilmu siap, pilih Kirim hasil. Mainkan tantangan singkat lalu kirim laporan ke peninjau.',
              'Prepare your work, play a short game when submitting and wait for approval.',
            )}
          </small>
        </div>
      </div>
    </>
  )
}
function revisionDialog(a) {
  modal(
    t('Perlu perbaikan', 'Changes needed'),
    <>
      {jobHint(a)}
      <h3>{esc(a.title)}</h3>
      {btn(
        'playAs:' + a.id,
        <>
          {I('Pencil', 16)}
          {t('Perbaiki sebagai ', 'Revise as ')}
          {esc(p.members[a.m].name)}
        </>,
        'green wide',
      )}
      {btn('nav:1', t('Daftar tugas', 'Task list'), 'more')}
    </>,
  )
}
function Attachment({ file }) {
  const [opened, open] = BloomoraUI.useState(false)
  const [preview, setPreview] = BloomoraUI.useState(null)
  BloomoraUI.useEffect(() => {
    if (!opened) return
    let alive = true,
      url
    attachment(file.id)
      .then((blob) => {
        if (!alive) return
        if (!blob) throw Error()
        url = URL.createObjectURL(blob)
        setPreview({ url, image: blob.type.startsWith('image/') })
      })
      .catch(() => {
        if (alive) setPreview({ error: true })
      })
    return () => {
      alive = false
      if (url) URL.revokeObjectURL(url)
    }
  }, [file.id, opened])
  if (!opened)
    return (
      <button type="button" className="soft wide" onClick={() => open(true)}>
        {I('Paperclip', 16)}
        {file.name}
      </button>
    )
  if (!preview)
    return (
      <small role="status">
        {t('Membuka lampiran…', 'Opening attachment…')}
      </small>
    )
  if (preview.error)
    return (
      <small role="alert">
        {t('Lampiran lokal tidak tersedia', 'Local file unavailable')}
      </small>
    )
  return (
    <>
      <a href={preview.url} download={file.name} className="source soft">
        {t('Unduh lampiran', 'Download attachment')}
      </a>
      {preview.image ? (
        <img src={preview.url} alt={file.name} className="proof" />
      ) : (
        <iframe src={preview.url} title={file.name} className="proof pdf" />
      )}
    </>
  )
}
