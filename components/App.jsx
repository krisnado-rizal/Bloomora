import React, { useLayoutEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync, createPortal } from 'react-dom'
import { VoicePanel } from './Room.jsx'

// Game scripts share this React runtime. Each region owns its view state.
// A scene can change independently of the video, open form or WebRTC call.
export const h = React.createElement
export const Fragment = React.Fragment
export { useState }
export const useEffect = React.useEffect
export const list = React.Children.toArray
const regions = new Map()
let nextKey = 0

export function Region({ name, children, editor }) {
  const [view, setView] = useState(null)
  useLayoutEffect(() => {
    regions.set(name, setView)
    return () => {
      if (regions.get(name) === setView) regions.delete(name)
    }
  }, [name])
  // Retain the editor (including its file input) throughout each submission.
  if (editor)
    return (
      <>
        <div id="reportStep" hidden={!!view?.content}>
          {editor}
        </div>
        <div id="submitGame" hidden={!view?.content}>
          <Fragment key={view?.key}>{view?.content}</Fragment>
        </div>
      </>
    )
  return view ? (
    <Fragment key={view.key}>{view.content}</Fragment>
  ) : (
    (children ?? null)
  )
}
export function show(name, content, retain = false) {
  const update = regions.get(name)
  if (!update) throw new Error('Inactive screen: ' + name)
  // The canvas engine measures markers and restores focus immediately after navigation.
  flushSync(() => update({ key: retain ? name : ++nextKey, content }))
}
export function voice(session) {
  return {
    update: () => show('voice', <VoicePanel s={session} />, true),
    unmount: () => {
      if (regions.has('voice')) show('voice', null)
    },
  }
}
export function notice(content, parent) {
  show(
    'notice',
    content
      ? createPortal(
          <div
            className="deadlineToast"
            role="alert"
            popover={
              typeof HTMLElement.prototype.showPopover === 'function'
                ? 'manual'
                : undefined
            }
          >
            {content}
          </div>,
          parent,
        )
      : null,
  )
  return parent?.querySelector('.deadlineToast')
}
export function demoCoach(content, parent) {
  show(
    'demoGuide',
    content
      ? createPortal(
          <aside
            className="demoCoachWrap"
            popover={
              typeof HTMLElement.prototype.showPopover === 'function'
                ? 'manual'
                : undefined
            }
          >
            {content}
          </aside>,
          parent,
        )
      : null,
    true,
  )
  return parent?.querySelector('.demoCoachWrap')
}
export function confetti() {
  show(
    'confetti',
    Array.from({ length: 34 }, (_, i) => (
      <i
        key={i}
        className="confetti"
        style={{
          left: Math.random() * 100 + '%',
          animationDelay: Math.random() * 0.42 + 's',
          background: ['#ffbc36', '#38bf87', '#fc8f91', '#9fa1ff'][i % 4],
        }}
      />
    )),
  )
  clearTimeout(confetti.timer)
  confetti.timer = setTimeout(() => show('confetti', null), 2600)
}
export function toastMessage(txt) {
  show(
    'toast',
    <aside className="on" role="status">
      {txt}
    </aside>,
  )
  clearTimeout(toastMessage.timer)
  toastMessage.timer = setTimeout(() => show('toast', null), 3300)
}
function App() {
  return (
    <div
      id="app"
      onSubmit={(e) => handleForm(e.nativeEvent)}
      onInput={(e) => handleInput(e.nativeEvent)}
      onClick={(e) => handleAction(e.nativeEvent)}
    >
      <div id="port">
        <Region name="port" />
      </div>
      <canvas id="land" tabIndex={0} aria-label="Pulau 3D" />
      <header>
        <Region name="island" />
      </header>
      <main hidden>
        <Region name="workspace" />
      </main>
      <dialog aria-labelledby="dialog-title">
        <Region name="dialog" />
      </dialog>
      <Region name="notice" />
      <Region name="demoGuide" />
      <Region name="toast" />
      <Region name="confetti" />
    </div>
  )
}
const container = document.getElementById?.('root')
if (container) {
  const root = createRoot(container)
  flushSync(() => root.render(<App />))
}
