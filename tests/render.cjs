// Exercise the actual geometry and software rasterizer. The drawing surface
// stores pixels in memory. It does not try to emulate the browser layout.
const assert = require('node:assert/strict')
const vm = require('node:vm')
const { read, scripts } = require('./project.cjs')
const noop = () => {}
const image = (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
let tick, pixels
const context = {
  createImageData: image,
  createLinearGradient: () => ({ addColorStop: noop }),
  getImageData: (_x, _y, w, h) => image(w, h),
  putImageData: (frame) => {
    pixels = frame.data
  },
  fillRect: noop,
  beginPath: noop,
  arc: noop,
  fill: noop,
  moveTo: noop,
  lineTo: noop,
  stroke: noop,
  save: noop,
  restore: noop,
}
const element = { addEventListener: noop, getContext: () => context, style: {} }
const realm = vm.createContext({
  console,
  URL,
  localStorage: { getItem: () => null, setItem: noop },
  window: { addEventListener: noop },
  document: {
    addEventListener: noop,
    querySelector: (s) => (s === '#stick' ? null : element),
    querySelectorAll: () => [],
  },
  devicePixelRatio: 1,
  innerWidth: 320,
  innerHeight: 200,
  requestAnimationFrame: (next) => {
    tick = next
  },
})
const run = (code, filename = 'test') =>
  vm.runInContext(code, realm, { filename })
for (const file of scripts) if (file !== 'src/main.js') run(read(file), file)
run(`
  p = createVoyage('Sora', [person('Rin'),person('Zia',1),person('Al',2),person('Cio',3)])
  me=p.members[0]
  db.eco = true
  migrate()
  World.sync()
`)
let frames = 0
function draw() {
  pixels = null
  tick(++frames * 100)
  assert.equal(pixels?.length, 320 * 200 * 4)
  assert(
    new Set(new Uint32Array(pixels.buffer)).size > 12,
    'No scene geometry rendered',
  )
}
draw()
for (let shot = 0; shot <= 6; shot++) {
  run(`journey={shot:${shot},installed:{},paused:true,localTime:1.25,last:0}`)
  draw()
}
for (let part = 0; part < 3; part++) {
  run(
    `journey={shot:2,found:{part:${part},m:1},paused:true,localTime:1.25,last:0}`,
  )
  draw()
}
run(
  'journey=null; p.voyage=6; p.reach=40; migrate(); p.built.fill(2); World.sync()',
)
draw()
console.log(
  'OK  ' + frames + ' frame pulau, kapal, karakter, perbaikan dan pelayaran',
)
