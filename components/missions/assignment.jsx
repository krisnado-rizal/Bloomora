function editTask(k, site = 0, source = null) {
  if (missionIsland()) return customOrder(k, source)
  if (!leader()) return profile()
  if (p.members.length < 2)
    return modal(
      t('Tambah anggota dulu', 'Add a member first'),
      <>
        <p>
          {t(
            'Ketua memeriksa laporan. Tambahkan anggota untuk menerima misi.',
            'The lead reviews reports. Add a member to assign a quest.',
          )}
        </p>
        {btn(
          'member:new',
          <>
            {I('UserPlus')}
            {t('Undang teman', 'Invite friends')}
          </>,
          'green wide',
        )}
      </>,
    )
  const a = p.tasks.find((a) => a.id === k) || {
    m: p.members.length === 1 ? 0 : (p.active + 1) % p.members.length,
    site,
    h: 2,
    r: 1,
    d: date(1),
    title: '',
    note: '',
  }
  modal(
    k === 'new'
      ? t('Tugas pelayaran', 'Sailing duty')
      : t('Detail Misi', 'Quest Details'),
    form(
      'task:' + k,
      <>
        {source ? (
          <>
            <input type="hidden" name="meeting" value={source.id} />
            <div className="fromMeet">
              {I('MessagesSquare', 17)} {esc(source.topic)}
            </div>
          </>
        ) : (
          ''
        )}
        {a.core ? (
          <>
            <div className="partInfo">
              {partPic(a.part)}
              {esc(parts[a.part])}
            </div>
          </>
        ) : (
          select(
            'part',
            t('Mendukung bagian kapal', 'Supports ship part'),
            parts.map(tr),
            a.part ?? 0,
          )
        )}
        {field(
          'title',
          t('Nama misi', 'Quest title'),
          source ? source.decision.split('\n')[0].slice(0, 80) : a.title,
          'text',
          80,
        )}
        <div className="pair">
          {select(
            'm',
            t('Penanggung jawab', 'Assignee'),
            p.members.map((m) => m.name),
            a.m,
          )}
          {select(
            'site',
            t('Lokasi', 'Location'),
            lots.map((l, i) =>
              p.built[i] ? nameOf(i) : nameOf(i) + ' → ' + tr(l.name),
            ),
            a.site,
          )}
          {field('d', t('Tenggat', 'Due date'), a.d, 'date')}
          {field(
            'clock',
            t('Jam lokal', 'Local time'),
            a.clock || '23:59',
            'time',
          )}
          {field('h', t('Estimasi (jam)', 'Estimate (hours)'), a.h, 'number')}
          {select('r', t('Prioritas', 'Priority'), ranks(), a.r)}
          <div className="reward">
            <BloomoraUI.Region name="reward">
              {a.paid ? t('Hadiah sudah diterima', 'Already rewarded') : ''}
            </BloomoraUI.Region>
          </div>
        </div>
        <label>
          {t('Catatan', 'Notes')}
          <textarea
            name="note"
            maxLength="800"
            defaultValue={esc(source ? source.decision.slice(0, 800) : a.note)}
          />
        </label>
        <div id="capacity">
          <BloomoraUI.Region name="capacity"></BloomoraUI.Region>
        </div>
      </>,
      t('Simpan misi', 'Save quest'),
      a.id && !a.core
        ? icon('delete:' + k, 'Trash2', t('Hapus', 'Delete'), 'icon red')
        : '',
    ),
  )
  let assignee = $('dialog [name=m]')
  assignee.options[p.lead].disabled = true
  if (+assignee.value === p.lead)
    assignee.value = (p.lead + 1) % p.members.length
  capacityPreview(a.id ? a : null)
}
function capacityPreview(a) {
  let f = $('dialog form'),
    i = +f.elements.m.value,
    h = +f.elements.h.value,
    m = p.members[i],
    sum = load(i) - (a?.m === i && a.s !== 2 ? a.h : 0) + h
  BloomoraUI.show(
    'capacity',
    <>
      <small className={sum > m.cap ? 'red' : ''}>
        {esc(m.name)} · {sum}/{m.cap} {t('jam', 'hours')}{' '}
        {sum > m.cap ? t('· Melebihi kapasitas', '· Over capacity') : ''}
      </small>
    </>,
  )
  if (!a?.paid)
    BloomoraUI.show(
      'reward',
      <>
        {amt(
          1,
          gain({
            h,
          })[0],
        )}{' '}
        {amt(
          2,
          gain({
            h,
          })[1],
        )}
      </>,
    )
}
const unresolved = (a) => [0, 1, 4].includes(a.s)
const ordersFor = (i) => p.tasks.filter((a) => a.part === i)
const atStation = (i) => p.tasks.filter((a) => a.site === i)
const missingParts = () => neededParts().filter(shortage)
const openLedger = () => go(1)
function nextPart() {
  const missing = missingParts()
  return (missing.length ? missing : neededParts()).sort(
    (a, b) => ordersFor(a).length - ordersFor(b).length,
  )[0]
}
function assignmentSite(part, task) {
  if (task?.part === part && task.site > 0) return task.site
  const base = 1 + part
  const free = (i) => !p.tasks.some((a) => a !== task && a.site === i)
  if (free(base)) return base
  for (let i = 5; i < lots.length; i++) if (free(i)) return i
  return base
}
function setDeadline(k, el) {
  const f = el.closest('form')
  if (!f) return
  const d = new Date()
  if (k === 'tomorrow') {
    d.setDate(d.getDate() + 1)
    d.setHours(17, 0, 0, 0)
  } else d.setTime((Math.ceil(Date.now() / 60000) + Number(k)) * 60000)
  f.elements.d.value = localDay(d)
  f.elements.clock.value = wallClock(d)
  for (const el of f.elements) el.setCustomValidity?.('')
}
function saveOrder(f, k, v) {
  if (!v.title) {
    f.elements.title.setCustomValidity(
      t('Isi nama tugas.', 'Enter a task name.'),
    )
    return f.reportValidity()
  }
  let a = p.tasks.find((item) => item.id === k)
  if (
    !leader() ||
    !v.d ||
    !v.clock ||
    (a && ![0, 1, 4].includes(a.s)) ||
    !p.members[+v.m] ||
    !Number.isInteger(+v.m) ||
    v.m === '' ||
    (+v.m === p.lead && (!validReviewer(+v.reviewer) || v.reviewer === '')) ||
    (a?.reports?.length &&
      (+v.m !== a.m || (+v.m === p.lead && +v.reviewer !== reviewerFor(a)))) ||
    !neededParts().includes(+v.part)
  )
    return
  const changed = !a || v.d !== a.d || v.clock !== a.clock
  if (changed && (!Number.isFinite(deadline(v)) || deadline(v) <= Date.now())) {
    f.elements.clock.setCustomValidity(
      t(
        'Pilih tanggal dan jam yang belum lewat.',
        'Choose a future date and time.',
      ),
    )
    return f.reportValidity()
  }
  const nextSite = assignmentSite(+v.part, a)
  if (!a) {
    a = {
      id: uid(),
      s: 0,
      paid: false,
      core: true,
      reports: [],
      pause: 0,
    }
    p.tasks.push(a)
    if (p.meetings.some((r) => r.id === v.meeting && r.end))
      a.meeting = v.meeting
  }
  if (changed) {
    a.pause = 0
    delete a.notified
  }
  if (+v.m !== a.m || a.part !== +v.part) {
    delete a.draft
    delete a.notified
  }
  if (+v.m === p.lead) a.reviewer = +v.reviewer
  else delete a.reviewer
  Object.assign(a, {
    title: v.title,
    note: v.note || '',
    m: +v.m,
    site: nextSite,
    part: +v.part,
    h: +v.h,
    r: +v.r,
    d: v.d,
    clock: v.clock,
    solved: false,
  })
  p.unbriefed = false
  // Retain installed sections whose material requirements are still met.
  const installed = shipMask()
  p.ship = neededParts()
    .filter(earned)
    .reduce((mask, i) => mask | (installed & (1 << i)), 0)
  p.homecoming = 0
  log(
    k === 'new' ? ['membagi tugas', 'assigned'] : ['mengedit tugas', 'updated'],
    a.title,
  )
  advanceFrontier()
  go(1)
}

// Lead tasks are opt-in. A different crew member signs off, per task.
// Project leads still handle all ordinary assignments.
const validReviewer = (i) =>
  Number.isInteger(i) && i !== p.lead && !!p.members[i]
function reviewerFor(a) {
  if (a.m !== p.lead) return p.lead
  if (!missionIsland()) return -1
  return validReviewer(a.reviewer)
    ? a.reviewer
    : p.members.findIndex((_, i) => validReviewer(i))
}
const canReview = (a) => a.m !== p.active && reviewerFor(a) === p.active
const myReviews = () => pending().filter(canReview)
const reviewerName = (a) => esc(p.members[reviewerFor(a)]?.name)
const reviewLabel = (a) => t('Peninjau · ', 'Reviewer · ') + reviewerName(a)

function customOrder(k, source = null, chosenPart) {
  const a = p.tasks.find((task) => task.id === k)
  if (!leader() || (a && !unresolved(a))) return
  if (p.members.length < 2) return inviteFriends()
  modal(
    <>
      {I('Flag', 21)}
      {a
        ? t('Edit tugas', 'Edit duty')
        : p.tasks.length
          ? t('Bagi tugas', 'Assign work')
          : t('Bagi tugas pertama', 'First assignment')}
    </>,
    <AssignmentForm
      task={a}
      taskId={k}
      source={source}
      initialPart={chosenPart ?? a?.part ?? nextPart()}
    />,
    'assignment',
  )
}

function MemberChoices({ name, options, selected, choose, label }) {
  return (
    <fieldset className="orderChoices">
      <legend>{label}</legend>
      <div>
        {options.map((i) => {
          const user = p.members[i]
          return (
            <label key={i}>
              <input
                type="radio"
                name={name}
                value={i}
                checked={selected === i}
                onChange={() => choose(i)}
                required
              />
              <span>
                {ava(user, 28)}
                <b>
                  {esc(user.name)}
                  {i === p.lead ? t(' · Ketua', ' · Lead') : ''}
                </b>
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

function AssignmentForm({ task: a, taskId, source, initialPart }) {
  const others = p.members.map((m, i) => i).filter(validReviewer)
  const unassigned = (i) => Number(p.tasks.some((job) => job.m === i))
  const suggested = [...others].sort(
    (x, y) => unassigned(x) - unassigned(y) || load(x) - load(y),
  )[0]
  const [member, setMember] = BloomoraUI.useState(a?.m ?? suggested)
  const [reviewer, setReviewer] = BloomoraUI.useState(
    validReviewer(a?.reviewer) ? a.reviewer : suggested,
  )
  const [part, setPart] = BloomoraUI.useState(initialPart)
  const [hours, setHours] = BloomoraUI.useState(a?.h ?? 2)
  const [rank, setRank] = BloomoraUI.useState(a?.r ?? 1)
  const count = ordersFor(part).filter((job) => job !== a).length
  const projected = load(member) - (a?.m === member ? a.h : 0) + Number(hours)
  const locked = !!a?.reports.length
  return (
    <>
      {!p.tasks.length && (
        <div className="newIntro">
          {sailIcon(31)}
          <span>
            <b>
              {t('Kerusakan', 'Damage')} · {issueSummary()}
            </b>
            <br />
            {t(
              'Tulis pekerjaan kelompokmu. Bahan diperoleh setelah laporan disetujui.',
              'Assign real work. Approval earns the material.',
            )}
          </span>
        </div>
      )}
      <form data-form={'task:' + taskId} className="orderForm">
        {source && <input name="meeting" type="hidden" value={source.id} />}
        <label>
          {t('Nama tugas', 'Task name')}
          <input
            maxLength={80}
            name="title"
            required
            placeholder={t(
              'Misalnya, susun materi presentasi',
              'For example, draft the presentation',
            )}
            defaultValue={esc(
              a?.title ??
                source?.decision.split('\n')[0].slice(0, 80) ??
                demoFill('taskTitle', part),
            )}
          />
        </label>
        <MemberChoices
          label={t('Penanggung jawab', 'Assigned to')}
          name="m"
          options={locked ? [member] : [...others, p.lead]}
          selected={member}
          choose={setMember}
        />
        {member === p.lead ? (
          <div className="reviewChoice" aria-live="polite">
            <MemberChoices
              label={t('Peninjau laporan ketua', 'Lead’s reviewer')}
              name="reviewer"
              options={locked ? [reviewer] : others}
              selected={reviewer}
              choose={setReviewer}
            />
            <small>
              {I('CircleCheck', 16)}
              {t(
                'Ketua ikut bekerja. Hanya ',
                'The lead is contributing. Only ',
              )}
              {esc(p.members[reviewer].name)}
              {t(' yang bisa menilai tugas ini.', ' can review this task.')}
            </small>
          </div>
        ) : (
          <small className="reviewerName">
            {I('Crown', 15)}
            {reviewLabel({ m: member })}
          </small>
        )}
        <div className="timePair">
          <label>
            {t('Tanggal tenggat', 'Due date')}
            <input
              type="date"
              required
              name="d"
              defaultValue={a?.d || demoFill('taskDate') || date(1)}
            />
          </label>
          <label>
            {t('Jam lokal', 'Local time')}
            <input
              required
              type="time"
              name="clock"
              defaultValue={a?.clock || demoFill('taskClock') || '17:00'}
            />
          </label>
        </div>
        <div className="quickTime">
          {btn('offset:30', '+30 ' + t('menit', 'min'), 'smallChip')}
          {btn('offset:60', '+1 ' + t('jam', 'hour'), 'smallChip')}
          {btn(
            'offset:tomorrow',
            t('Besok 17.00', 'Tomorrow 17:00'),
            'smallChip',
          )}
        </div>
        <fieldset className="rewards">
          <legend>{t('Bahan untuk kapal', 'Ship material')}</legend>
          <div style={{ '--sections': sections() }}>
            {neededParts().map((i) => (
              <label key={i}>
                <input
                  type="radio"
                  name="part"
                  value={i}
                  checked={i === part}
                  onChange={() => setPart(i)}
                />
                <span>
                  {partPic(i)}
                  <b>{material(i)}</b>
                  <small>{component(i)}</small>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="suggestion">
          {I('MapPin', 15)}
          <span id="assignedSite">
            {nameOf(assignmentSite(part, a))} ·{' '}
            {count < required(part)
              ? t('Tugas ', 'Assignment ') +
                (count + 1) +
                '/' +
                required(part) +
                ' · ' +
                material(part)
              : t('Tugas tambahan untuk ', 'Extra work for ') + component(part)}
          </span>
        </div>
        <label>
          {t('Hasil yang diharapkan', 'Expected outcome')}
          <textarea
            rows={2}
            name="note"
            maxLength={800}
            defaultValue={esc(
              a?.note ??
                source?.decision.slice(0, 800) ??
                demoFill('taskNote', part),
            )}
          />
        </label>
        <div className="orderOptions">
          <label>
            {t('Estimasi (jam)', 'Estimate (h)')}
            <input
              type="number"
              name="h"
              value={hours}
              min={1}
              max={999}
              required
              onChange={(e) => setHours(e.target.value)}
            />
          </label>
          <fieldset className="orderChoices orderRank">
            <legend>{t('Prioritas', 'Priority')}</legend>
            <div>
              {ranks().map((name, i) => (
                <label key={i}>
                  <input
                    type="radio"
                    name="r"
                    value={i}
                    checked={rank === i}
                    onChange={() => setRank(i)}
                  />
                  <span>{esc(name)}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div id="workload">
          {projected > p.members[member].cap && (
            <small className="red">
              {t('Melebihi kapasitas', 'Over capacity')} · {projected}/
              {p.members[member].cap} {t('jam', 'h')}
            </small>
          )}
        </div>
        <div className="formFinish">
          {a &&
            !locked &&
            icon(
              'delete:' + taskId,
              'Trash2',
              t('Hapus tugas', 'Delete task'),
              'soft',
            )}
          <button className="green" type="submit">
            {I('Check', 18)}
            {t('Simpan tugas', 'Save task')}
          </button>
        </div>
      </form>
    </>
  )
}
