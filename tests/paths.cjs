// Detect missing, wrongly capitalized or unreferenced paths before deployment.
const assert = require('node:assert/strict')
const path = require('node:path')
const fs = require('node:fs')
const vm = require('node:vm')
const { web, html, read, scripts } = require('./project.cjs')
const files = new Set()
function collect(dir) {
  for (const e of fs.readdirSync(path.join(web, dir), {
    withFileTypes: true,
  })) {
    const f = path.posix.join(dir, e.name)
    if (e.isDirectory()) collect(f)
    else files.add(f)
  }
}
for (const dir of ['src', 'styles', 'assets']) collect(dir)
const used = new Set()
function check(file, origin = 'index.html') {
  if (/^(?:https?:|data:|#)/.test(file)) return
  const target = path.posix.join(
    path.posix.dirname(origin),
    file.split(/[?#]/)[0],
  )
  assert(
    files.has(target),
    origin + ' → ' + target + ' is missing or has incorrect casing',
  )
  used.add(target)
}
for (const m of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) check(m[1])
assert.strictEqual(new Set(scripts).size, scripts.length, 'Duplicate script')
assert.strictEqual(scripts.at(-1), 'src/main.js', 'Load the entry point last')
for (const file of files) {
  if (file.endsWith('.css')) {
    for (const m of read(file).matchAll(/url\(\s*['"]?([^'")\s]+)['"]?\s*\)/g))
      check(m[1], file)
  }
  if (file.endsWith('.js')) {
    const code = read(file)
    new vm.Script(code, { filename: file })
    // URLs inside HTML templates and Audio constructors resolve against index.html.
    for (const m of code.matchAll(/['"\x60](assets\/[^'"\x60]+)['"\x60]/g))
      check(m[1])
  }
}
for (const file of files)
  assert(used.has(file), 'Unused file in web app: ' + file)
console.log(
  'OK  ' + used.size + ' referensi lokal, urutan skrip, dan sintaks JavaScript',
)
