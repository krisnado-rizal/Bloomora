// Support the exported ZIP (index.html at the root) and the static host (dist/).
const fs = require('node:fs')
const path = require('node:path')
const root = path.join(__dirname, '..')
const web = fs.existsSync(path.join(root, 'index.html'))
  ? root
  : path.join(root, 'dist')
const read = (file) => fs.readFileSync(path.join(web, file), 'utf8')
const html = read('index.html')
const scripts = [
  ...html.matchAll(/<script\b[^>]*\bsrc=["']([^'"]+)["']/gi),
].map((m) => m[1])
module.exports = { root, web, html, scripts, read }
