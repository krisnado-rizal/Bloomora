const DAY = 86400000
function late(a, now = Date.now()) {
  if (a.s === 2) return 0
  const due = deadline(a)
  const delta = (a.s === 3 ? historyOf(a).time : now) - due
  return delta > 0 ? 1 + Math.floor(delta / DAY) : 0
}
const twoDigits = (n) => String(n).padStart(2, '0')
const localDay = (d) =>
  d.getFullYear() +
  '-' +
  twoDigits(d.getMonth() + 1) +
  '-' +
  twoDigits(d.getDate())
const wallClock = (d) =>
  twoDigits(d.getHours()) + ':' + twoDigits(d.getMinutes())
const deadline = (a) =>
  new Date(a.d + 'T' + (a.clock || '23:59:59.999')).getTime() + (a.pause || 0)
function dueLabel(a) {
  const d = new Date(deadline(a))
  return fmt(localDay(d)) + ' · ' + wallClock(d)
}
const byDeadline = (a, b) => deadline(a) - deadline(b)
function countdown(a, now = Date.now()) {
  if (!unresolved(a))
    return a.s === 3
      ? t('Waktu dijeda', 'Clock paused')
      : t('Disetujui', 'Approved')
  const delta = deadline(a) - now,
    minutes = Math.max(1, Math.ceil(Math.abs(delta) / 60000))
  if (delta === 0) return t('Jatuh tempo sekarang', 'Due now')
  const h = Math.floor(minutes / 60),
    m = minutes % 60
  const span =
    h >= 24
      ? Math.floor(h / 24) +
        t(' hari', 'd') +
        (h % 24 ? ' ' + (h % 24) + t(' jam', 'h') : '')
      : h
        ? h + t(' jam', 'h') + (m ? ' ' + m + t(' mnt', 'm') : '')
        : m + t(' mnt', 'm')
  return (delta <= 0 ? t('Terlambat ', 'Late by ') : t('Sisa ', 'Left ')) + span
}
const clockClass = (a, now = Date.now()) =>
  !unresolved(a)
    ? 'quiet'
    : deadline(a) <= now
      ? 'expired'
      : deadline(a) - now <= 3600000
        ? 'urgent'
        : ''

// The reminder loop updates the React clock without remounting drafts.
const clockListeners = new Set()
function useMissionClock() {
  const [now, setNow] = BloomoraUI.useState(Date.now)
  BloomoraUI.useEffect(() => {
    clockListeners.add(setNow)
    return () => clockListeners.delete(setNow)
  }, [])
  return now
}
function Countdown({ task }) {
  const now = useMissionClock()
  return (
    <b className={'countdown ' + clockClass(task, now)} data-clock={task.id}>
      {countdown(task, now)}
    </b>
  )
}
function AlertCount() {
  const count = roleQueue(useMissionClock()).length
  return (
    <sup data-alert-count="" hidden={!count}>
      {count || ''}
    </sup>
  )
}
function DueDate({ task }) {
  useMissionClock()
  return <span data-due={task.id}>{dueLabel(task)}</span>
}
const shortReward = (a) => (
  <>
    <span className="material">
      {partPic(a.part)}
      <span>{rewardText(a.part)}</span>
    </span>
  </>
)

// A reminder belongs to one role, one submission round and one effective deadline.
const hourMs = 3600000
const roleQueue = (now = Date.now(), role = p.active) =>
  p.tasks
    .filter(
      (a) =>
        unresolved(a) &&
        (role === p.lead || role === a.m) &&
        deadline(a) - now <= hourMs,
    )
    .sort(byDeadline)
function notificationKey(a, now) {
  return [
    deadline(a),
    a.m,
    a.reports.length,
    deadline(a) <= now ? 'late' : 'hour',
  ].join('-')
}
function newWarnings(now = Date.now()) {
  return roleQueue(now).filter(
    (a) => a.notified?.[p.active] !== notificationKey(a, now),
  )
}
function stampWarnings(tasks, now) {
  for (const a of tasks) {
    a.notified ??= {}
    a.notified[p.active] = notificationKey(a, now)
  }
  save()
}
let alarm = null,
  urgentIds
function clearWarning() {
  if (alarm) {
    BloomoraUI.notice(null)
    alarm = null
  }
}
function checkTime() {
  if (
    portOpen ||
    !p ||
    document.hidden ||
    journey ||
    construction ||
    future ||
    panorama ||
    placing !== null
  ) {
    clearWarning()
    return
  }
  const now = Date.now()
  clockListeners.forEach((update) => update(now))
  if (missionIsland() && page === 1 && ledgerFilter === 'urgent') {
    const ids = p.tasks
      .filter(matchStatus)
      .map((a) => a.id)
      .join(',')
    if (urgentIds !== undefined && ids !== urgentIds) refreshList()
    urgentIds = ids
  } else urgentIds = undefined
  if (
    alarm &&
    (alarm.owner !== p ||
      alarm.role !== p.active ||
      alarm.end < now ||
      !alarm.node.isConnected ||
      alarm.node.parentNode !== (doc.open ? doc : document.body) ||
      alarm.items.some((a) => !roleQueue(now).includes(a)))
  )
    clearWarning()
  const fresh = newWarnings(now)
  if (!fresh.length || alarm || World.travelling?.()) return
  const hasLate = deadline(fresh[0]) <= now
  const title =
    hasLate && deadline(fresh.at(-1)) > now
      ? t('Tugas mendesak', 'Urgent tasks')
      : hasLate
        ? t('Tenggat terlewat', 'Deadline passed')
        : t('Batas waktu ≤ 1 jam', 'Due within the hour')
  const reminder = (
    <>
      {I('CalendarClock', 25)}
      <div>
        <b>{title}</b>
        {viewList(
          fresh.slice(0, 2).map((a) => (
            <>
              <p>
                {esc(p.members[a.m].name)} · {esc(a.title)}
              </p>
              <small>
                {dueLabel(a)} · {countdown(a, now)}
              </small>
            </>
          )),
        )}
        {fresh.length > 2 ? (
          <>
            <small>
              +{fresh.length - 2}
              {t(' tugas lagi', ' more tasks')}
            </small>
          </>
        ) : (
          ''
        )}
        {doc.open ? '' : btn('alerts', t('Lihat daftar', 'View list'), 'more')}
      </div>
      {icon(
        'dismissWarning',
        'X',
        t('Tutup pengingat', 'Dismiss reminder'),
        'dismissWarning',
      )}
    </>
  )
  const node = BloomoraUI.notice(reminder, doc.open ? doc : document.body)
  if (node.showPopover) node.showPopover()
  alarm = {
    node,
    items: fresh,
    owner: p,
    role: p.active,
    end: now + 12500,
  }
  stampWarnings(fresh, now)
  sound(2)
}
function reminderList() {
  clearWarning()
  const items = roleQueue()
  stampWarnings(items, Date.now())
  modal(
    <>
      {I('CalendarClock', 22)}
      {t('Pengingat', 'Reminders')}
    </>,
    <>
      <small>
        {t(
          'Tugas terlambat dan tugas yang harus dikirim dalam satu jam. Pengingat muncul selama permainan dibuka di browser ini.',
          'Overdue work and duties due in the next hour. Reminders appear while this game is open in this browser.',
        )}
      </small>
      {viewList(items.map((a) => quest(a))) ||
        empty(t('Tidak ada tugas mendesak.', 'No urgent tasks.'))}
      {btn('nav:1', t('Daftar tugas', 'Task list'), 'green wide')}
    </>,
  )
}
