const { spawnSync } = require('node:child_process')
const { join } = require('node:path')
for (const suite of ['paths', 'gameplay', 'voice', 'render']) {
  const result = spawnSync(
    process.execPath,
    [join(__dirname, suite + '.cjs')],
    { stdio: 'inherit' },
  )
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
}
