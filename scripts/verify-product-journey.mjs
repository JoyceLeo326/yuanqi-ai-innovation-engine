import assert from 'node:assert/strict'
import childProcess from 'node:child_process'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const webRoot = path.resolve(root, process.argv[2] || 'dist')
const servedBasePath = path.basename(webRoot) === 'pages-dist' ? 'yuanqi-ai-innovation-engine' : ''

const wait = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds))

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean)
  const executable = candidates.find((candidate) => fs.existsSync(candidate))
  if (!executable) throw new Error('Chrome, Edge, or Chromium is required for the product journey.')
  return executable
}

function startServer() {
  return new Promise((resolve, reject) => {
    const server = http.createServer((request, response) => {
      const requestUrl = new URL(request.url, 'http://localhost')
      let pathname = decodeURIComponent(requestUrl.pathname).replace(/^\/+/, '')
      if (servedBasePath && (pathname === servedBasePath || pathname.startsWith(`${servedBasePath}/`))) {
        pathname = pathname.slice(servedBasePath.length).replace(/^\/+/, '')
      }
      const relativePath = pathname && path.extname(pathname) ? pathname : 'index.html'
      const filePath = path.resolve(webRoot, relativePath)
      if (!filePath.startsWith(`${webRoot}${path.sep}`)) {
        response.writeHead(403).end('Forbidden')
        return
      }
      fs.readFile(filePath, (error, body) => {
        if (error) {
          response.writeHead(404).end('Not found')
          return
        }
        const contentType = {
          '.css': 'text/css; charset=utf-8',
          '.html': 'text/html; charset=utf-8',
          '.js': 'text/javascript; charset=utf-8',
          '.json': 'application/json; charset=utf-8',
          '.png': 'image/png',
          '.svg': 'image/svg+xml',
          '.webp': 'image/webp',
          '.woff2': 'font/woff2',
        }[path.extname(filePath)] || 'application/octet-stream'
        response.writeHead(200, { 'Cache-Control': 'no-store', 'Content-Type': contentType })
        response.end(body)
      })
    })
    server.on('error', reject)
    server.listen(0, '127.0.0.1', () => resolve({ port: server.address().port, server }))
  })
}

async function requestJson(url, options = {}) {
  const response = await fetch(url, options)
  if (!response.ok) throw new Error(`${url} returned ${response.status}`)
  return response.json()
}

async function waitFor(check, message, timeoutMs = 15_000) {
  const startedAt = Date.now()
  let lastError
  while (Date.now() - startedAt < timeoutMs) {
    try {
      const result = await check()
      if (result) return result
    } catch (error) {
      lastError = error
    }
    await wait(120)
  }
  throw lastError || new Error(message)
}

class CdpPage {
  constructor(socket) {
    this.socket = socket
    this.nextId = 1
    this.pending = new Map()
    this.errors = []
    this.requests = new Map()
    socket.onmessage = (event) => {
      const message = JSON.parse(event.data)
      if (message.id && this.pending.has(message.id)) {
        const pending = this.pending.get(message.id)
        this.pending.delete(message.id)
        if (message.error) pending.reject(new Error(message.error.message || JSON.stringify(message.error)))
        else pending.resolve(message.result || {})
        return
      }
      if (message.method === 'Runtime.exceptionThrown') {
        this.errors.push(message.params.exceptionDetails?.exception?.description || message.params.exceptionDetails?.text || 'Runtime exception')
      }
      if (message.method === 'Log.entryAdded' && message.params.entry.level === 'error') {
        this.errors.push(message.params.entry.text)
      }
      if (message.method === 'Network.requestWillBeSent') {
        this.requests.set(message.params.requestId, { type: message.params.type, url: message.params.request.url })
      }
      if (message.method === 'Network.loadingFailed') {
        const request = this.requests.get(message.params.requestId)
        this.errors.push(`Network failed: ${message.params.errorText} type=${message.params.type || request?.type || 'unknown'} url=${request?.url || 'unknown'}`)
      }
    }
  }

  send(method, params = {}) {
    const id = this.nextId++
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        this.pending.delete(id)
        reject(new Error(`CDP ${method} timed out`))
      }, 20_000)
      this.pending.set(id, {
        reject: (error) => { clearTimeout(timeout); reject(error) },
        resolve: (result) => { clearTimeout(timeout); resolve(result) },
      })
      this.socket.send(JSON.stringify({ id, method, params }))
    })
  }

  async evaluate(expression) {
    const result = await this.send('Runtime.evaluate', { awaitPromise: true, expression, returnByValue: true })
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text)
    return result.result?.value
  }
}

async function openPage(debugPort, url) {
  const target = await requestJson(`http://127.0.0.1:${debugPort}/json/new?${encodeURIComponent(url)}`, { method: 'PUT' })
  const socket = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject })
  const page = new CdpPage(socket)
  await page.send('Page.enable')
  await page.send('Runtime.enable')
  await page.send('Log.enable')
  await page.send('Network.enable')
  return page
}

async function activate(page, selector) {
  const activated = await page.evaluate(`(() => {
    const element = document.querySelector(${JSON.stringify(selector)});
    if (!(element instanceof HTMLElement)) return false;
    element.scrollIntoView({ block: 'center' });
    element.focus();
    element.click();
    return true;
  })()`)
  assert.equal(activated, true, `Could not activate ${selector}`)
}

async function waitForExpression(page, expression, message) {
  return waitFor(() => page.evaluate(expression), message)
}

async function waitForDownload(directory, before) {
  return waitFor(() => {
    const file = fs.readdirSync(directory).find((name) => !before.has(name) && !name.endsWith('.crdownload'))
    if (!file) return false
    const filePath = path.join(directory, file)
    return fs.statSync(filePath).size > 0 ? filePath : false
  }, 'The decision card did not download.')
}

async function inspectMission(page) {
  return page.evaluate(`(() => {
    const root = document.querySelector('[data-mission-card]');
    const visible = (element) => element instanceof HTMLElement && element.offsetParent !== null;
    const touchTargets = [...root.querySelectorAll('button:not(:disabled), .climate-mission-form input, .climate-mission-form select, .climate-candidate-list > label, .climate-mission-feedback label')].filter(visible);
    const textTargets = [...root.querySelectorAll([
      '.climate-mission-intro > p', '.climate-mission-state-visual figcaption',
      '.climate-mission-form label', '.climate-mission-form input', '.climate-mission-form select',
      '.climate-mission-ticket', '.climate-mission-story', '.climate-mission-result dt', '.climate-mission-result dd',
      '.climate-candidate-list legend', '.climate-candidate-copy b', '.climate-candidate-copy small',
      '.climate-candidate-copy p', '.climate-candidate-copy em', '.climate-candidate-score small',
      '.climate-candidate-list > label > strong', '.climate-mission-selection > p',
      '.climate-mission-actions button', '.climate-mission-feedback legend', '.climate-mission-feedback label',
      '.climate-mission-feedback button', '.climate-mission-status'
    ].join(','))].filter(visible);
    return {
      clientWidth: document.documentElement.clientWidth,
      minFontSize: Math.min(...textTargets.map((element) => Number.parseFloat(getComputedStyle(element).fontSize))),
      minTouchSize: Math.min(...touchTargets.map((element) => {
        const box = element.getBoundingClientRect();
        return Math.min(box.width, box.height);
      })),
      scrollWidth: document.documentElement.scrollWidth,
      textCount: textTargets.length,
      touchCount: touchTargets.length,
    };
  })()`)
}

assert.equal(fs.existsSync(path.join(webRoot, 'index.html')), true, `Build ${webRoot} before running the journey.`)
const runRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'yuanqi-journey-'))
const profile = path.join(runRoot, 'profile')
const downloads = path.join(runRoot, 'downloads')
fs.mkdirSync(profile)
fs.mkdirSync(downloads)
const { port, server } = await startServer()
const debugPort = 11_300 + Math.floor(Math.random() * 400)
const browser = childProcess.spawn(findBrowser(), [
  '--headless=new', '--disable-gpu', '--no-first-run', '--no-sandbox', '--hide-scrollbars',
  `--remote-debugging-port=${debugPort}`, `--user-data-dir=${profile}`, 'about:blank',
], { stdio: 'ignore' })
let page

try {
  await waitFor(() => requestJson(`http://127.0.0.1:${debugPort}/json/version`), 'Browser debugging did not start.')
  const basePath = servedBasePath ? `/${servedBasePath}/` : '/'
  const appUrl = `http://127.0.0.1:${port}${basePath}`
  page = await openPage(debugPort, appUrl)
  const results = []

  for (const viewport of [
    { height: 720, name: 'small', scale: 2, width: 320 },
    { height: 844, name: 'mobile', scale: 3, width: 390 },
    { height: 932, name: 'large-mobile', scale: 3, width: 430 },
    { height: 900, name: 'desktop', scale: 1, width: 1440 },
  ]) {
    const viewportName = `${viewport.width}x${viewport.height}`
    const viewportDownloads = path.join(downloads, viewport.name)
    fs.mkdirSync(viewportDownloads)
    await page.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: viewportDownloads })
    await page.send('Emulation.setDeviceMetricsOverride', {
      deviceScaleFactor: viewport.scale, height: viewport.height, mobile: false, width: viewport.width,
    })
    await page.send('Page.navigate', { url: `${appUrl}?journey=${viewport.name}-${Date.now()}` })
    await waitForExpression(page, `document.readyState === 'complete' && Boolean(document.querySelector('[data-mission-card]'))`, `${viewportName} did not load.`)
    await page.evaluate(`localStorage.clear(); true`)
    await page.send('Page.reload', { ignoreCache: true })
    await waitForExpression(page, `document.readyState === 'complete' && Boolean(document.querySelector('[data-mission-card]'))`, `${viewportName} did not reset.`)

    const layout = await inspectMission(page)
    assert.equal(layout.scrollWidth, layout.clientWidth, `${viewportName} has page-level horizontal overflow.`)
    assert.ok(layout.textCount > 0 && layout.minFontSize >= 12, `${viewportName} has ${layout.minFontSize}px core decision text.`)
    assert.ok(layout.touchCount > 0 && layout.minTouchSize >= 44, `${viewportName} has a ${layout.minTouchSize}px touch target.`)

    await page.evaluate(`(() => {
      const input = document.querySelector('[data-mission-form] input[name="name"]');
      const descriptor = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
      descriptor.set.call(input, 'Joyce');
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    })()`)
    await activate(page, '[data-mission-candidate="sunlit-breeze"]')
    await waitForExpression(page, `document.querySelector('[data-mission-confirm]').disabled === false`, `${viewportName} could not select a route.`)
    await activate(page, '[data-mission-confirm]')
    await waitForExpression(page, `document.querySelector('[data-mission-download]').disabled === false`, `${viewportName} did not confirm the human choice.`)

    const before = new Set(fs.readdirSync(viewportDownloads))
    await activate(page, '[data-mission-download]')
    const decisionPath = await waitForDownload(viewportDownloads, before)
    const decision = fs.readFileSync(decisionPath, 'utf8')
    assert.match(decision, /Joyce/u)
    assert.match(decision, /人工确认/u)

    await activate(page, '[data-mission-feedback] input[value="too-salty"]')
    await waitForExpression(page, `document.querySelector('[data-mission-feedback] button[type="submit"]').disabled === false`, `${viewportName} could not select feedback.`)
    await activate(page, '[data-mission-feedback] button[type="submit"]')
    await waitForExpression(page, `document.querySelector('.climate-mission-ticket')?.textContent.includes('2')`, `${viewportName} feedback did not create round two.`)
    const firstCandidate = await page.evaluate(`document.querySelector('[data-mission-candidate]')?.dataset.missionCandidate`)
    assert.equal(firstCandidate, 'peach-haze', `${viewportName} feedback did not rerank the next round.`)

    await page.send('Page.navigate', { url: `${appUrl}#validation` })
    await waitForExpression(page, `document.querySelector('button[aria-current="page"]')?.textContent.includes('去快测')`, `${viewportName} copied validation link did not open.`)
    await activate(page, '[data-workspace="jury"]')
    await waitForExpression(page, `location.hash === '#jury'`, `${viewportName} navigation did not update the URL.`)
    await page.evaluate(`history.back(); true`)
    await waitForExpression(page, `location.hash === '#validation' && document.querySelector('button[aria-current="page"]')?.textContent.includes('去快测')`, `${viewportName} back did not restore validation.`)

    results.push({
      downloadBytes: Buffer.byteLength(decision), feedbackReranked: true, minFontSize: layout.minFontSize,
      minTouchSize: layout.minTouchSize, overflowX: 0, shareableWorkspace: true, viewport: viewportName,
    })
  }

  assert.deepEqual(page.errors, [], `Browser errors: ${page.errors.join(' | ')}`)
  process.stdout.write(`${JSON.stringify({ artifact: path.basename(webRoot), dualEndJourney: true, results })}\n`)
} finally {
  if (page) {
    try { await page.send('Browser.close') } catch { /* browser already exited */ }
    page.socket.close()
  }
  server.closeAllConnections()
  await new Promise((resolve) => server.close(resolve))
  await Promise.race([new Promise((resolve) => browser.once('exit', resolve)), wait(2_000)])
  if (browser.exitCode === null && !browser.killed) browser.kill()
  try { await fs.promises.rm(runRoot, { force: true, maxRetries: 4, recursive: true, retryDelay: 250 }) } catch (error) {
    process.stderr.write(`[journey cleanup] ${error instanceof Error ? error.message : String(error)}\n`)
  }
}
