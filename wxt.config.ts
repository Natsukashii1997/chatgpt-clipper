import { execSync } from 'node:child_process';
import { defineConfig } from 'wxt';
import pkg from './package.json' with { type: 'json' };
import { buildVersion, gitCommitCount } from './src/lib/build-version.ts';

// 权限按最小原则：downloads（写不进 Vault 时退回下载、导出 PDF 存进「下载」）；两个 OpenAI 图片域名（后台取回答里的图片画进长图，
// 页面不给 CORS 头，用户 2026-11-02 同意）。页面访问只来自内容脚本的 matches（https://chatgpt.com/*、https://claude.ai/*，后者用户 2026-11-03 同意），
// 不要 <all_urls>、activeTab。debugger 只为一键导出 PDF（FR-15，常浩 2026-11-10 确认）：只接到插件自己开的打印页上，
// 导完马上断开；导出那一两秒浏览器顶部会出现「已开始调试此浏览器」提示条。
// scripting 和 host_permissions 里的 chatgpt.com、claude.ai 只为插件安装、更新后给已开的这两个站的页面补装内容脚本
// （FR-9，常浩 2026-11-19 选「只补装」，同日同意加这两个站的 host 权限）：内容脚本的 matches 不算 host 权限（L-24），
// 没有它 tabs.query 按网址查不到标签页、executeScript 被拒（2026-11-19 探针）。站点范围和内容脚本相同；
// 后台不向这两个站发请求。
// 各入口分开打包，时间只取一次，内容脚本、后台、设置页才是同一个值
const BUILT = new Date();
const BUILD = JSON.stringify(BUILT.toISOString());

// 扩展页的版本跟着构建走（#53）：末位是当前提交的提交数，显示名带打包时间；取不到提交数（含浅克隆）时用 package.json 的版本
const commits = gitCommitCount(cmd => execSync(cmd, { stdio: ['ignore', 'pipe', 'ignore'] }).toString());
const { version, version_name } = buildVersion(pkg.version, commits, BUILT);

export default defineConfig({
  srcDir: 'src',
  // 发给别人的 zip 名也用这个版本，不再一直是 package.json 的 0.1.0
  zip: { artifactTemplate: `{{name}}-${version}-{{browser}}.zip` },
  // 打包时间写进代码：设置页和自检显示它，用来确认浏览器里跑的是不是刚打的这一版（L-26）
  vite: () => ({ define: { __BUILD__: BUILD } }),
  manifest: {
    version,
    version_name,
    name: 'AI 回答收藏器',
    // 工具栏按钮（#55）：没有它 Chrome 把图标画成灰的；正常时彩色，写不进 Obsidian 时后台换成灰色（background.ts refreshToolbar）
    action: { default_title: 'AI 回答收藏器', default_icon: { 16: 'icon/16.png', 32: 'icon/32.png' } },
    description: '把 ChatGPT 或 Claude 的某条回答存成长图和 Markdown 笔记，写进 Obsidian。全部本地处理，不上传。',
    permissions: ['downloads', 'debugger', 'scripting'],
    host_permissions: ['https://images.openai.com/*', 'https://*.oaiusercontent.com/*', 'https://chatgpt.com/*', 'https://claude.ai/*'],
  },
});
