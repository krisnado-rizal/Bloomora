import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Scenery } from './Camp.jsx'

function Glyph({ name, n = 18 }) {
  if (name === 'mic' || name === 'muted')
    return (
      <svg
        width={n}
        height={n}
        viewBox="0 0 24 24"
        aria-hidden="true"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      >
        <rect x="9" y="2" width="6" height="13" rx="3" />
        <path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3" />
        {name === 'muted' && <path d="M3 3L21 21" />}
      </svg>
    )
  return <span className="callGlyph">{I(name, n)}</span>
}
function Portrait({ user }) {
  const i = Number(user.av) || 0
  return (
    <i
      className="sprite"
      aria-hidden="true"
      style={{
        backgroundPosition: `${(i % 3) * 50}% ${Math.floor(i / 3) * 50}%`,
      }}
    />
  )
}
function Timer({ start }) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])
  const secs = Math.max(0, Math.floor((now - start) / 1000))
  return (
    <time className="callTimer">
      {String(Math.floor(secs / 60)).padStart(2, '0')}:
      {String(secs % 60).padStart(2, '0')}
    </time>
  )
}
// Coordinates mark a character's feet. Keep the hearth and banner uncovered.
function seats(n) {
  if (n < 3)
    return [
      [26, 65],
      [74, 65],
    ]
  if (n === 3)
    return [
      [22, 66],
      [78, 66],
      [50, 88],
    ]
  if (n === 4)
    return [
      [29, 51],
      [71, 51],
      [25, 82],
      [75, 82],
    ]
  const back =
    n < 7
      ? [
          [32, 46],
          [68, 46],
        ]
      : [
          [27, 46],
          [50, 43],
          [73, 46],
        ]
  const rows = [...back, [13, 66], [87, 66]]
  if (n === 9) rows.push([13, 87], [37, 88], [63, 88], [87, 87])
  else if (n - rows.length === 1) rows.push([50, 87])
  else if (n - rows.length === 2) rows.push([33, 86], [67, 86])
  else rows.push([23, 86], [50, 88], [77, 86])
  return rows
}
function Camp({ s }) {
  const { channel, project, meeting, guest } = s
  const { members, active, lead } = project
  const positions = seats(Math.min(members.length, 9))
  const ids = members.map((_, i) => i)
  if (active >= 9) ids[8] = active
  return (
    <div
      className={
        'campStage' +
        (members.length === 3 ? ' trio' : '') +
        (members.length > 4 ? ' many' : '') +
        (members.length > 6 ? ' crowd' : '')
      }
    >
      <Scenery hall={meeting.place} />
      <span className="callPlace">
        <Glyph name={meeting.place ? 'Landmark' : 'Flame'} n={15} />
        {meeting.place
          ? t('Balai Kru', 'Crew Hall')
          : t('Api Unggun', 'Campfire')}
      </span>
      <span className="callOnline">
        <i />
        {channel.members.length}/{members.length} {t('hadir', 'here')}
      </span>
      {ids.slice(0, 9).map((i, j) => {
        const u = members[i],
          [left, top] = positions[j]
        const online = channel.members.find((r) => r.seat === i)
        const name = tr(u.name)
        const interactive = !online && !guest
        const Tag = interactive ? 'button' : 'div'
        return (
          <Tag
            key={i}
            className={
              'campSeat' +
              (online ? ' present' : '') +
              (active === i ? ' self' : '') +
              (online?.speaking ? ' speaking' : '')
            }
            style={{ left: left + '%', top: top + '%' }}
            {...(interactive
              ? {
                  type: 'button',
                  onClick: () => s.switchTo(i),
                  'aria-label': t('Jadi ', 'Switch to ') + name,
                }
              : {})}
          >
            <span className="campBody">
              <Portrait user={u} />
              {i === lead && <Glyph name="Crown" n={16} />}
            </span>
            <span className="campTag">
              {online && <Glyph name={online.mic ? 'mic' : 'muted'} n={12} />}
              <span>{name}</span>
            </span>
          </Tag>
        )
      })}
    </div>
  )
}
function AudioControls({ s }) {
  const { mesh } = s.channel
  const micText = mesh.pending
    ? t('Batal', 'Cancel')
    : mesh.mic
      ? t('Matikan mic', 'Mute mic')
      : t('Nyalakan mic', 'Unmute mic')
  return (
    <div className="callControls">
      <button
        type="button"
        className={mesh.mic ? 'callRed' : 'green'}
        onClick={() => mesh.toggleMic()}
        aria-pressed={mesh.mic}
      >
        <Glyph name={mesh.mic ? 'mic' : 'muted'} />
        {micText}
      </button>
      <button
        type="button"
        className="soft"
        onClick={() => mesh.toggleListening()}
        aria-pressed={mesh.quiet}
      >
        <Glyph name={mesh.quiet ? 'VolumeX' : 'Volume2'} />
        {mesh.quiet ? t('Dengar', 'Listen') : t('Senyapkan', 'Deafen')}
      </button>
    </div>
  )
}
function Roster({ s }) {
  const { project, channel, guest } = s
  return (
    <div className="callCrew">
      <p>
        {guest
          ? t(
              'Gunakan headset untuk mencegah gema.',
              'Use a headset to prevent echo.',
            )
          : channel.multi
            ? t(
                'Pilih nama untuk ganti peran. Buka tab untuk mengobrol sebagai dua pemain di browser ini.',
                'Select a name to switch roles. Open a tab to talk as two players in this browser.',
              )
            : t(
                'Pilih nama untuk ganti peran. Tab kru tidak didukung browser ini.',
                'Select a name to switch roles. This browser does not support crew tabs.',
              )}
      </p>
      {project.members.map((u, i) => {
        const who = channel.members.find((row) => row.seat === i)
        const isLead = project.lead === i
        const here = project.active === i
        const name = tr(u.name)
        const Tag = guest || who ? 'div' : 'button'
        return (
          <div className="callRow" key={i}>
            <Tag
              className="crewSwitch"
              {...(Tag === 'button'
                ? {
                    onClick: () => s.switchTo(i),
                    type: 'button',
                    title: t('Jadi ', 'Switch to ') + name,
                  }
                : {})}
            >
              <Portrait user={u} />
              <span>
                <b>
                  {name}
                  {here && t(' (kamu)', ' (you)')}
                </b>
                <small>
                  {isLead ? t('Ketua · ', 'Lead · ') : ''}
                  {!who
                    ? t('Di luar ruang', 'Away')
                    : who.speaking
                      ? t('Bicara', 'Speaking')
                      : who.mic
                        ? t('Mic aktif', 'Mic on')
                        : t('Mic mati', 'Muted')}
                </small>
              </span>
              {!who && !guest && <Glyph name="ArrowRightLeft" n={15} />}
            </Tag>
            {!guest && !who && !isLead && channel.multi && (
              <button
                type="button"
                className="soft crewTab"
                aria-label={t('Buka tab untuk ', 'Open tab for ') + name}
                onClick={() => channel.openGuest(i)}
              >
                <Glyph name="ExternalLink" n={15} />
                {t('Buka tab', 'Open tab')}
              </button>
            )}
          </div>
        )
      })}
    </div>
  )
}
function Messages({ s, hidden }) {
  const { channel, meeting, project } = s
  const { members, active } = project
  const end = useRef(null)
  const [drafts, setDrafts] = useState({})
  const messages = meeting.messages
  const prompt = t('Pesan sebagai ', 'Message as ') + tr(members[active].name)
  useLayoutEffect(() => {
    const feed = end.current
    if (feed) feed.scrollTop = feed.scrollHeight
  }, [messages.length, active, hidden])
  function send(e) {
    e.preventDefault()
    e.stopPropagation()
    const input = e.currentTarget.elements.message
    if (channel.sendMessage(input.value)) setDrafts({ ...drafts, [active]: '' })
    input.focus()
  }
  return (
    <>
      <div
        className="callFeed"
        ref={end}
        role="log"
        aria-live="polite"
        tabIndex="0"
        aria-label={t('Obrolan kru', 'Crew chat')}
      >
        {meeting.agenda && <p>{meeting.agenda}</p>}
        {messages.length ? (
          messages.map(({ m, text, time }, i) => (
            <div
              className={'callMessage' + (m === active ? ' mine' : '')}
              key={i}
            >
              <Portrait user={members[m] || {}} />
              <div>
                <small>
                  {tr(members[m]?.name) || '—'} ·{' '}
                  {new Date(time).toLocaleTimeString(t('id-ID', 'en-GB'), {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </small>
                <p>{text}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="callEmpty">
            <span>
              <Glyph name="MessagesSquare" n={28} />
            </span>
            <b>{t('Sapa kru kamu!', 'Say hello to your crew!')}</b>
            {t(
              'Kirim pesan di sini atau nyalakan mic untuk bicara.',
              'Write here or turn on your mic to talk.',
            )}
          </div>
        )}
      </div>
      <form className="callComposer" onSubmit={send}>
        <input
          autoComplete="off"
          name="message"
          value={drafts[active] || ''}
          onChange={(e) => setDrafts({ ...drafts, [active]: e.target.value })}
          maxLength={500}
          aria-label={prompt}
          placeholder={prompt}
          required
        />
        <button
          type="submit"
          className="green"
          onPointerDown={(e) => e.preventDefault()}
          aria-label={t('Kirim pesan', 'Send message')}
          disabled={!drafts[active]?.trim()}
        >
          <Glyph name="Send" n={20} />
        </button>
      </form>
    </>
  )
}
function Room({ s }) {
  const { meeting, project, channel, guest } = s
  const [crew, setCrew] = useState(false)
  const [lastRead, read] = useState(0)
  const [ending, end] = useState(false)
  const decision = useRef(null)
  if (!channel.connected)
    return (
      <div className="callWait" role="status">
        {t('Menghubungkan ke kru…', 'Connecting to crew…')}
      </div>
    )
  const canEnd = !guest && project.active === project.lead
  const count = meeting.messages.length
  const partner = channel.members.find((u) => u.speaking)
  const status = partner
    ? tr(project.members[partner.seat].name) +
      t(' sedang bicara', ' is speaking')
    : channel.mesh.pending
      ? t(
          'Izinkan mikrofon di browser.',
          'Allow the microphone in your browser.',
        )
      : channel.members.length > 1
        ? t(
            'Kru terhubung. Gunakan headset agar tidak bergema.',
            'Crew connected. Use a headset to prevent echo.',
          )
        : project.members.length === 1
          ? t('Undang anggota untuk mengobrol.', 'Invite a teammate to talk.')
          : t(
              'Buka Kru untuk mengajak teman ke ruang ini.',
              'Open Crew to bring a teammate into this room.',
            )
  if (ending && canEnd)
    return (
      <div className="callEnd">
        <h3>
          {t('Akhiri rapat untuk semua?', 'End the meeting for everyone?')}
        </h3>
        <p>
          {t(
            'Obrolan akan disimpan di riwayat. Kamu bisa membuat tugas dari catatan ini.',
            'Chat will be saved in history. You can turn these notes into a task.',
          )}
        </p>
        <label>
          {t('Catatan kru (opsional)', 'Crew notes (optional)')}
          <textarea
            rows="3"
            maxLength={700}
            ref={decision}
            placeholder={t('Apa yang disepakati?', 'What did you decide?')}
          />
        </label>
        <div className="callBar">
          <button type="button" className="soft" onClick={() => end(false)}>
            {t('Batal', 'Cancel')}
          </button>
          <button
            type="button"
            className="callRed"
            onClick={() => s.finish(decision.current.value)}
          >
            <Glyph name="PhoneOff" />
            {t('Akhiri untuk semua', 'End for everyone')}
          </button>
        </div>
      </div>
    )
  return (
    <div className="callLayout">
      <div className="callTop">
        <b>{tr(project.name)}</b>
        <Timer start={meeting.start} />
      </div>
      <div className="callStage">
        <Camp s={s} />
        <AudioControls s={s} />
        <div className={'callStatus' + (s.note ? ' warn' : '')} role="status">
          {s.note || status}
        </div>
      </div>
      <div className="callPanel">
        <div className="callTabs">
          <button
            type="button"
            aria-pressed={!crew}
            onClick={() => setCrew(false)}
          >
            <Glyph name="MessagesSquare" n={17} />
            {t('Obrolan', 'Chat')}
            {crew && count > lastRead && <b>{count - lastRead}</b>}
          </button>
          <button
            type="button"
            aria-pressed={crew}
            onClick={() => {
              read(count)
              setCrew(true)
            }}
          >
            <Glyph name="Users" />
            {t('Kru', 'Crew')} ({project.members.length})
          </button>
        </div>
        <div className="callChat" hidden={crew}>
          <Messages s={s} hidden={crew} />
        </div>
        {crew && <Roster s={s} />}
      </div>
      <div className="callBar">
        {!guest && channel.members.length === 1 && (
          <button type="button" className="more" onClick={s.history}>
            <Glyph name="History" />
            {t('Riwayat', 'History')}
          </button>
        )}
        <button type="button" className="soft" onClick={s.leave}>
          {guest ? t('Keluar', 'Leave') : t('Ke pulau', 'Island')}
        </button>
        {canEnd && (
          <button type="button" className="callRed" onClick={() => end(true)}>
            <Glyph name="PhoneOff" />
            {t('Akhiri rapat', 'End meeting')}
          </button>
        )}
      </div>
    </div>
  )
}

class Boundary extends React.Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error) {
    console.warn(error)
  }
  render() {
    return this.state.failed ? (
      <BasicCall s={this.props.s} />
    ) : (
      this.props.children
    )
  }
}
function BasicCall({ s }) {
  const { channel, project, meeting, guest } = s
  const [ending, setEnding] = useState(false)
  if (!channel.connected)
    return <p>{t('Menghubungkan ke kru…', 'Connecting to crew…')}</p>
  const { mesh } = channel,
    { members, active, lead } = project
  const canEnd = !guest && active === lead
  if (ending && canEnd)
    return (
      <div id="voiceBasic" className="callEnd">
        <h3>
          {t('Akhiri rapat untuk semua?', 'End meeting for everyone?')}
        </h3>
        <div className="callBar">
          <button
            type="button"
            className="soft"
            onClick={() => setEnding(false)}
          >
            {t('Batal', 'Cancel')}
          </button>
          <button
            type="button"
            className="callRed"
            onClick={() => s.finish('')}
          >
            {t('Akhiri untuk semua', 'End for everyone')}
          </button>
        </div>
      </div>
    )
  return (
    <div id="voiceBasic">
      <h3>
        {I('Flame')} {tr(project.name)}
      </h3>
      <div className="callControls">
        <button className="green" onClick={() => mesh.toggleMic()}>
          {mesh.pending
            ? t('Batal', 'Cancel')
            : mesh.mic
              ? t('Matikan mic', 'Mute mic')
              : t('Nyalakan mic', 'Unmute mic')}
        </button>
        <button className="soft" onClick={() => mesh.toggleListening()}>
          {mesh.quiet ? t('Dengar', 'Listen') : t('Senyapkan', 'Deafen')}
        </button>
      </div>
      <p role="status">
        {s.note || channel.members.length + t(' terhubung', ' connected')}
      </p>
      <div className="callMembers">
        {members.map((u, i) => {
          const disabled = !!guest || channel.members.some((r) => r.seat === i)
          return (
            <React.Fragment key={i}>
              <button
                className="soft"
                disabled={disabled}
                onClick={() => s.switchTo(i)}
              >
                {tr(u.name)}
              </button>
              {!disabled && channel.multi && i !== lead && (
                <button className="soft" onClick={() => channel.openGuest(i)}>
                  ↗ {t('Buka tab', 'Open tab')}
                </button>
              )}
            </React.Fragment>
          )
        })}
      </div>
      <div className="thread" role="log">
        {meeting.messages.map(({ m, text }, i) => (
          <p key={i}>
            {tr(members[m]?.name)} · {text}
          </p>
        ))}
      </div>
      <form
        className="callComposer"
        key={active}
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          const field = e.target.elements.message
          if (channel.sendMessage(field.value)) field.value = ''
        }}
      >
        <input
          name="message"
          required
          maxLength="500"
          aria-label={t('Pesan', 'Message')}
          placeholder={
            t('Pesan sebagai ', 'Message as ') + tr(members[active].name)
          }
        />
        <button className="green" aria-label={t('Kirim', 'Send')}>
          {I('Send')}
        </button>
      </form>
      <div className="callBar">
        <button type="button" className="soft" onClick={s.leave}>
          {t('Keluar', 'Leave')}
        </button>
        {canEnd && (
          <button
            type="button"
            className="callRed"
            onClick={() => setEnding(true)}
          >
            {t('Akhiri rapat', 'End meeting')}
          </button>
        )}
      </div>
    </div>
  )
}
export function VoicePanel({ s }) {
  return (
    <Boundary s={s}>
      <Room s={s} />
    </Boundary>
  )
}
