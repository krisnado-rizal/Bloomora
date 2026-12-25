// Render compiled JSX with ReactDOMServer. No app data or browser permissions needed.
process.env.NODE_ENV = 'production'
const vm = require('node:vm')
const assert = require('node:assert/strict')
const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { scripts, read } = require('./project.cjs')
const noop = () => {}
const context = vm.createContext({
  assert,
  console,
  URL,
  location: { hostname: 'localhost', hash: '' },
  localStorage: { getItem: () => null, setItem: noop },
  document: {
    addEventListener: noop,
    querySelector: () => ({ open: true, addEventListener: noop }),
  },
  World: { atSite: () => true, travelling: () => false },
  BloomoraUI: {
    h: React.createElement,
    Fragment: React.Fragment,
    list: React.Children.toArray,
    useState: React.useState,
    useEffect: React.useEffect,
    Region: ({ children, editor }) => editor || children,
  },
  htmlOf: renderToStaticMarkup,
})
for (const file of scripts) {
  if (['src/ui/react.js', 'src/game/world.js', 'src/main.js'].includes(file))
    continue
  const code = read(file)
  assert.doesNotMatch(code, /\.innerHTML\s*=|dangerouslySetInnerHTML/)
  vm.runInContext(code, context, { filename: file })
}
function run() {
  const h = BloomoraUI.h
  let markup,
    checks = 0
  function check(view) {
    markup = htmlOf(view)
    assert(
      !/\[object Object\]|\bNaN\b|>undefined<|(?:^|\s)undefined(?:$|\s)/.test(
        markup,
      ),
      markup.slice(0, 115),
    )
    assert(markup.length > 8)
    checks++
    return markup
  }
  modal = (title, body) => check(body)
  const lagoon = check(h(HarborLagoon))
  assert.match(lagoon, /class="lagoon" aria-hidden="true"/)
  assert.equal((lagoon.match(/class="reefTail"/g) || []).length, 4)
  // Primitive SVG shapes must be siblings. Nested outlines disappear in browsers.
  for (const name of Object.keys(icons)) {
    const drawing = htmlOf(I(name))
    assert(
      !/<(?:path|line|rect|polyline|polygon|circle|ellipse)\b[^>]*>\s*<(?!\/)/.test(
        drawing,
      ),
      name,
    )
  }
  assert.equal((htmlOf(I('X')).match(/<path /g) || []).length, 2)
  assert.equal((htmlOf(partPic(1)).match(/<path /g) || []).length, 8)
  for (const piece of [0, 1, 2]) {
    assert(
      !/<(?:path|rect|circle)\b[^>]*>\s*<(?!\/)/.test(htmlOf(partPic(piece))),
    )
  }
  const crew = ['Tara', 'Dimas', 'Rani', 'Dara'].map((name) => newPlayer(name))
  const user = crew[0].id
  net.current = user
  net.links.push({ from: user, to: crew[1].id, accepted: true })
  draft = { stage: 'signup', name: '', av: 0 }
  portOpen = true
  check(h(CrewHub))
  draft.stage = 'hub'
  for (const tab of ['friends', 'mail', 'find', 'room']) {
    resetHub(user, tab)
    check(h(CrewHub))
  }
  portOpen = false
  p = createVoyage(
    'Langit',
    crew.map((u) => person(u.name, u.av)),
  )
  db.projects = [p]
  db.idx = 0
  me = p.members[p.lead]
  migrate()
  go = () => {}
  const ff = { isConnected: true }
  for (let i = 0; i < 3; i++)
    saveOrder(ff, 'new', {
      title: 'Materi <coba> ' + i,
      m: i,
      part: i,
      reviewer: 2,
      h: 2,
      r: 1,
      d: date(1),
      clock: '12:02',
    })
  total = 3
  done = 0
  percent = 0
  level = 1
  for (const en of [false, true]) {
    db.en = en
    check(h(IslandHUD))
    for (const page of [1, 2, 3]) check(h(Workspace, { page }))
    ledgerView = 'cards'
    check(h(TaskBoard))
    ledgerView = 'list'
    assert.match(
      check(
        h(AssignmentForm, {
          task: p.tasks[0],
          taskId: p.tasks[0].id,
          initialPart: 0,
        }),
      ),
      /name="reviewer"/,
    )
    assert.doesNotMatch(
      check(h(AssignmentForm, { taskId: 'new', initialPart: 0 })),
      /name="reviewer"/,
    )
    customOrder('new')
    missionDock()
    shop()
    profile()
    guide()
    importBackupModal()
    confirmResetModal()
    demoGuide.active = true
    demoGuide.minimized = false
    check(h(DemoCoach))
    demoGuide.minimized = true
    check(h(DemoCoach))
    demoGuide.active = false
    demoGuide.minimized = false
    for (const tab of ['prefs', 'voyage', 'guide']) {
      settingsTab = tab
      settings()
    }
    settingsTab = 'prefs'
    review()
    for (const a of p.tasks) {
      p.active = a.m
      me = p.members[a.m]
      a.s = 1
      detail(a)
      assert(markup.includes('&lt;coba&gt;'))
      reportForm(a)
      assert(markup.includes('type="file"'))
      assert.match(check(h(RepairChallenge, { task: a })), /puzzleNote/)
      a.s = 0
    }
    p.active = 0
    me = p.members[0]
    check(h(MemoryGame))
  }
  const a = p.tasks[0]
  a.s = 3
  a.reports = [{ body: 'Hasil', time: Date.now(), m: 0 }]
  for (const role of [0, 1, 2]) {
    p.active = role
    me = p.members[role]
    detail(a)
    assert.equal(markup.includes('value="approve"'), role === 2)
    review()
    check(h(Workspace, { page: 1 }))
    check(h(IslandHUD))
  }
  console.log(
    'OK  ' +
      checks +
      ' tampilan React, Indonesia dan Inggris, tugas ketua dan batas peran',
  )
}
vm.runInContext('(' + run.toString() + ')()', context)
