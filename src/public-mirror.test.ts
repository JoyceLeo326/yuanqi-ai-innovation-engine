import { describe, expect, it } from 'vitest'

import workflow from '../.github/workflows/ci.yml?raw'
import pagesWorkflow from '../.github/workflows/pages.yml?raw'
import ignore from '../.gitignore?raw'
import packageJsonRaw from '../package.json?raw'
import pagesBuild from '../scripts/build-pages.mjs?raw'

describe('public mirror contract', () => {
  it('builds a static mirror and scans source plus output for credentials', () => {
    const packageJson = JSON.parse(packageJsonRaw) as { scripts: Record<string, string> }

    expect(packageJson.scripts['build:public-mirror']).toBeTruthy()
    expect(packageJson.scripts['build:pages']).toBeTruthy()
    expect(packageJson.scripts['security:secrets']).toBeTruthy()
    expect(workflow).toContain('build:public-mirror')
    expect(workflow).toContain('--dir public-mirror')
    expect(pagesWorkflow).toContain('npm run build:pages')
    expect(pagesWorkflow).toContain('--dir pages-dist')
    expect(pagesWorkflow).toContain('actions/upload-pages-artifact@v4')
    expect(pagesWorkflow).toContain('actions/deploy-pages@v4')
    expect(pagesBuild).toContain("PUBLIC_MIRROR_NOJEKYLL = 'false'")
    expect(ignore).toMatch(/^pages-dist\/$/m)
    expect(ignore).toMatch(/^\.env\*$/m)
    expect(ignore).toMatch(/^!\.env\.example$/m)
  })
})
