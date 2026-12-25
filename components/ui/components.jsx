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
}
function closeModal() {
  disposeVoice()
  doc.close()
  game = null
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
