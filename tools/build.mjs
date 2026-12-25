import { build, transform } from 'esbuild'
import {
  existsSync,
  copyFileSync,
  readFileSync,
  writeFileSync,
  readdirSync,
} from 'node:fs'

const web = existsSync('index.html') ? '.' : 'dist'
await build({
  entryPoints: ['components/App.jsx'],
  bundle: true,
  format: 'iife',
  globalName: 'BloomoraUI',
  target: 'es2020',
  minify: true,
  legalComments: 'eof',
  define: { 'process.env.NODE_ENV': '"production"' },
  outfile: web + '/src/ui/react.js',
})
// Output classic scripts so the release also works with file:// and Live Server.
// Each JSX file shares identifiers with the game simulation in script order.
for (const dir of ['ui', 'game', 'core', 'team', 'crew', 'missions']) {
  for (const file of readdirSync('components/' + dir).filter((path) =>
    path.endsWith('.jsx'),
  )) {
    const source = 'components/' + dir + '/' + file
    const { code } = await transform(readFileSync(source, 'utf8'), {
      loader: 'jsx',
      jsxFactory: 'BloomoraUI.h',
      jsxFragment: 'BloomoraUI.Fragment',
      target: 'es2020',
      charset: 'utf8',
      sourcefile: source,
    })
    writeFileSync(
      web + '/src/' + dir + '/' + file.replace(/jsx$/, 'js'),
      '// Generated from ' + source + ' by npm run build.\n' + code,
    )
  }
}
for (const pkg of ['react', 'react-dom', 'scheduler']) {
  copyFileSync(
    'node_modules/' + pkg + '/LICENSE',
    web + '/licenses/' + pkg + '-LICENSE.txt',
  )
}
