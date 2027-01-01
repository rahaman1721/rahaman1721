import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const CHROME_CANDIDATES = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
];
const BROWSER_BIN = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (!BROWSER_BIN) {
  throw new Error('No headless Chromium/Edge binary found for WebGL2 capture.');
}

const STUDIO_DIR = import.meta.dirname;
const ASSETS_DIR = path.resolve(STUDIO_DIR, '..', 'assets');
const TEMP_DIR = path.resolve(STUDIO_DIR, '.tmp-frames');
fs.mkdirSync(TEMP_DIR, { recursive: true });

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve);
      this.ws.addEventListener('error', reject);
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(JSON.stringify(msg.error)));
        else resolve(msg.result);
      }
    });
  }
  async send(method, params = {}) {
    await this.ready;
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() {
    this.ws.close();
  }
}

async function waitForDevTools(port) {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (res.ok) return await res.json();
    } catch {}
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error('Timed out waiting for Chrome DevTools endpoint.');
}

async function captureWebglSequence({ htmlFile, width, height, frames, fps, outWebpName, samplePngName, port }) {
  const userData = path.join(TEMP_DIR, `profile-${Date.now()}`);
  fs.mkdirSync(userData, { recursive: true });

  const chrome = spawn(
    BROWSER_BIN,
    [
      '--headless=new',
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${userData}`,
      '--use-gl=angle',
      '--use-angle=swiftshader',
      '--enable-webgl',
      '--ignore-gpu-blocklist',
      `--window-size=${width},${height}`,
      '--hide-scrollbars',
      pathToFileURL(path.join(STUDIO_DIR, htmlFile)).href,
    ],
    { stdio: 'ignore' },
  );

  try {
    const pages = await waitForDevTools(port);
    const target = pages.find((p) => p.type === 'page') ?? pages[0];
    const cdp = new CdpClient(target.webSocketDebuggerUrl);

    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await new Promise((r) => setTimeout(r, 400));

    await cdp.send('Runtime.evaluate', { expression: 'window.__CAPTURE_MODE__ = true;' });

    const frameDir = path.join(TEMP_DIR, outWebpName.replace(/\W+/g, '_'));
    fs.rmSync(frameDir, { recursive: true, force: true });
    fs.mkdirSync(frameDir, { recursive: true });

    for (let i = 0; i < frames; i++) {
      const t = i / frames;
      await cdp.send('Runtime.evaluate', {
        expression: `window.__renderAtPhase(${t.toFixed(6)});`,
      });
      const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
      const buf = Buffer.from(shot.data, 'base64');
      fs.writeFileSync(path.join(frameDir, `frame_${String(i).padStart(4, '0')}.png`), buf);
      if (i === 12 && samplePngName) {
        fs.writeFileSync(path.join(STUDIO_DIR, samplePngName), buf);
      }
    }
    cdp.close();

    const outPath = path.join(ASSETS_DIR, outWebpName);
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-framerate', String(fps),
        '-i', path.join(frameDir, 'frame_%04d.png'),
        '-c:v', 'libwebp_anim',
        '-loop', '0',
        '-q:v', '88',
        '-preset', 'picture',
        outPath,
      ],
      { stdio: 'pipe' },
    );

    const sizeKb = (fs.statSync(outPath).size / 1024).toFixed(1);
    console.log(`Rendered ${outWebpName} (${frames} WebGL2 frames @ ${fps}fps) -> ${sizeKb} KB`);
  } finally {
    chrome.kill('SIGKILL');
  }
}

await captureWebglSequence({
  htmlFile: 'hero-webgl.html',
  width: 1200,
  height: 280,
  frames: 60,
  fps: 25,
  outWebpName: 'hero-banner.webp',
  samplePngName: 'preview-hero.png',
  port: 9325,
});

await captureWebglSequence({
  htmlFile: 'footer-webgl.html',
  width: 1200,
  height: 112,
  frames: 48,
  fps: 24,
  outWebpName: 'footer-banner.webp',
  samplePngName: 'preview-footer.png',
  port: 9326,
});

try {
  fs.rmSync(TEMP_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 250 });
} catch {
  // Ignore transient Chromium file-handle teardown lock on Windows
}
