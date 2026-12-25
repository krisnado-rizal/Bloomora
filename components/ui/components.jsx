const $ = (s) => document.querySelector(s),
  doc = $('dialog'),
  main = $('main')
const amt = (i, n) => (
  <>
    {art(i, 23)} {n}
  </>
)
const viewList = (rows) => (rows.length ? BloomoraUI.list(rows) : null)
const esc = (x) => String(tr(x) ?? '')
const I = (name, n = 20) => (
  <>
    <svg
      width={n}
      height={n}
      viewBox="0 0 24 24"
      stroke="currentColor"
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  </>
)
const sprite = (i, size = 42, kind = 'av') => (
  <>
    <i
      className={'sprite ' + kind}
      style={{
        width: size + 'px',
        backgroundPosition: (i % 3) * 50 + '% ' + Math.floor(i / 3) * 50 + '%',
      }}
    />
  </>
)
const prop = (i, n) => sprite(i, n, 'props')
const ava = (m, size = 36) => (
  <>
    <span
      title={esc(m.name)}
      className={'avatar a' + m.av}
      style={{
        width: size + 'px',
      }}
    >
      {sprite(m.av, size * 0.96)}
    </span>
  </>
)
const coin = (
  <>
    <i className="coin" />
  </>
)
const btn = (act, txt, cls = '', title = '') => (
  <button
    type="button"
    className={cls}
    data-do={act}
    aria-label={title || undefined}
    title={title || undefined}
  >
    {txt}
  </button>
)
const icon = (act, name, title, cls = 'icon') => btn(act, I(name), cls, title)
const progress = (x, cls = '') => (
  <>
    <div className={'bar ' + cls}>
      <i
        style={{
          width: Math.min(100, x) + '%',
        }}
      />
    </div>
  </>
)
function toast(txt) {
  BloomoraUI.toastMessage(txt)
}
function projectButton() {
  return btn(
    'projects',
    <>
      {I('Flag', 16)}
      <span>{esc(p.name)}</span>
      {I('ChevronDown', 16)}
    </>,
    'project',
  )
}
function empty(msg = t('Belum ada misi di sini', 'No quests here yet')) {
  return (
    <>
      <div className="empty">
        {I('Leaf')}
        {msg}
      </div>
    </>
  )
}
function options(values, selected) {
  return viewList(
    values.map((x, i) => (
      <>
        <option value={i}>{esc(x)}</option>
      </>
    )),
  )
}
function modal(title, content, cls = '') {
  disposeVoice()
  game = null
  clearWarning()
  doc.className = cls
  BloomoraUI.show(
    'dialog',
    <>
      <div className="sectionTitle">
        <h2 id="dialog-title">
          <BloomoraUI.Region name="heading">{title}</BloomoraUI.Region>
        </h2>
        {icon('close', 'X', t('Tutup', 'Close'))}
      </div>
      {content}
    </>,
  )
  if (!doc.open) doc.showModal()
  else doc.querySelector('button')?.focus()
  doc.scrollTop = 0
  syncDemoGuide()
}
function closeModal() {
  disposeVoice()
  doc.close()
  game = null
  syncDemoGuide()
}
function field(name, label, value = '', type = 'text', limit = 36) {
  return (
    <label>
      {label}
      <input
        name={name}
        type={type}
        min={type === 'number' ? 1 : undefined}
        max={type === 'number' ? 999 : undefined}
        maxLength={type === 'text' ? limit : undefined}
        pattern={type === 'text' ? '.*\\S.*' : undefined}
        required
        defaultValue={esc(value)}
      />
    </label>
  )
}
function select(name, label, values, v) {
  return (
    <>
      <label>
        {label}
        <select name={name} defaultValue={v}>
          {options(values, v)}
        </select>
      </label>
    </>
  )
}
function form(action, html, saveText = t('Simpan', 'Save'), extra = '') {
  return (
    <>
      <form data-form={action}>
        {html}
        <div className="actions">
          {extra}
          <button className="green">
            {I('Check', 18)}
            {saveText}
          </button>
        </div>
      </form>
    </>
  )
}
function celebrate() {
  BloomoraUI.confetti()
}

function DemoCoach() {
  const info = typeof currentDemoStep === 'function' ? currentDemoStep() : null
  if (!info) return null
  if (demoGuide.minimized)
    return (
      <div className="demoCoach mini" role="region" aria-label={t('Panduan demo', 'Demo guide')}>
        {btn(
          'demoGuide:toggle',
          <>
            {I('Play', 14)}
            <b>
              {t('Panduan Demo', 'Demo Guide')} · {info.step}/{info.total}
            </b>
          </>,
          'demoPill',
        )}
        {icon('demoGuide:stop', 'X', t('Keluar mode demo', 'Exit demo mode'), 'demoClose')}
      </div>
    )
  const pct = Math.round((info.step / info.total) * 100)
  return (
    <div className="demoCoach" role="region" aria-label={t('Panduan demo', 'Demo guide')}>
      <div className="demoCoachTop">
        <span className="demoTag">
          {I('Play', 13)}
          {t('Mode Demo', 'Demo Mode')} · {info.step}/{info.total}
        </span>
        <div className="demoBtns">
          {icon('demoGuide:toggle', 'Minus', t('Perkecil panduan', 'Minimize guide'), 'demoClose')}
          {icon('demoGuide:stop', 'X', t('Keluar mode demo', 'Exit demo mode'), 'demoClose')}
        </div>
      </div>
      {progress(pct, 'demoBar')}
      <b>{info.title}</b>
      <p>{info.hint}</p>
      {portOpen ? (
        <div className="demoFoot">
          {btn(
            'demoGuide:skip',
            <>
              {I('ArrowRight', 14)}
              {t('Lompat ke pulau siap pakai', 'Jump to ready island')}
            </>,
            'demoSkip',
          )}
        </div>
      ) : null}
    </div>
  )
}

function syncDemoGuide() {
  if (typeof BloomoraUI?.demoCoach !== 'function') return
  if (typeof demoGuide === 'undefined' || !demoGuide.active) {
    BloomoraUI.demoCoach(null)
    return
  }
  const parent = doc?.open ? doc : $('#app') || document.body
  const node = BloomoraUI.demoCoach(<DemoCoach />, parent)
  if (node?.showPopover) {
    try {
      if (node.matches(':popover-open')) node.hidePopover()
      node.showPopover()
    } catch {}
  }
}

function FilterSelect({ id, iconName, value, options: items, label, onSelect }) {
  const [open, setOpen] = BloomoraUI.useState(false)
  const current =
    items.find(([v]) => String(v) === String(value)) || items[0] || ['', '']
  BloomoraUI.useEffect(() => {
    if (!open) return
    const close = (e) => {
      if (e.type === 'keydown' && e.key !== 'Escape') return
      if (
        e.type === 'pointerdown' &&
        e.target.closest?.('[data-dd="' + id + '"]')
      )
        return
      setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    window.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      window.removeEventListener('keydown', close)
    }
  }, [open, id])
  return (
    <div className={'ddWrap' + (open ? ' isOpen' : '')} data-dd={id}>
      <button
        type="button"
        id={id}
        className="ddTrigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen(!open)}
      >
        {iconName ? <span className="ddLead">{I(iconName, 16)}</span> : null}
        <span className="ddLabel">{current[1]}</span>
        <span className="ddCaret">{I('ChevronDown', 16)}</span>
      </button>
      {open ? (
        <div className="ddMenu" role="listbox" aria-label={label}>
          {items.map(([v, text, dot]) => {
            const selected = String(v) === String(value)
            return (
              <button
                key={String(v)}
                type="button"
                role="option"
                aria-selected={selected}
                className={'ddOption' + (selected ? ' selected' : '')}
                onClick={() => {
                  setOpen(false)
                  onSelect(v)
                }}
              >
                {dot ? <i className={'ddDot ' + dot} aria-hidden="true" /> : null}
                <span className="ddOptText">{text}</span>
                {selected ? (
                  <span className="ddCheck">{I('Check', 15)}</span>
                ) : null}
              </button>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}
