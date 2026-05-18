const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { pathToFileURL } = require('url');

const root = path.resolve(__dirname, '..');
const outputDir = path.join(root, 'public', 'images', 'readme');
const profileDir = path.join(root, '.tmp', 'readme-shot-profile');
const chromePort = 9222;
const viewport = { width: 1440, height: 1100, deviceScaleFactor: 1 };

fs.mkdirSync(outputDir, { recursive: true });
fs.mkdirSync(profileDir, { recursive: true });

const chromeCandidates = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
];

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function getChromePath() {
  const hit = chromeCandidates.find(p => fs.existsSync(p));
  if (!hit) {
    throw new Error('未找到 Chrome / Edge 可执行文件');
  }
  return hit;
}

async function waitFor(condition, timeoutMs, label) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const ok = await condition();
    if (ok) return true;
    await sleep(300);
  }
  throw new Error(`等待超时: ${label}`);
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.ws = null;
    this.id = 0;
    this.pending = new Map();
    this.eventWaiters = new Map();
  }

  async connect() {
    await new Promise((resolve, reject) => {
      const ws = new WebSocket(this.wsUrl);
      this.ws = ws;
      ws.onopen = () => resolve();
      ws.onerror = (err) => reject(err);
      ws.onmessage = (event) => this._handleMessage(event.data.toString());
      ws.onclose = () => {
        for (const { reject } of this.pending.values()) {
          reject(new Error('CDP 连接已关闭'));
        }
        this.pending.clear();
      };
    });
  }

  _handleMessage(raw) {
    const msg = JSON.parse(raw);
    if (msg.id) {
      const task = this.pending.get(msg.id);
      if (!task) return;
      this.pending.delete(msg.id);
      if (msg.error) task.reject(new Error(msg.error.message || 'CDP error'));
      else task.resolve(msg.result || {});
      return;
    }
    if (msg.method) {
      const queue = this.eventWaiters.get(msg.method);
      if (queue && queue.length) {
        const waiter = queue.shift();
        waiter.resolve(msg.params || {});
      }
    }
  }

  cmd(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++this.id;
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  waitEvent(method, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`等待事件超时: ${method}`)), timeoutMs);
      const queue = this.eventWaiters.get(method) || [];
      queue.push({
        resolve: (value) => {
          clearTimeout(timer);
          resolve(value);
        },
        reject,
      });
      this.eventWaiters.set(method, queue);
    });
  }

  async close() {
    if (!this.ws) return;
    this.ws.close();
    await sleep(100);
  }
}

async function getPageDebuggerUrl() {
  const list = await fetch(`http://127.0.0.1:${chromePort}/json/list`).then(r => r.json());
  const page = list.find(t => t.type === 'page');
  if (!page) throw new Error('没有可用的 page target');
  return page.webSocketDebuggerUrl;
}

async function screenshotPage(cdp, filePath) {
  const { data } = await cdp.cmd('Page.captureScreenshot', {
    format: 'png',
    fromSurface: true,
  });
  fs.writeFileSync(filePath, Buffer.from(data, 'base64'));
  console.log(`已保存: ${path.relative(root, filePath)}`);
}

async function screenshotClip(cdp, filePath, clip) {
  const { data } = await cdp.cmd('Page.captureScreenshot', {
    format: 'png',
    fromSurface: true,
    clip,
  });
  fs.writeFileSync(filePath, Buffer.from(data, 'base64'));
  console.log(`已保存: ${path.relative(root, filePath)}`);
}

async function evaluate(cdp, expression) {
  const res = await cdp.cmd('Runtime.evaluate', {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  return res?.result?.value;
}

async function waitForText(cdp, text, timeoutMs = 15000) {
  await waitFor(async () => {
    const found = await evaluate(
      cdp,
      `(() => Array.from(document.querySelectorAll('*')).some(el => (el.textContent || '').includes(${JSON.stringify(text)})))()`
    );
    return Boolean(found);
  }, timeoutMs, `文本 ${text}`);
}

async function scrollToText(cdp, text) {
  await evaluate(
    cdp,
    `(() => {
      const el = Array.from(document.querySelectorAll('h1,h2,h3,h4,p,button,span,div')).find(node => (node.textContent || '').includes(${JSON.stringify(text)}));
      if (!el) return false;
      el.scrollIntoView({ block: 'center', inline: 'nearest' });
      return true;
    })()`
  );
  await sleep(700);
}

async function goto(cdp, url, waitMs = 3000) {
  const loadPromise = cdp.waitEvent('Page.loadEventFired', 40000).catch(() => null);
  await cdp.cmd('Page.navigate', { url });
  await loadPromise;
  await sleep(waitMs);
}

async function captureStatisticsLab(cdp) {
  await goto(cdp, 'http://localhost:8501/book5/ch02', 6000);
  await waitForText(cdp, '统计实验室', 40000);
  await scrollToText(cdp, '统计实验室');
  await evaluate(cdp, `(() => {
    const title = Array.from(document.querySelectorAll('h3')).find(el => (el.textContent || '').includes('统计实验室'));
    const card = title ? title.closest('div.bg-gradient-to-br') : null;
    const svg = card ? card.querySelector('svg') : null;
    const point = svg ? svg.querySelector('circle[fill="#3b82f6"]') : null;
    if (!svg || !point) return false;
    const s = svg.getBoundingClientRect();
    const p = point.getBoundingClientRect();
    point.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, clientX: p.left + p.width / 2, clientY: p.top + p.height / 2 }));
    svg.dispatchEvent(new MouseEvent('mousemove', { bubbles: true, clientX: s.left + s.width * 0.76, clientY: s.top + s.height * 0.32 }));
    svg.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, clientX: s.left + s.width * 0.76, clientY: s.top + s.height * 0.32 }));
    return true;
  })()`);
  await sleep(900);
  const ok = await evaluate(cdp, `(() => {
    const title = Array.from(document.querySelectorAll('h3')).find(el => (el.textContent || '').includes('统计实验室'));
    const header = title ? title.closest('div.text-center') : null;
    const root = header ? header.parentElement : null;
    if (!root) return false;
    const r = root.getBoundingClientRect();
    window.scrollTo({ top: Math.max(0, window.scrollY + r.top - 24), behavior: 'instant' });
    return true;
  })()`);
  if (!ok) throw new Error('未定位到 StatisticsLab 组件');
  await sleep(800);
  await screenshotPage(cdp, path.join(outputDir, 'statistics-lab.png'));
}

async function captureDistributionMorpher(cdp) {
  await goto(cdp, 'http://localhost:8501/book5/ch02', 2500);
  await waitForText(cdp, '分布变形器', 20000);
  await scrollToText(cdp, '分布变形器');
  await evaluate(cdp, `(() => {
    const title = Array.from(document.querySelectorAll('h3')).find(el => (el.textContent || '').includes('分布变形器'));
    let root = title;
    while (root && !(root.querySelectorAll && root.querySelectorAll('input[type="range"]').length >= 3)) {
      root = root.parentElement;
    }
    if (!root) return false;
    const sliders = root.querySelectorAll('input[type="range"]');
    const values = ['1.5', '1.6', '0.7'];
    sliders.forEach((slider, i) => {
      slider.value = values[i];
      slider.dispatchEvent(new Event('input', { bubbles: true }));
      slider.dispatchEvent(new Event('change', { bubbles: true }));
    });
    return true;
  })()`);
  await sleep(900);
  const ok = await evaluate(cdp, `(() => {
    const title = Array.from(document.querySelectorAll('h3')).find(el => (el.textContent || '').includes('分布变形器'));
    const header = title ? title.closest('div.text-center') : null;
    const root = header ? header.parentElement : null;
    if (!root) return false;
    const r = root.getBoundingClientRect();
    window.scrollTo({ top: Math.max(0, window.scrollY + r.top - 24), behavior: 'instant' });
    return true;
  })()`);
  if (!ok) throw new Error('未定位到 DistributionMorpher 组件');
  await sleep(800);
  await screenshotPage(cdp, path.join(outputDir, 'distribution-morpher.png'));
}

async function capturePathWalking(cdp) {
  await goto(cdp, 'http://localhost:8501/book6/ch15', 5000);
  await waitForText(cdp, '路径行走动画', 30000);
  await scrollToText(cdp, '路径行走动画');
  await evaluate(cdp, `(() => {
    const clickByText = (text) => {
      const btn = Array.from(document.querySelectorAll('button')).find(el => (el.innerText || '').includes(text));
      if (btn) btn.click();
      return Boolean(btn);
    };
    clickByText('Cycle');
    clickByText('2x');
    clickByText('播放');
    return true;
  })()`);
  await sleep(2200);
  const ok = await evaluate(cdp, `(() => {
    const title = Array.from(document.querySelectorAll('h3')).find(el => (el.textContent || '').includes('路径行走动画'));
    const header = title ? title.closest('div.bg-gradient-to-r') : null;
    const root = header ? header.parentElement : null;
    if (!root) return false;
    const r = root.getBoundingClientRect();
    window.scrollTo({ top: Math.max(0, window.scrollY + r.top - 24), behavior: 'instant' });
    return true;
  })()`);
  if (!ok) throw new Error('未定位到 PathWalkingDemo 组件');
  await sleep(800);
  await screenshotPage(cdp, path.join(outputDir, 'path-walking-demo.png'));
}

async function captureCovariancePlay(cdp) {
  await goto(cdp, 'http://localhost:8501/book5/ch02', 4500);
  await waitForText(cdp, '协方差与相关性矩阵', 30000);
  await scrollToText(cdp, '协方差与相关性矩阵');
  await evaluate(cdp, `(() => {
    const title = Array.from(document.querySelectorAll('h3')).find(el => (el.textContent || '').includes('协方差与相关性矩阵'));
    let root = title;
    while (root && !(root.querySelectorAll && root.querySelector('svg') && root.querySelectorAll('button').length >= 2)) {
      root = root.parentElement;
    }
    if (!root) return false;
    const buttons = Array.from(root.querySelectorAll('button'));
    const covBtn = buttons.find(btn => (btn.textContent || '').includes('协方差矩阵'));
    if (covBtn) covBtn.click();
    const cells = Array.from(root.querySelectorAll('svg rect')).filter(el => {
      const fill = el.getAttribute('fill') || '';
      return fill && fill !== 'white' && fill !== '#e2e8f0' && !fill.startsWith('url(');
    });
    const targetCell = cells.length > 6 ? cells[6] : cells[0];
    if (targetCell) {
      targetCell.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    }
    return true;
  })()`);
  await sleep(1000);
  const ok = await evaluate(cdp, `(() => {
    const title = Array.from(document.querySelectorAll('h3')).find(el => (el.textContent || '').includes('协方差与相关性矩阵'));
    const header = title ? title.closest('div.text-center') : null;
    const root = header ? header.parentElement : null;
    if (!root) return false;
    const r = root.getBoundingClientRect();
    window.scrollTo({ top: Math.max(0, window.scrollY + r.top - 24), behavior: 'instant' });
    return true;
  })()`);
  if (!ok) throw new Error('未定位到 CovariancePlay 组件');
  await sleep(800);
  await screenshotPage(cdp, path.join(outputDir, 'covariance-play.png'));
}

async function captureEduFlowLesson(cdp) {
  const fileUrl = pathToFileURL(path.join(root, 'EduFlow', 'teaching_outputs', 'optimized_test', 'contrastive_learning_09_parameter_variation_optimized.html')).href;
  await goto(cdp, fileUrl, 2500);
  await evaluate(cdp, `(() => {
    window.scrollTo(0, 0);
    const slider = document.querySelector('input[type="range"]');
    if (slider) {
      const max = parseFloat(slider.max || '1');
      const min = parseFloat(slider.min || '0');
      slider.value = String(min + (max - min) * 0.72);
      slider.dispatchEvent(new Event('input', { bubbles: true }));
      slider.dispatchEvent(new Event('change', { bubbles: true }));
    }
    return Boolean(slider);
  })()`);
  await sleep(1000);
  await screenshotPage(cdp, path.join(outputDir, 'eduflow-generated-lesson.png'));
}

async function main() {
  const chromePath = getChromePath();
  const chrome = spawn(chromePath, [
    `--remote-debugging-port=${chromePort}`,
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${profileDir}`,
    'about:blank',
  ], { stdio: 'ignore' });

  const cleanup = () => {
    if (!chrome.killed) {
      try { chrome.kill(); } catch {}
    }
  };
  process.on('exit', cleanup);
  process.on('SIGINT', () => { cleanup(); process.exit(1); });
  process.on('SIGTERM', () => { cleanup(); process.exit(1); });

  try {
    await waitFor(async () => {
      try {
        const res = await fetch(`http://127.0.0.1:${chromePort}/json/version`);
        return res.ok;
      } catch {
        return false;
      }
    }, 15000, 'Chrome DevTools 启动');

    const wsUrl = await getPageDebuggerUrl();
    const cdp = new CDPClient(wsUrl);
    await cdp.connect();

    await cdp.cmd('Page.enable');
    await cdp.cmd('Runtime.enable');
    await cdp.cmd('Emulation.setDeviceMetricsOverride', {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: viewport.deviceScaleFactor,
      mobile: false,
    });

    await captureStatisticsLab(cdp);
    await captureDistributionMorpher(cdp);
    await capturePathWalking(cdp);
    await captureCovariancePlay(cdp);
    await captureEduFlowLesson(cdp);

    await cdp.close();
    cleanup();
    console.log('全部截图完成');
  } catch (err) {
    cleanup();
    console.error(err);
    process.exit(1);
  }
}

main();
