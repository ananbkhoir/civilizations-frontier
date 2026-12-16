// Keep the original test command working after moving the simulation to TypeScript.
const { execFileSync } = require('node:child_process')
execFileSync(process.execPath, ['--experimental-strip-types', '--test', 'tests/world.test.mjs'], {
  cwd: __dirname, stdio: 'inherit'
})
