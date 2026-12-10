// 收藏按钮（左侧书签丝带）与右下角进度卡，方案三（用户 2026-11-02 选定）。
// 都放在 Shadow DOM 里：不受 ChatGPT 样式影响；宿主带 UI_ATTR，快照时排除，不会截进长图。
import { ANSWER_GUTTER } from './adapter';
import { escapeHtml } from './dom';

export const UI_ATTR = 'data-clipper-ui';
export const STEPS = ['快照', 'PNG 文件', 'MD 文件', '入库'] as const;
export type RibbonState = 'idle' | 'busy' | 'done' | 'err';

// 丝带吸顶时离滚动容器顶部的距离，避开 ChatGPT 顶栏（52px）
const STICKY_TOP = 64;
// 丝带画在回答左侧空白里，再往左会被 ChatGPT 外层容器裁掉
const RIBBON_W = 18, RIBBON_LEFT = -(ANSWER_GUTTER - 1);
// 丝带上的字都竖着写在丝带上，选中和整段都是斜纹「荧光笔」：选中蓝色往右下斜，整段紫色往右上斜（2026-11-04 用户选「丝带统一」A 版）；
// 深色斜纹上的白字看不清，改成浅色斜纹配深色字（同日选「丝带清晰度」B 版），丝带加宽到 18px。
// 往下拉丝带收藏整段对话（2026-11-04 用户选定「拉长书签」A 版）：往下移动超过 PULL_START 才算拉，不然算点击；
// 拉过 PULL_READY 松手就收整段；再拉过 PULL_PDF 变灰蓝横纹，松手只导出被拉的这一条的 PDF、不进 Obsidian（2026-11-23 常浩选「拉得更长」二版，#28；2026-11-29 改成只导这一条）；
// 丝带最长拉到 60 + PULL_MAX
export const PULL_START = 6, PULL_READY = 100, PULL_PDF = 200;
const PULL_MAX = 320;

const RIBBON_CSS = `
:host{all:initial;display:block;position:absolute;top:0;bottom:0;left:${RIBBON_LEFT}px;width:${RIBBON_W}px;pointer-events:none}
.st{position:sticky;top:${STICKY_TOP}px}
.rib{pointer-events:auto;display:block;position:relative;width:${RIBBON_W}px;height:44px;border:0;padding:0;margin:0;cursor:pointer;touch-action:none;
  background:#ffb020;clip-path:polygon(0 0,100% 0,100% 100%,50% calc(100% - 8px),0 100%);opacity:.35;transition:height .18s,opacity .18s}
.rib:hover,.rib:focus-visible{height:60px;opacity:1;outline:none}
.rib.on{opacity:1}
.rib.busy{background:#2f6bff;cursor:progress}
.rib.done{background:#10a37f;opacity:.75}
.rib.err{background:#d93025}
.rib.pick{opacity:1;background:repeating-linear-gradient(135deg,#bcd2ff 0 5px,#dce7ff 5px 10px)}
.rib.pull{opacity:1;transition:none;cursor:grabbing;background:repeating-linear-gradient(45deg,#ffd987 0 5px,#ffeabd 5px 10px)}
.rib.ready{background:repeating-linear-gradient(45deg,#cdc2ff 0 5px,#e4ddff 5px 10px)}
.rib.paper{background:repeating-linear-gradient(0deg,#c3cde0 0 4px,#e8ecf4 4px 8px)}
.vt{display:none;position:absolute;left:0;right:0;top:7px;writing-mode:vertical-rl;text-orientation:upright;color:#7a4b00;letter-spacing:1px;white-space:nowrap;
  font:700 11.5px/${RIBBON_W}px -apple-system,BlinkMacSystemFont,"PingFang SC","Segoe UI",sans-serif}
.rib.long .vt,.rib.pick .vt{display:block}
.rib.pick .vt{color:#1438b8}
.rib.ready .vt{color:#3a1fc2}
.rib.paper .vt{color:#22324f}`;

const DOCK_CSS = `
:host{all:initial}
.dock{position:fixed;right:16px;bottom:96px;z-index:2147483647;display:flex;flex-direction:column;gap:8px;width:280px;
  font:12px/1.5 -apple-system,BlinkMacSystemFont,"PingFang SC","Segoe UI",sans-serif;color:#0d0d0d}
.card{background:#fff;border:1px solid #e5e5e5;border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.12);padding:12px 14px}
.hd{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
.hd b{font-size:13px;font-weight:600;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.hd span{color:#6b6b6b;flex:none}
ol{list-style:none;margin:12px 0 0;padding:0;display:grid;grid-template-columns:repeat(var(--n),1fr);position:relative}
ol::before{content:"";position:absolute;left:calc(50% / var(--n));right:calc(50% / var(--n));top:8px;height:2px;background:#ececec}
li{text-align:center;position:relative;color:#9a9a9a;font-size:11px}
li i{display:block;width:18px;height:18px;margin:0 auto 4px;border-radius:50%;background:#fff;border:2px solid #dcdcdc;
  font-style:normal;font-size:10px;line-height:14px;color:#fff;font-weight:700}
li.ok{color:#0d0d0d}li.ok i{background:#10a37f;border-color:#10a37f}
li.on{color:#2f6bff}li.on i{border-color:#2f6bff;border-top-color:#eaf0ff;animation:spin .8s linear infinite}
li.bad{color:#d93025}li.bad i{background:#d93025;border-color:#d93025}
li.warn{color:#b26a00}li.warn i{background:#f0a400;border-color:#f0a400}
li small{display:block;color:#6b6b6b;font-size:10px}
@keyframes spin{to{transform:rotate(360deg)}}
.loc{margin-top:12px;padding:8px 10px;border-radius:8px;display:flex;gap:8px;align-items:center}
.loc.ok{background:#e7f6f1}.loc.bad{background:#fdecea}.loc.warn{background:#fff4dc}
.loc .k{font-size:15px;flex:none}
.loc .v{flex:1;min-width:0}
.loc .v div:first-child{font-weight:600}
.loc .v div:nth-child(2){color:#6b6b6b;overflow-wrap:anywhere}
.loc.link{cursor:pointer}
.loc.link:hover{background:#d5efe6;box-shadow:inset 0 0 0 1px #9fd8c5}
.loc.link .v .go{display:none;color:#10a37f;font-weight:600}
.loc.link:hover .v .sub{display:none}
.loc.link:hover .v .go{display:block}
button.a{font:inherit;border:1px solid #0d0d0d;background:#0d0d0d;color:#fff;border-radius:7px;padding:3px 10px;cursor:pointer;flex:none}
button.a:hover{background:#333}
.pdf{margin-top:10px;display:flex;align-items:center;gap:8px;min-width:0}
.pdf .pb{font:inherit;font-weight:600;border:1px solid #c9cfdb;background:#fff;color:#22324f;border-radius:7px;padding:4px 10px;cursor:pointer;display:flex;align-items:center;gap:6px;flex:none}
.pdf .pb:hover{background:#f1f4fa}
.pdf .pb[disabled]{cursor:progress;color:#6b6b6b;background:#fff}
.pdf .n{color:#6b6b6b;font-size:11px;min-width:0}
.pdf .ok{color:#22324f;font-weight:600;flex:1;min-width:0}
.pdf .ok span{font-weight:400;color:#6b6b6b}
.pdf .bad{color:#d93025;flex:1;min-width:0;overflow-wrap:anywhere}
.pdf .lk{font:inherit;font-size:11px;background:none;border:0;color:#2f6bff;cursor:pointer;padding:0;flex:none}
.pdf .lk:hover{text-decoration:underline}
.pdf .sp{width:12px;height:12px;border-radius:50%;border:2px solid #c9cfdb;border-top-color:#2f6bff;animation:spin .8s linear infinite;box-sizing:border-box}
.toast{background:#fff;border:1px solid #f1d8a8;border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.12);padding:10px 12px;display:flex;gap:9px;align-items:flex-start}
.toast .ic{width:20px;height:20px;border-radius:50%;background:#f0a400;color:#fff;font-weight:700;display:grid;place-items:center;flex:none}
.toast .bd{display:grid;gap:7px;min-width:0;flex:1}
.toast b{display:block;font-size:12.5px}
.toast .s{color:#6b6b6b}
.toast .x{font:inherit;color:#a3a3a3;background:none;border:0;padding:0;cursor:pointer;flex:none}
.toast .x:hover{color:#0d0d0d}
.toast .acts button{font:inherit;font-size:12px;border-radius:7px;padding:4px 10px;cursor:pointer;background:#0d0d0d;color:#fff;border:1px solid #0d0d0d}
.toast .acts button:hover{background:#333}`;

function shadowHost(tag: string, css: string): { host: HTMLElement; root: ShadowRoot } {
  const host = document.createElement(tag);
  host.setAttribute(UI_ATTR, '');
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>${css}</style>`;
  return { host, root };
}

/** 等丝带弹回的动画放完。松手后紧接着读回答，长回答会占住页面几秒，动画一帧都画不出来，丝带看着像卡住了（L-30）。
 *  弹到一半指针离开丝带，浏览器会换一段新动画接着弹，所以每帧看一次，直到一段都不剩；
 *  最多等 600ms：标签页切到后台时动画不走，不能一直等 */
async function settled(el: Element) {
  let late = false;
  const timeout = new Promise<void>(r => setTimeout(() => { late = true; r(); }, 600));
  do await Promise.race([timeout, new Promise(r => requestAnimationFrame(() => setTimeout(r, 0)))]);
  while (!late && el.getAnimations().length);
}

/** 在回答里挂一条丝带（绝对定位在左侧空白处，不影响回答布局）。
 *  pick(n)：回答里选中了 n 块时丝带拉长成浅蓝斜纹「荧光笔」，深蓝字竖着写「收藏选中·N块」，点它只收这几块（FR-12）；n 为 0 恢复。
 *  按住往下拉：丝带跟着变长（浅琥珀斜纹「继续下拉」），拉过 PULL_READY 变浅紫斜纹、写「松手收藏整段」，松手调 onPull；
 *  拉过 PULL_PDF 变灰蓝横纹、写「松手只导PDF」，松手调 onPdf；不到位松手就弹回 */
export function mountRibbon(answer: HTMLElement, onClick: () => void, onPull: () => void, onPdf: () => void) {
  if (getComputedStyle(answer).position === 'static') answer.style.position = 'relative';
  const { host, root } = shadowHost('clipper-ribbon', RIBBON_CSS);
  root.innerHTML += '<div class="st"><button class="rib" title="收藏这条回答" aria-label="收藏这条回答"><span class="vt"></span></button></div>';
  const btn = root.querySelector('button')!, vt = root.querySelector<HTMLElement>('.vt')!;
  let state: RibbonState = 'idle', picked = 0, pull = -1;   // pull：往下拉了多少 px，没在拉是 -1
  const draw = () => {
    const on = btn.classList.contains('on');
    const pick = picked > 0 && state !== 'busy', label = `收藏选中·${picked}块`;
    btn.className = pull >= 0 ? `rib pull ${pull >= PULL_PDF ? 'paper' : pull >= PULL_READY ? 'ready' : ''} ${pull > 50 ? 'long' : ''}`
      : `rib ${state !== 'idle' ? state : ''} ${pick ? 'pick' : ''}`;
    btn.classList.toggle('on', on);
    // 选中时丝带拉长到放得下竖排字（每字约 13px）
    btn.style.height = pull >= 0 ? `${60 + pull}px` : pick ? `${Math.max(104, 22 + label.length * 13)}px` : '';
    vt.textContent = pull >= 0 ? (pull >= PULL_PDF ? '松手只导PDF' : pull >= PULL_READY ? '松手收藏整段' : '继续下拉') : pick ? label : '';
    btn.title = picked ? `只收藏选中的 ${picked} 块` : '收藏这条回答';
    btn.setAttribute('aria-label', btn.title);
  };
  // 拉过的那次松手后浏览器可能还补一个 click，不算点击
  let dragged = false;
  btn.addEventListener('pointerdown', e => {
    e.preventDefault();   // 点丝带不清掉选区
    if (e.button !== 0) return;
    const y0 = e.clientY, id = e.pointerId, off = new AbortController();
    dragged = false;
    // 抓住指针：移到同源的内嵌框架上也跟着动、松手也收得到（跨域的框架抓不住，靠下面 move 里的兜底弹回）
    btn.setPointerCapture(id);
    const end = (released: boolean) => {
      off.abort();
      const run = !released ? undefined : pull >= PULL_PDF ? onPdf : pull >= PULL_READY ? onPull : undefined;
      pull = -1;
      draw();   // 去掉内联高度，丝带按 transition 弹回原长
      if (run) void settled(btn).then(run);
    };
    const move = (ev: PointerEvent) => {
      if (ev.pointerId !== id) return;
      // 左键已经不按着了，松手却没收到（被网页拦掉）：只弹回，不替用户收藏或导出
      if (!(ev.buttons & 1)) return end(false);
      const dy = ev.clientY - y0;
      if (pull < 0 && dy <= PULL_START) return;
      dragged = true;
      pull = Math.max(0, Math.min(PULL_MAX, dy));
      draw();
    };
    // 挂在窗口的捕获阶段：网页在里层 stopPropagation 也拦不掉
    const opts = { capture: true, signal: off.signal };
    addEventListener('pointermove', move, opts);
    addEventListener('pointerup', ev => { if (ev.pointerId === id) end(true); }, opts);
    addEventListener('pointercancel', ev => { if (ev.pointerId === id) end(false); }, opts);
  });
  btn.addEventListener('click', e => {
    e.stopPropagation();
    if (dragged) { dragged = false; return; }
    onClick();
  });
  // 鼠标在回答上时丝带变实
  answer.addEventListener('mouseenter', () => btn.classList.add('on'));
  answer.addEventListener('mouseleave', () => btn.classList.remove('on'));
  answer.appendChild(host);
  return {
    set(s: RibbonState) { state = s; draw(); },
    pick(n: number) { if (n !== picked) { picked = n; draw(); } },
  };
}

let dockRoot: HTMLElement | null = null;
function dock(): HTMLElement {
  if (dockRoot?.isConnected) return dockRoot;
  const { host, root } = shadowHost('clipper-dock', DOCK_CSS);
  root.innerHTML += '<div class="dock"></div>';
  document.body.appendChild(host);
  return (dockRoot = root.querySelector('.dock')!);
}

export type StepState = '' | 'on' | 'ok' | 'warn' | 'bad';
const ICON: Record<StepState, string> = { '': '', on: '', ok: '✓', warn: '!', bad: '!' };

/** 结束时底部的「存到哪里」：图标、第一行（收藏文件夹或结果）、第二行（子文件夹或原因）；warn 存下了但改版自检没过，标黄；
 *  open 整块可点（在 Obsidian 里打开），悬停时第二行换成 label；href 是要打开的链接（记在块上，便于排查） */
export interface Place { icon: string; head: string; sub: string; warn?: boolean; open?: { label: string; href?: string; run: () => void } }

/** 卡片底部的「导出 PDF」（FR-15，2026-11-10 常浩选 A 版）：run 导出，返回页数和「在访达中显示」 */
export type Pdf = () => Promise<{ pages: number; show: () => void }>;

/** 只导出 PDF（拉过 PULL_PDF 松手，#28，只导被拉的这一条）的进度卡三步 */
export const PDF_STEPS = ['读回答', '排版', '存 PDF'] as const;

/** 右下角一张进度卡（B 版，用户 2026-11-02 选定）：顶部是收藏状态，四步横排成一条进度线，每步下面一个短结果；结束时给「存到哪里」和操作按钮。
 *  steps：收藏是四步 STEPS，只导出 PDF 是三步 PDF_STEPS */
export function progressCard(steps: readonly string[] = STEPS, headline = '收藏中…') {
  const el = document.createElement('div'), t0 = performance.now();
  el.className = 'card';
  const states: StepState[] = steps.map(() => ''), notes: string[] = steps.map(() => '');
  const draw = () => {
    el.innerHTML = `<div class="hd"><b></b><span>${((performance.now() - t0) / 1000).toFixed(1)}s</span></div><ol style="--n:${steps.length}">${steps.map(
      (s, i) => `<li class="${states[i]}"><i>${ICON[states[i]!]}</i>${s}${notes[i] ? `<small>${escapeHtml(notes[i]!)}</small>` : ''}</li>`).join('')}</ol>`;
    el.querySelector('b')!.textContent = headline;
  };
  draw();
  dock().appendChild(el);
  let timer = 0;
  return {
    step(i: number, state: StepState, note = '') { states[i] = state; notes[i] = note; draw(); },
    /** 收藏过程中改顶部的状态（整段收藏：「正在读第 k 条」） */
    title(s: string) { headline = s; draw(); },
    finish(ok: boolean, status: string, place: Place, action?: { label: string; run: () => void }, autoCloseMs = 0, pdf?: Pdf) {
      headline = status;
      if (!ok) states.forEach((st, i) => { if (st === 'on') states[i] = 'bad'; });   // 没做完的那步算失败，不再转圈
      draw();
      el.classList.add(ok ? 'ok' : 'bad');
      el.insertAdjacentHTML('beforeend', `<div class="loc ${place.warn ? 'warn' : ok ? 'ok' : 'bad'}"><span class="k"></span><div class="v"><div></div><div class="sub"></div></div></div>`);
      const loc = el.querySelector('.loc')!, [head, sub] = loc.querySelectorAll('.v div');
      loc.querySelector('.k')!.textContent = place.icon;
      head!.textContent = place.head;
      sub!.textContent = place.sub;
      if (!place.sub) sub!.remove();
      if (place.open) {
        const go = document.createElement('div');
        go.className = 'go';
        go.textContent = place.open.label;
        loc.querySelector('.v')!.appendChild(go);
        loc.classList.add('link');
        if (place.open.href) (loc as HTMLElement).dataset.href = place.open.href;
        loc.addEventListener('click', place.open.run);
      }
      if (action) {
        const b = document.createElement('button');
        b.className = 'a';
        b.textContent = action.label;
        b.addEventListener('click', action.run);
        loc.appendChild(b);
      }
      // 鼠标停在卡片上、正在导出 PDF 时不自动关
      let exporting = false;
      const arm = () => {
        clearTimeout(timer);
        if (autoCloseMs && !exporting && !el.matches(':hover')) timer = window.setTimeout(() => el.remove(), autoCloseMs);
      };
      if (pdf) pdfRow(el, pdf, busy => { exporting = busy; arm(); });
      el.addEventListener('mouseenter', () => clearTimeout(timer));
      el.addEventListener('mouseleave', arm);
      arm();
    },
    close() { clearTimeout(timer); el.remove(); },
  };
}

/** 导出 PDF 一行：按钮 + 「默认存储地址为「下载」」（常浩 2026-11-10 定的文案）→ 正在导出 → 已存到「下载」· N 页 + 在访达中显示；没导出成写原因 + 重试 */
function pdfRow(card: HTMLElement, pdf: Pdf, busy: (b: boolean) => void) {
  const row = document.createElement('div');
  row.className = 'pdf';
  card.appendChild(row);
  const idle = () => {
    row.innerHTML = '<button class="pb">📄 导出 PDF</button><span class="n">默认存储地址为「下载」</span>';
    row.querySelector('button')!.addEventListener('click', go);
  };
  const go = () => {
    row.innerHTML = '<button class="pb" disabled><i class="sp"></i>正在导出 PDF…</button>';
    busy(true);
    pdf().then(({ pages, show }) => {
      row.innerHTML = `<div class="ok">📄 已存到「下载」<span>· ${pages} 页</span></div><button class="lk">在访达中显示</button>`;
      row.querySelector('button')!.addEventListener('click', show);
    }, (e: Error) => {
      console.error('[chatgpt-clipper] 导出 PDF 失败', e);
      row.innerHTML = '<div class="bad"></div><button class="lk">重试</button>';
      row.querySelector('.bad')!.textContent = `没导出成：${e.message}`;
      row.querySelector('button')!.addEventListener('click', go);
    }).finally(() => busy(false));
  };
  idle();
}

/** 跳回原回答（2026-11-04 用户改选 C 版：开头一抹淡黄）：回答开头铺一层很淡的黄色、往下渐隐，没有边框；
 *  丝带同时变黄，停一下一起淡回去 */
export function flashAnswer(answer: HTMLElement) {
  if (getComputedStyle(answer).position === 'static') answer.style.position = 'relative';
  const { host } = shadowHost('clipper-flash', '');
  host.style.cssText = 'position:absolute;left:-10px;right:-6px;top:-6px;height:150px;border-radius:10px;pointer-events:none;z-index:1;'
    + 'background:linear-gradient(to bottom,rgba(255,176,32,.16),rgba(255,176,32,0))';
  answer.appendChild(host);
  const timing = { duration: 2600, easing: 'ease-out' };
  host.animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], timing).onfinish = () => host.remove();
  answer.querySelector(':scope > clipper-ribbon')?.shadowRoot?.querySelector('.rib')
    ?.animate([{ background: '#ffb020', opacity: 1 }, { background: '#ffb020', opacity: 1, offset: 0.65 }, {}], timing);
}

/** 提醒上的按钮：点了以后按钮那一行换成 run 返回的字（没返回就不换） */
export interface NoticeAct { label: string; run: () => string | void | Promise<string | void> }

/** 右下角一条黄色提醒，点 ✕ 关；acts 是告诉用户下一步的按钮。返回提醒元素（调用方可自己收起） */
export function notice(title: string, text: string, acts: NoticeAct[] = []): HTMLElement {
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = '<span class="ic">!</span><div class="bd"><div><b></b><div class="s"></div></div></div><button class="x" title="关闭" aria-label="关闭">✕</button>';
  el.querySelector('b')!.textContent = title;
  el.querySelector('.s')!.textContent = text;
  if (acts.length) {
    const row = document.createElement('div');
    row.className = 'acts';
    for (const a of acts) {
      const b = document.createElement('button');
      b.textContent = a.label;
      b.addEventListener('click', async () => { const said = await a.run(); if (said) row.textContent = said; });
      row.appendChild(b);
    }
    el.querySelector('.bd')!.appendChild(row);
  }
  el.querySelector('.x')!.addEventListener('click', () => el.remove());
  dock().appendChild(el);
  return el;
}
