import { createHash } from 'node:crypto'
import { readFile, readdir, stat, writeFile } from 'node:fs/promises'
import { dirname, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const output = resolve(root, 'public-mirror')
const publicUrl = 'https://joyceleo326.github.io/liujiarui-product-lab/mirrors/yuanqi-ai-innovation-engine'
const portfolioUrl = 'https://joyceleo326.github.io/liujiarui-product-lab/'

await build({
  root,
  base: './',
  build: {
    emptyOutDir: true,
    outDir: output,
  },
})

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const fullPath = resolve(directory, entry.name)
    if (entry.isDirectory()) files.push(...await walk(fullPath))
    else if (entry.isFile() && entry.name !== 'mirror-manifest.json') files.push(fullPath)
  }
  return files
}

const textExtensions = new Set(['.css', '.html', '.js', '.json', '.map', '.svg', '.txt', '.webmanifest'])
const initialFiles = await walk(output)
for (const file of initialFiles) {
  const extension = file.slice(file.lastIndexOf('.')).toLowerCase()
  if (!textExtensions.has(extension)) continue
  const original = await readFile(file, 'utf8')
  const sanitized = original
    .replaceAll('https://yuanqi-ai-innovation-engine.vercel.app', publicUrl)
    .replaceAll('https://github.com/JoyceLeo326/yuanqi-ai-innovation-engine', portfolioUrl)
    .replaceAll('GitHub 工程', '作品集入口')
    .replaceAll('前端、测试和图片都能打开看，也能继续改', '从这里返回作品集，继续查看其他完整作品')
    .replaceAll('查看代码', '返回作品集')
  if (sanitized !== original) await writeFile(file, sanitized, 'utf8')
}

const files = await walk(output)
const inventory = []
for (const file of files) {
  const bytes = await readFile(file)
  inventory.push({
    path: relative(output, file).replaceAll('\\', '/'),
    bytes: (await stat(file)).size,
    sha256: createHash('sha256').update(bytes).digest('hex'),
  })
}

inventory.sort((left, right) => left.path.localeCompare(right.path))
await writeFile(resolve(output, 'mirror-manifest.json'), `${JSON.stringify({
  schemaVersion: 1,
  kind: 'compiled-static-experience',
  entry: 'index.html',
  assetBase: './',
  publicPath: '/liujiarui-product-lab/mirrors/yuanqi-ai-innovation-engine/',
  sourceVisibility: 'private',
  includes: ['compiled client application', 'local product and story media'],
  excludes: ['source files', 'git history', 'environment files', 'server code', 'credentials'],
  files: inventory,
}, null, 2)}\n`, 'utf8')

console.log(`Public mirror built with ${inventory.length} verified static files.`)
