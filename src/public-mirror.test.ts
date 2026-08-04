import { describe, expect, it } from 'vitest'

import workflow from '../.github/workflows/ci.yml?raw'
import ignore from '../.gitignore?raw'
import packageJsonRaw from '../package.json?raw'

describe('public mirror contract', () => {
  it('builds a static mirror and scans source plus output for credentials', () => {
    const packageJson = JSON.parse(packageJsonRaw) as { scripts: Record<string, string> }

    expect(packageJson.scripts['build:public-mirror']).toBeTruthy()
    expect(packageJson.scripts['security:secrets']).toBeTruthy()
    expect(workflow).toContain('build:public-mirror')
    expect(workflow).toContain('--dir public-mirror')
    expect(ignore).toMatch(/^\.env\*$/m)
    expect(ignore).toMatch(/^!\.env\.example$/m)
  })
})
