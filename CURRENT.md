# 当前状态

当前阶段目标：没有进行中的阶段。上一阶段（工具栏图标正常时彩色、出问题时变灰，#55 / PR #56）2026-12-22 已验收收尾；项目冻结，日常使用照旧。

更新：2026-12-22。

### 主线：只导出 PDF｜完成 9/9（已收尾）

- ✅ 判断能不能做、出入口三版（常浩选 B）→ 嫌按 ⌥ 费劲，再出丝带三版（常浩选二版「拉得更长」）
- ✅ 实现、测试，PR #29 已合并（`81b2aea`）
- ✅ 修 ChatGPT 隐藏副本报「漏了」，PR #31 已合并（`e49ce14`），真实页面确认
- ✅ 真实 Chrome：Claude 站通过（6 问 6 答、8 页）；ChatGPT 短对话通过；丝带横纹和手势正常
- ✅ #32 第一版（PR #33，`7b47119`）已合并，但真实长对话仍只读到 1 条
- ✅ #32 第二版：滚动前发滚轮事件，PR #34 已合并（`13c63bd`）；真实 Chrome 长对话 5 轮 10 条全读到
- ✅ 「还在生成时跳过」（#35）：改认 `data-talvt-turn-state="in_progress"`，PR #36 已合并（`b9d2903`）；真实 Chrome 生成中拉一次，卡片标黄「第 2 轮还在生成，没导进去」，PDF 只有提问
- ✅ 新版下复验：ChatGPT 长对话整段收藏 5 问 5 答全收、滚回原位；Claude 站只导 PDF 3 轮 9 页
- ✅ 常浩验收（2026-11-23 经 agent-hud 回「验收，补登记并清理」）：DECIDED 11-23 那行补了提交号和验收；删了 worktree `../chatgpt-clipper-28`、`../chatgpt-clipper-35` 和本地分支 `claude/28-pull-pdf`、`claude/30-hidden-copies`、`claude/32-chatgpt-virtual`、`claude/32-wheel`、`claude/35-chatgpt-streaming`（PR 都已合并、目录里没有未提交改动；远端分支没动）

### 主线：评估后分批优化｜完成 6/7（已收尾，D ⏸）

- ✅ A 修缺陷（#21，已合并，2026-11-20 常浩验收）：长图里图片、字体没嵌进时标黄；恢复和整段消息限时；小硬化三处；Claude 兜底文件名
- ✅ B 文档对齐（#21，已合并）：AGENTS、README、PRD、LESSONS、验收矩阵对齐现状；旧交接归档；新建 GLOSSARY.md、docs/DECIDED.md
- ✅ PRD 里三处写了没实现的说法（点插件图标进入选择模式、处理伪元素、CDP 截图后备）：常浩 2026-11-21 经飞书回「全部给推荐」，按推荐删；15:24 飞书回「9合」，PR #26 已合并 `5a1fead`
- ✅ C 结构简化（#23，PR #24 已合并 `981cb45`）：五步都已做完，行为不变；2026-11-21 常浩验收（不含整段收藏、节选、Claude 站）
- ⏸ D 碰已定内容（常浩 11-22 说先不做）：① 改版自检补盲区（FR-9）② 笔记写稳定编号、已收藏清单可从 Vault 重建、manifest 加固定 key（FR-5、FR-10）；每项动手前单独发「改动确认」
- ✅ E 真实 Chrome 冒烟清单（PR #25 已合并 `386d25d`，2026-11-21 常浩经拍板清单回「A 组都按推荐」：先修触发表再合并）
- ✅ 清理旧 worktree（常浩 2026-11-21 经飞书回「全部给推荐」）：删了 claude-8-image-answer、claude-e-smoke、codex-audit-fix-1112、Sandbox 下的 hooks05 四个本机目录和本地分支，远端没动；`chatgpt-clipper-l07` 是别的会话的，没动



## 工具栏图标：正常时彩色，写不进 Obsidian 时变灰（2026-12-12，Claude，常浩说两个插件图标一直灰色、想「挂着的时候是彩色，出了问题再变成灰色」；常浩 2026-12-22 经 agent-hud 回「都按推荐」，PR #56 已合并 `576df03`，主目录已打包 0.1.87；常浩当天看过图标后回「验收」，已登记 DECIDED.md）

- 时间：开工 `2026-12-12 22:34`（开 issue 时 `date` 记录）。★ 来由：清单里没有 `action`（工具栏按钮），Chrome 把图标画成灰的；驿窗插件的清单同样没有 `action`。
- 改了哪些文件：`wxt.config.ts`（清单加 `action`）；`src/lib/toolbar.ts`（新：图标提示文字、像素变灰）；`src/entrypoints/background.ts`（`refreshToolbar()`：用入库同一个 `vaultDir()` 判断，正常换回彩色图标，写不进换成灰色并写原因；后台启动、浏览器启动、收藏和整段收藏写完、`status` 消息时判断，一次判断完再开始下一次；点图标打开设置页）；`src/lib/messages.ts`（`status` 消息）；`src/entrypoints/options/main.ts`（设置页每次刷新显示时发 `status`）；`tests/toolbar.test.mjs`（新，4 条）；`tests/e2e.test.mjs`（新增 1 条，放在「查授权一直不回」那条之前：那条跑完后台会一直走试读）；`src/lib/vault/dir.ts`（`findDir()` 多回一个 `probed`：授权是试读得出的）；`docs/PRD.md` FR-5、`public/安装说明.txt`；本文件。
- 测试：`npm run build && node --test tests/*.test.mjs` 原样结果 `ℹ tests 131` / `ℹ pass 131` / `ℹ fail 0`（`full-2.txt`，开始时 1 分钟负载 3.36；原 127 条 + 新 4 条）；`npx tsc --noEmit` 无报错；`check-rules` 通过。审查第 1 轮返修后 `ℹ tests 132` / `ℹ pass 132` / `ℹ fail 0`（`full-3.txt`，负载 5.24）；第 2 轮通过后补改 P2-05 再跑 `ℹ tests 132` / `ℹ pass 132` / `ℹ fail 0`（`full-4.txt`，负载 12.62）。第一次全量 `ℹ fail 1`：`persist.test.mjs`「取消暂存不依赖 Vault 授权」把 `handle()` 源码单独拿出来跑，我加在外面的常量它看不到（`RECHECK is not defined`），改成在 `handle()` 里直接判断消息类型后通过，老测试没改。证据目录 `~/Library/Application Support/chatgpt-clipper/evidence/2026-12-12-issue-55/`。
- 验证：替身（无头 Chromium）：没选文件夹时图标提示「AI 回答收藏器 0.1.85（2026-12-12 22:39 打包）／有问题：还没选 Vault 文件夹。现在收藏只会下载到电脑，点这个图标打开设置页处理」，后台没有报错；端到端用例覆盖「选了文件夹 → 正常」「文件夹记录删掉后收藏一次 → 有问题」「status 回的和图标上的一致」。无头浏览器没有工具栏，看不到图标实际颜色；真实 Chrome 合并后补。
- 截图：证据目录 `icon-color-vs-gray.png`（左原图、右同一公式变灰，128px，预览用）。
- 发布与回读：未发布。
- 与授权不一致之处、遗留问题、范围外发现：① 顺手加（常浩未点名）：鼠标停在图标上显示版本和状态、点图标打开设置页——灰了要有地方看原因、去处理。② 只判断「写不写得进 Obsidian」；内容脚本和后台断开（插件更新后旧页面）不在这里显示，页面上原有提醒照旧。③ 驿窗插件（postpane 仓库）同样没有 `action`，不在本仓库范围，另开会话处理。④ 新用例在改前代码下必然不过（旧版没有工具栏按钮和 `status` 消息），没实际跑红。⑤ ChatGPT High 审查（审查链 `r1a26ab6551604`）第 1 轮返修：P1-01 查授权不回时只靠试读得通就显示正常，读得通不代表写得进——改成这种情况图标变灰、写明「收藏会先试着写，写不进就下载」，收藏本身照旧先试着写（PRD FR-5 2026-11-20 的行为不变），e2e 补回归；P2-02 处理抛错时也重新判断、整段收藏传图失败时判断；P2-03 写提示、换图标各自兜底，`status` 多回 `shown`；P2-04 e2e 拦截后台换图标的调用，查彩色给的是图标路径、灰色给的像素确实是灰的；点图标打开设置页、工具栏实际颜色要在真实 Chrome 验。顺带去掉浏览器启动时的重复判断。⑥ 第 2 轮通过（受审 `266b8e9`，无 P0/P1）。补改未复审：P2-05 查授权卡过一次后后台一直跳过查授权、图标恢复不了彩色——工具栏判断时再查一次（`findDir(recheck)`），查得到就清掉「卡过」；收藏照旧跳过，不多等 2 秒；e2e 补「查授权恢复后变回彩色」。P2-04 的真实 Chrome 验收合并后做。
- 本轮新坑：无。

## 扩展页版本号跟着构建走（2026-12-12，Claude，常浩说扩展页永远显示 0.1.0、「要把这个版本号与之跟进」；常浩回「合并」，PR #54 已合并 `21ab113`；主目录已构建；常浩在真实 Chrome 刷新插件后回「验收」，已登记 DECIDED.md）

- 时间：开工 `2026-12-12 21:38`（开 issue 时 `date` 记录）。★ 来由：`package.json` 的 `0.1.0` 从建项目起没改过，构建原样写进清单，扩展页和设置页的「版本」一直是 0.1.0。
- 改了哪些文件：`src/lib/build-version.ts`（新：由基础版本、提交数、打包时间算出 `version` 和 `version_name`，时间经 `beijingTime` 按北京时间）；`wxt.config.ts`（构建时取 `git rev-list --count HEAD`，写进 manifest 的 `version`、`version_name`；zip 名也用这个版本）；`types/node-build.d.ts`（新：项目不装 `@types/node`，只声明用到的 `execSync`）；`tests/version.test.mjs`（新，6 条）；`docs/PRD.md` FR-5、`docs/OPERATIONS.md`「打包发给别人」、`public/安装说明.txt`（换没换上新版看版本号）；本文件。
- 测试：`npm run build && node --test tests/*.test.mjs` 原样结果 `ℹ tests 125` / `ℹ pass 125` / `ℹ fail 0`（`full.txt`，开始时 1 分钟负载 2.80；原 121 条 + 新 4 条）；审查后补改浅克隆再跑 `ℹ tests 127` / `ℹ pass 127` / `ℹ fail 0`（`full-2.txt`，再加 2 条）；`npx tsc --noEmit` 无报错；`check-rules` 通过。新用例在模块不存在时红（加载失败）。证据目录 `~/Library/Application Support/chatgpt-clipper/evidence/2026-12-12-issue-53/`。
- 验证：分支上构建，`.output/chrome-mv3/manifest.json` 里 `version` 为 `0.1.82`、`version_name` 为 `0.1.82（2026-12-12 21:39 打包）`（分支基于 `origin/main`，提交数 82）；`npm run zip` 产出 `chatgpt-clipper-0.1.82-chrome.zip`。替身：测试用 Chromium（无头、1440×900）装上分支构建，扩展页「版本」显示 `0.1.85（2026-12-12 21:57 打包）`，设置页底部 `版本 0.1.85 · 打包于 2026-12-12 21:57（北京时间）`（分支多 3 个提交所以是 85）。合并后主目录：`git rev-list --count HEAD` 为 83，manifest `version` `0.1.83`、`version_name` `0.1.83（2026-12-12 22:24 打包）`，主干全量 `ℹ tests 127` / `ℹ pass 127` / `ℹ fail 0`（`main-after-merge.txt`）。真实 Chrome：Claude in Chrome 打不开 `chrome://extensions`（被改写成 https），由常浩点刷新：常浩刷新后回「验收」（真实 Chrome 扩展页没有截图，以他的回复为准）。
- 截图：证据目录 `ext-page-details.png`（替身环境的扩展页详情）。
- 发布与回读：主目录 `npm run build`，打包时间 `2026-12-12T14:24:37.017Z`；常浩刷新插件后，扩展页应显示 `0.1.83（2026-12-12 22:24 打包）`。退回：合并前的构建（`0.1.0`）备份在证据目录 `chrome-mv3-before/`。⑥ 合并执行器拦下：名册 `digital-twin/projects.json` 里本项目 12-02 起是 inventory「冻结」，不在自动合并范围；常浩回「合并」后由会话按《工程流程》第 5 节第 4 步 `gh pr merge --squash --match-head-commit` 合并。
- 与授权不一致之处、遗留问题、范围外发现：① 版本末位是提交数，只改文档直推 main 的提交也会让它加一；同一提交重打的包版本号相同，靠括号里的打包时间区分。② 在分支上构建，提交数是分支的，和合并后 main 上的不一定一样。③ `package.json` 的 `0.1.0` 没动，只作基础版本的前两段。④ ChatGPT High 审查（审查链 `r1a26a80d1fb01`）第 1 轮通过、无 P0/P1，提了三条：P2-02 浅克隆时提交数不全却不会退回，已补改（先查 `git rev-parse --is-shallow-repository`，是浅克隆当作取不到，新用例 2 条，改前红），补改未复审；P2-01 功能分支多提交构建、squash 合并后 main 的数可能比分支小，没改：正式构建只在主目录 main 上做，扩展是「加载已解压」装的，版本倒退也能加载；P3-01 提交数超过 65535 才会出问题，现在 82，没改。⑤ 范围外：本仓库没有 GitHub CI、main 没开分支保护，和 agent-kit《工程流程》第 5 节「覆盖内仓库都有 CI」的说法对不上。
- 本轮新坑：无。

## 导出 PDF：只导 PDF 少复制一遍快照；本机记下各步用时（2026-12-12，Claude，上一个会话按常浩说的「PDF 有能优化的地方可以继续推进」派单；常浩看过改动确认回「都按推荐」，PR #52 已合并 `e130a72`，已登记 DECIDED.md；真实 Chrome 代验通过，常浩回「验收」，已登记 DECIDED.md）

- 时间：开工 `2026-12-12 10:31`（建分支时 `date` 记录）。★ 来由：#48 交接遗留⑤的两条建议。真实 Chrome 里只导 PDF 一条 36275px 的回答全程 13.2 秒，后台打印各步各占多少只打在后台控制台，看不到。
- 改了哪些文件：`src/lib/pdf.ts`（`pdfAnswer` 加 `inPlace`：只导 PDF 直接改原快照；`exportPdf` 记排版、送到后台用时，随 `pdf` 消息带给后台）；`src/entrypoints/content.ts`（只导 PDF 用 `inPlace`，记读回答、排版用时）；`src/entrypoints/background.ts`（`printPdf` 四步用时记进记录，导完不论成败写进本机）；`src/lib/messages.ts`（`PdfTiming` 等类型，留 20 次）；`src/lib/vault/store.ts`、`src/lib/vault/diag.ts`（键 `pdf-timings`，读写函数，读和写在同一事务）；`src/entrypoints/options/main.ts`（「自检」结果最后列「最近导出 PDF」）；`tests/e2e.test.mjs`（新增两条，「某一步一直不完成」补查用时记录）；`docs/PRD.md` FR-15；`docs/acceptance/真实Chrome冒烟清单.md` S9；本文件。
- 测试：`npm run build && node --test tests/*.test.mjs` 原样结果 `ℹ tests 119` / `ℹ pass 119` / `ℹ fail 0`（`full.txt`，开始时 1 分钟负载 2.91；原 117 条 + 新 2 条）；审查后补改再跑 `ℹ tests 121` / `ℹ pass 121` / `ℹ fail 0`（`full-2.txt`，负载 2.90）；`npx tsc --noEmit` 无报错。第一次全量 `ℹ fail 2`：`vault.test.mjs`、`vault-save.test.mjs` 加载即报 `__BUILD__ is not defined`，是我让 `vault/diag.ts` 从 `messages.ts` 取了常量（原来只取类型），常量挪进 `diag.ts` 后通过。反向验证：「不再复制快照」那条在旧代码下红（`1 !== 0`，`red-old-code.txt`）；「记下各步用时」那条在第 1 项提交的代码上红（`red-timings-old-code.txt`）。证据目录 `~/Library/Application Support/chatgpt-clipper/evidence/2026-12-12-issue-51/`。
- 验证：只在替身上（无头 Chromium + 测试页）。① 新旧两版构建各导同两条回答（ChatGPT 测试页、Claude 长对话测试页）：页数相同（12、1），文字只差导出时间一行，ChatGPT 那份 12 页里第 2–12 页逐像素相同、第 1 页差在时间（`old-vs-new/`）。② 设置页实际导两次后点「自检」截图 `options-diag-new.png`：只导 PDF 全程 1.4 秒，读回答 567ms、排版 12ms、送到后台 14ms、打开打印页 258ms、接上调试 0ms、打印 384ms、存进下载 35ms。未在真实 Chrome 验证。
- 真实 Chrome 代验（2026-12-12 11:4x，常浩刷新插件后，Claude in Chrome）：S0 通过（`clipper-diag` 回读页面脚本和后台都是 `2026-12-12T03:25:07.239Z`，入库七步全通）；S9 通过（ChatGPT「梳理Hermes数字分身流程」第 2 条回答，1577px 高，往下拉约 270px：1.1 秒「已导出 PDF，没进 Obsidian ✓ 读回答 1 问 1 答 ✓ 排版 ✓ 存 PDF 2 页」，「下载」里「2026-12-12 Obsidian K2-05 v1.3 · 正式独立复核.pdf」2 页、生成于 11:47:43）。设置页 Claude in Chrome 打不开（`chrome-extension://` 被改写成 https），由常浩点「自检」截图：「最近导出 PDF」第一条「2026-12-12 11:47 只导 PDF · 2 页 · 全程 1.0 秒」，读回答 123ms → 排版 6ms → 送到后台 11ms → 打开打印页 200ms → 接上调试 1ms → 打印 629ms → 存进下载 40ms，七步合计 1010ms 和全程对得上；原有自检各步都在、都通。代验留下：「下载」里那份 PDF，留不留由常浩定。
- 截图：证据目录 `options-diag-new.png`（替身环境，1440×900、像素比 2）、`real-options-diag.png`（常浩真实 Chrome 的自检结果）。
- 发布与回读：无需发布（自用插件）；主目录 `npm run build`，打包时间 `2026-12-12T03:25:07.239Z`；等常浩刷新插件后用 `clipper-diag` 回读。退回：合并前的构建备份在证据目录 `chrome-mv3-before/`。
- 与授权不一致之处、遗留问题、范围外发现：① 「自检」里加「最近导出 PDF」一块碰到已定内容（DECIDED 2026-11-20 那行），已发改动确认，常浩没回复前不合并。② 整段收藏的 `readAnswer()` 也是画完长图才排 PDF、之后不再用快照，同样可以不复制；任务只点名只导 PDF，没动。③ 步骤那一行在设置页 560px 宽的框里会折行。④ 第一次单跑新用例时没匹配到用例名（插入用例失败了），跑了 10 分钟没结束被我停掉，原因没查。⑤ 收藏后点「导出 PDF」那条路的「排版」只算拼整页，排回答那步在收藏时就做了，所以常是 0ms。⑥ ChatGPT High 审查（审查链 `r1a2683098a607`）第 1 轮通过、无 P0/P1，提了三条 P2，通过后补改未复审：P2-02 开打印用的标签页纳入第 1 步计时和限时，开不出来也会到时停下、记下（新用例，改前代码下红 `red-p2-02.txt`）；P2-03 记录按开始时间排、不按导完先后（`tests/vault.test.mjs` 新用例）；P2-01 读回答、排版、送内容时就失败的不记，没改：要给内容脚本新开一条写本机数据库的消息，卡片上已写明失败原因，PRD 口径改成「进了后台打印的导出」。
- 本轮新坑：无。

## 超长长图分段拼接、快照读样式提速（2026-12-12，Claude，常浩要求评估后回「按推荐做 A 和 B」；常浩回「合并」，PR #48 已合并 `cc50d5f`，真实 Chrome 代验通过，常浩回「验收」，已登记 DECIDED.md）

- 时间：开工 `2026-12-12 08:50`（worktree 建立时间）。★ 来由：评估时统计 Vault 里 57 张长图，12 张高度顶在 32767px、宽被压到 439–1362px；收藏、导出时页面会卡几秒。
- 改了哪些文件：`src/lib/snapshot.ts`（`renderPng`：放得进一张画布的照旧整张画；超过 32767px 的分段画、取各段 PNG 的像素行拼成一张；最多约 1 亿像素、40MB，超过按比例再缩，最多五次还超就报错不送出；`styler` 属性名单只取一次）；`src/entrypoints/content.ts`（剪贴板只放缩到一张画布以内的图，它失败只算「未复制」；缩到 1 倍以下标黄；只导 PDF 不带这条提示）；`tests/e2e.test.mjs`（新增「超长回答（#46）」一条；L-30「长回答只导 PDF」的测试数据 1500→4000 段）；`docs/PRD.md` FR-2、FR-14；`docs/LESSONS.md` L-31；本文件。
- 测试：变基后 `npm run build && node --test tests/*.test.mjs` 原样结果 `ℹ tests 117` / `ℹ pass 117` / `ℹ fail 0`（#50 删掉了 9 条钩子和规则检查的本地测试）；`npx tsc --noEmit` 无报错。新用例在旧代码下报红（`red-old-code.txt`：宽 484，应为 768）；剪贴板失败用例在第 1 版下报红（`red-p1-01.txt`）。证据目录 `~/Library/Application Support/chatgpt-clipper/evidence/2026-12-12-issue-46/`。
- 验证：只在替身上（无头 Chromium + 测试页）：拼接长图按段逐像素和直接画的一致（6 段差异 0）；4 个测试页深浅两种模式下快照 HTML 和 PNG 新旧 md5 相同，快照 426→207ms；59827px 高的回答长图宽 421→1133，页面最长卡住 2446→1403ms；1133×88261 的拼接长图在 Chromium 里打开、滚到底显示正常。审查：ChatGPT High 两轮（审查链 `r1a267d0c0f800`，第 2 轮通过），改动的原有测试经 Codex 审过通过。真实环境（2026-12-12 10:17–10:24，Chrome 158，常浩刷新插件后，Claude in Chrome 代验，窗口宽 813、像素比 2）：S0 通过（页面脚本和后台都是 `02:05:26` 这版，入库七步全通）；S1 通过（对话「策略方法论搭建」里 36275px 高、433px 宽的回答，5.7 秒四步全绿、「已复制」；Vault 新文件夹 `2026-12-12 牛马之家｜月度用户策略方法论 V1.0`，`answer.png` 866×72550、9.8MB，旧版会压成约 391×32767；剪贴板里是 4.2MB 的缩小版；在第 29058 行的分段接缝处解开看，表格和文字连续；Obsidian 里打开、滚到第 11 节显示清楚，截图 `obsidian-long-image.png`；同对话 3 条旧收藏逐字节没变）；S9 通过（同一条拉到 322px 松手：丝带 171ms 弹回、进度卡 261ms 出来、页面最长卡住 656ms；40 页 PDF 只有这一问一答，文件名「2026-12-12 牛马之家｜月度用户策略方法论 V1.0.pdf」；Vault 没多文件夹）。先试的两个 11 月对话里，要重收的那条回答已不在当前页面上（推断：对话分过叉），没收。重收前备份了 5 个可能被覆盖的收藏文件夹到证据目录 `vault-before/`，最后都没被动。代验留下：Vault 里新增上面那个收藏文件夹、「下载」里新增那份 PDF，留不留由常浩定。
- 截图：证据目录 `obsidian-long-image.png`（Obsidian 里的全尺寸长图）。
- 发布与回读：无需发布（自用插件）；主目录 `npm run build`，打包时间 `2026-12-12T02:05:26.637Z`；刷新插件后 `clipper-diag` 回读页面脚本和后台都是这一版。退回：合并前的构建备份在证据目录 `chrome-mv3-before/`。
- 与授权不一致之处、遗留问题、范围外发现：① 代常浩定：长图缩到比页面 1 倍还小时标黄（原来悄悄缩小）。② 回答收藏器在项目名册里是「冻结」（12-02 定），合并执行器不覆盖，这次由常浩回「合并」后会话自己合。③ 实测 Chromium 156 画布单边能到 65535，代码里 32767 是保守值，没改。④ 3000px 宽、近 1 亿像素的内存压力没测。⑤ PDF 方向的建议（只导 PDF 时少复制一遍快照；本机记下每次导出各步耗时、在自检里显示）只提了，没做。
- 本轮新坑：L-31。

## 拉丝带松手后一定弹回（2026-12-10，Claude，常浩发截图反馈「他不弹回，拖拽到这里，他就一直保持这个状态」，修 bug 回到原定行为；常浩回「合并」，PR #42 已合并 `6034045`，待刷新插件后代验）

- 时间：开工 `2026-12-10 14:15`（会话创建时间）。★ 来由：常浩在 ChatGPT「分支 · 经营数据体系梳理」最后一条长回答上拉过 200px 松手，丝带不弹回。
- 改了哪些文件：`src/lib/ui.ts`（松手后等弹回动画放完再开始收藏或导出；抓住指针、监听挂捕获阶段；移动时发现左键已松开就弹回；`pointercancel` 只弹回不动作）；`src/entrypoints/content.ts`（只导 PDF 开始读之前先让进度卡画出来）；`tests/e2e.test.mjs`（新增一组 7 条）；`docs/LESSONS.md` L-30；`docs/PRD.md` FR-13；`docs/acceptance/真实Chrome冒烟清单.md` S9；本文件。
- 测试：`npm run build && npm test` 原样结果 `ℹ tests 125` / `ℹ pass 125` / `ℹ fail 0`（`full.txt`）；`npm run compile` 无报错；`node scripts/check-rules.mjs` 通过。反向验证：新用例在旧代码下全红（`red-old-code.txt`、`red-card.txt`）。证据目录 `~/Library/Application Support/chatgpt-clipper/evidence/2026-12-10-ribbon-stuck/`。
- 验证：原因在真实 Chrome 里用旧版插件复现：在常浩那条回答上拉一次，松手事件收到了，丝带过了 2.6 秒才变回去；常浩自己那次的 PDF 14:14:01 已存进「下载」。修复只在替身上通过（无头 Chromium + 仿 Claude 长对话测试页，回答撑长 1500 段，各 3 次）：弹回从 2659～3606ms 降到 172～177ms，进度卡从 2476～3400ms 降到 257～261ms。未在真实环境验证：刷新插件后在同一条回答上再拉一次（S9）。
- 截图：无。
- 发布与回读：无需发布（自用插件）；主目录 14:45 `npm run build`（打包时间 `2026-12-10T06:45:40.366Z`）。合并后 `clipper-diag` 回读，Chrome 里还是 11-29 的旧版，等常浩刷新。退回：旧构建备份在证据目录 `chrome-mv3-old/`。
- 与授权不一致之处、遗留问题、范围外发现：① 读长回答时页面仍会冻住约 2 秒（进度卡的转圈也停住），这次没动读取本身。② 拖拽被系统取消时原来会照样收藏或导出，现在只弹回。③ 跨域内嵌框架上松手时，要等鼠标移回页面才弹回，且不导出；现在的 ChatGPT 回答里没有内嵌框架。
- 本轮新坑：L-30。

## 只导 PDF 改成只导被拉的这一条（2026-11-29，Claude，常浩发截图点名要改：「我要的就是这个答案的pdf导出」；常浩经 agent-hud 回「合并」，PR #37 已合并 `32c0092`，无需发布）

- 时间：开工 `2026-11-29 22:40`（会话开工约数，没在开工时记录）。★ 来由：常浩用丝带拉过 200px「松手只导PDF」，导出的是从对话开头到这一条的所有轮次；查实这是 11-23 定稿的做法（FR-16「从对话开头到这一条」），不是代码出错。常浩本轮点名要改成只导这一条。
- 改了哪些文件：`src/entrypoints/content.ts`（`exportUntil()` 换成 `exportAnswer()`：只给被拉的这条回答做快照，提问取它前面那一条，排成单条版 PDF；不再逐条滚动读整段；文件名同单条收藏「日期 标题.pdf」；还在生成就不导、卡片给「重试」）；`src/lib/thread.ts`（`readThread()` 去掉只给只导 PDF 用的 `until`）；`src/lib/ui.ts`（进度卡第一步「读对话」改「读回答」，注释）；`src/lib/adapter.ts`（注释）；`tests/e2e.test.mjs`（只导 PDF 两组改成只有这一轮、不滚动页面、生成中不出文件；原来靠只导 PDF 测整段读取的两处改走整段收藏，并补「读完滚回原位」）；`docs/PRD.md` FR-16；`docs/DECIDED.md`（新一行，11-23 那行备注被取代的三处）；`GLOSSARY.md`；`README.md`；`docs/acceptance/真实Chrome冒烟清单.md` S9；本文件。已登记 DECIDED.md（提交号待合并后补）。
- 测试：`npm run build && npm test` 原样结果 `ℹ tests 118` / `ℹ pass 115` / `ℹ fail 3`（`full.txt`，开始时 1 分钟负载 10.61）；三条失败都是等待超时，在这次没碰的地方（改版自检、ChatGPT 整段收藏剪贴板、收藏后点「导出 PDF」），单独重跑 `ℹ tests 10` / `ℹ pass 10` / `ℹ fail 0`（`rerun.txt`，负载 53.24）。`npm run compile` 无报错；`node scripts/check-rules.mjs` 通过。反向验证：`src/` 换回 `origin/main` 跑「在最后一条上拉过 200px」两条全红，卡片「读对话 12 条 ✓ 排版 6 轮」，和常浩看到的现象一致（`red-old-code.txt`）；换回、测、还原在一条命令里，还原后和新版逐字比对一致。证据目录 `~/Library/Application Support/chatgpt-clipper/evidence/2026-11-29-pdf-one/`。
- 验证：替身通过（无头 Chromium + 仿 Claude、仿 ChatGPT 长对话测试页）。
- 真实 Chrome 代验（2026-11-29 23:28–23:30，常浩第三次回「已刷新」后，Claude in Chrome 真实拖拽）：① `clipper-diag` 内容脚本和后台都是 `2026-11-29T15:12:09.691Z`。② ChatGPT「梳理Hermes数字分身流程」（3 轮），在第 2 条回答的丝带上往下拉约 265px：3.0 秒，卡片「已导出 PDF，没进 Obsidian ✓ 读回答 1 问 1 答 ✓ 排版 ✓ 存 PDF 2 页」，文件「2026-11-29 Obsidian K2-05 v1.3 · 正式独立复核.pdf」；PDF 里只有第 2 问（K2-05-v1.3 复核包）和它的回答，第 1、3 问都不在；滚动位置 6053.5 → 6053.5。③ Claude「思考模型角色设置」（3 轮），第 2 条回答上同样拉：1.7 秒，「读回答 1 问 1 答 ✓ 排版 ✓ 存 PDF 7 页」；PDF 里只有第 2 问「都发出来」和它的回答，第 1、3 问不在；滚动位置 1461 → 1461。④ Vault `00 待整理` 23:20 以后没有新东西。没验：生成中拉一次（要先发提问）。证据：`real-chatgpt.pdf`、`real-claude.pdf`（同一证据目录）。
- 截图：无。
- 发布与回读：无需发布（自用插件）；主目录 23:12 `npm run build`。常浩前两次经 agent-hud 回「已刷新」后，`clipper-diag` 回读仍是 11-23 的旧版（大概是在手机上点的），第三次在电脑上刷新后回读是新版。已删 worktree `../chatgpt-clipper-pdf-one` 和本地分支 `claude/pdf-one-answer`（远端分支没动）。
- 与授权不一致之处、遗留问题、范围外发现：① 去掉了「不进 Obsidian、一次导出到目前为止的整段对话」这个用法；要整段的 PDF 可以拉到 100px 整段收藏后点卡片上的「导出 PDF」，但会写进 Obsidian。② 文件名不再带「截至 HH-mm」、生成中不再出只有提问的 PDF：是改成单条后随之定的做法，没单独问。③ 全量测试在高负载下有偶发超时，没处理。
- 本轮新坑：无。

## ChatGPT「还在生成」改认每一轮的状态属性（2026-11-23，Claude，接 #35 交接卡，修 bug 让 FR-16 回到原定行为；常浩经 agent-hud 回「Merge」，PR #36 已合并 `b9d2903`，无需发布）

- 时间：开工 `2026-11-23 15:35`（会话创建时间）。★ 来由：15:29 真实 Chrome 上 ChatGPT 生成中拉丝带只导 PDF，写了一半的回答被导进去、不标黄（#35）：代码认的 `[data-testid="stop-button"]` 在现在的页面上不存在。
- 改了哪些文件：`src/lib/adapter.ts`（`chatgptSite.streaming` 改成看回答外面 `[data-talvt-turn-state]` 是不是 `in_progress`；`cancelled` 用户停掉的照常导）；`tests/fixtures/chatgpt-thread.html`（每一轮问答外面套 `data-talvt-turn-state`，加 `setTurnState()`，生成中显示不带 data-testid 的「停止」键）；`tests/e2e.test.mjs`（「ChatGPT 长对话」组加两条：最后一轮生成中跳过并标黄、cancelled 照常导）；新建 `docs/recon/2026-11-23-ChatGPT生成中标记侦察记录.md`；`docs/LESSONS.md` L-29；本文件。
- 测试：`npm run build && npm test` 原样结果 `ℹ tests 118` / `ℹ pass 118` / `ℹ fail 0`（`full.txt`，开始时 1 分钟负载 4.91）；`npm run compile` 无报错；`node scripts/check-rules.mjs` 通过。反向验证：新用例先在没改的 `src/`（即 `origin/main` `879e771`）上构建、只跑新的几条：生成中那条红，卡片「已导出 PDF，没进 Obsidian … 存 PDF 3 页」不标黄，和真实页面现象一致（`red-old-code.txt`）；cancelled 那条在旧代码下本来就绿（旧代码从不认生成中）。证据目录 `~/Library/Application Support/chatgpt-clipper/evidence/2026-11-23-issue-35/`。
- 验证：侦察在常浩真实 Chrome 里新开标签页做（只读结构和 ChatGPT 自己加载的前端脚本，没发消息）：答完的一轮外面是 `data-talvt-turn-state="complete"`，前端脚本里这个属性取这一轮的 status，比较值只有 `in_progress`、`cancelled`、`complete`。`in_progress` 没在真实页面上亲眼看到（要发提问触发生成，先问常浩）。修复本身替身通过（无头 Chromium + 仿 ChatGPT 长对话测试页）；未在真实环境验证：合并、重新构建、刷新插件后在真实 ChatGPT 生成中拉一次（S9 生成中那次）。
- 真实 Chrome 代验（2026-11-23 15:48–15:55，PR #36 合并、主目录 15:47 重新构建、常浩刷新插件后，Claude in Chrome 真实拖拽）：① `clipper-diag`：内容脚本和后台都是 `2026-11-23T07:47:18.969Z`，各步通。② ChatGPT 生成中（常浩回「已刷新，你发」后，Claude 在测试对话「Chrome扩展开发流程」里发了一条长提问）：新一轮外面先是 `complete`（约 15 秒，思考阶段、还没有回答元素），然后变成 `in_progress`，回答出现、写到 366 字时在它的丝带上往下拉约 265px：8.3 秒导好，卡片「已导出 PDF，但可能不完整 … 读对话 4 条 ✓ 排版 2 轮 ✓ 存 PDF 8 页 …；第 2 轮还在生成，没导进去」，结果框黄底；PDF 第 1 轮完整，第 2 轮只有提问和「这条回答没读成：导出时还在生成，没导进去」，写了一半的正文不在里面。③ ChatGPT 长对话「梳理数字分身框架」（5 轮）整段收藏：在最后一条丝带上往下拉 150px，46.7 秒「已收藏整段 ✓ 快照 10 条 ✓ PNG 文件 5 张 ✓ MD 文件 5 问 5 答 ✓ 入库」，不报漏；Vault `00 待整理/ChatGPT收藏/2026-11-23 凡是我主动去追的…（整段）/` 里 `answer-01`～`05.png` 和笔记，5 个提问按顺序；滚动位置 82762 → 82762。第一次拖拽起点没落在丝带按钮上（长回答的丝带按钮只有顶上 44px，吸在视口上沿），变成了选中文字，没触发任何收藏，清掉选区后重拉。④ Claude 站「思考模型角色设置」（3 问 3 答）只导 PDF：6.7 秒，「读对话 6 条 ✓ 排版 3 轮 ✓ 存 PDF 9 页」，不标黄；PDF 里 3 轮小标题都在；Vault 没多东西。证据：`real-streaming.pdf`、`real-streaming.txt`、`real-streaming-card.png`、`real-claude.pdf`（同一证据目录）。
- 截图：`~/Library/Application Support/chatgpt-clipper/evidence/2026-11-23-issue-35/real-streaming-card.png`（生成中那次的结果框）。
- 发布与回读：无需发布（自用插件）；主目录 15:47 `npm run build`，常浩已在扩展页刷新，`clipper-diag` 回读是这次构建。
- 与授权不一致之处、遗留问题、范围外发现：① 去掉了原来「只算最后一条回答」的限定：现在按回答自己所在那一轮的状态认，任何一条在生成都能认出（实际只会是最后一条）。② 思考阶段还没有回答元素，丝带挂不上，拉不了，没处理。③ 项目里的对话、临时对话、Work 模式有没有这一层没试。
- 本轮新坑：L-29。

## ChatGPT 长对话整段读取：滚动前先发滚轮事件（2026-11-23，Claude，常浩回「换思路继续修」；已提交、PR 待合并、未发布）

- 时间：开工 `2026-11-23 14:05`。★ 来由：#33 合并、刷新后真实 Chrome 复验，ChatGPT「梳理数字分身框架」只导出 1 条（最早一轮的提问），滚回原位也没回去；同一问题第二次没修好，按规则停下，常浩选「换思路继续修」。先在真实页面上手动试通再改代码。
- 改了哪些文件：`src/lib/thread.ts`（新 `move()`：每次改滚动位置前先在滚动容器上发同方向的 `WheelEvent`；回顶、回原位、跳到下一条、往下走都用它；没有下一条时直接跳到刚读那条末尾附近，不再半屏半屏地走）；`tests/fixtures/chatgpt-thread.html`（加「贴住最新消息」：没收到滚轮事件时一渲染出更早的轮就拉回底部，回到底部重新贴住）；`tests/e2e.test.mjs`（测试自己滚动时也发滚轮事件）；`docs/recon/2026-11-23-ChatGPT长对话虚拟列表侦察记录.md`（第二轮）；`docs/LESSONS.md` L-28 正确做法补一句；本文件。
- 测试：`npm run build && npm test` 原样结果 `ℹ tests 116` / `ℹ pass 116` / `ℹ fail 0`（`full.txt`，开始时 1 分钟负载 11.67）；`npm run compile` 无报错；`node scripts/check-rules.mjs` 通过。反向验证：`src/` 换回 `origin/main`（#33 那版）跑虚拟列表三条全红（只导 PDF「读对话 4 条 ✓ 排版 2 轮」从第 5 问开始，`red-old-code.txt`；第 2 条当时红在测试自己滚不过去，之后测试改成发滚轮事件），换回、测、还原在一条命令里，还原后和新版逐字比对一致。证据目录 `~/Library/Application Support/chatgpt-clipper/evidence/2026-11-23-issue-32-wheel/`。
- 验证：真实 Chrome 手动试通（页面里跑的探针脚本，不是插件代码）：不发滚轮事件每次退到上一轮就被拉回底部；发滚轮事件 37 步、17 秒滚到最早一轮；往下按标识逐条读，5 轮 10 条按顺序全读到。插件改后的代码只在替身上通过（无头 Chromium + 仿 ChatGPT 测试页），合并、重新构建、刷新插件后要在真实长对话上再拉一次。
- 真实 Chrome 代验（2026-11-23 14:54，PR #34 合并、主目录 14:52 重新构建、常浩刷新插件后，Claude in Chrome 真实拖拽）：① 页面 `clipper-diag`：内容脚本和后台都是 `2026-11-23T06:52:31.248Z`。② ChatGPT「梳理数字分身框架」（5 轮，页面打开时只显示最后 3 轮），在最后一条丝带上往下拖约 260px 松手：69.8 秒导好，卡片「读对话 10 条 ✓ 排版 5 轮 ✓ 存 PDF 63 页」，不报漏；`~/Downloads/2026-11-23 凡是我主动去追的，主动去问进度的，都应该优化 经常出现中断，（截至 14-54）.pdf` A4 63 页，pdftotext 看到第 1～5 轮小标题按顺序都在；读完滚动位置 77673 → 77673，回到原位。没在真实 Chrome 验的：整段收藏在长对话上（同一段读取代码）、Claude 站在本版下复验、生成中跳过。
- 截图：无。
- 发布与回读：未发布。
- 与授权不一致之处、遗留问题、范围外发现：⓪ 长对话导出慢：这个 5 轮、约 8 万像素的对话用了 70 秒，主要花在往上逐步滚到顶和逐条读。① 发的滚轮事件是脚本造的（不是真实输入），ChatGPT 以后改成只认真实输入就会再坏；那时只能用 `debugger` 发真实滚轮，碰 11-10 定的「debugger 只接插件自己的打印页」，要先问常浩。② 刚打开页面几秒内的另一种渲染（5 轮都在、整页 1900 像素）没处理。③ Claude 站同样会收到这些滚轮事件，替身上没影响，真实 Claude 页面没复验。
- 本轮新坑：无（L-28 补了正确做法）。

## ChatGPT 长对话整段读取按每条消息的标识走（2026-11-23，Claude，常浩回「接着修 #32」；已提交、PR 待合并、未发布）

- 时间：开工 `2026-11-23 13:36`。★ 来由：#31 合并后真实 Chrome 复验，ChatGPT 5 轮对话只导出了 1 轮（而且是更早的一轮），不报错；侦察发现 ChatGPT 长对话也是虚拟列表、行没有序号、直接滚到顶会被拉回（L-28）。整段收藏同样受影响。
- 改了哪些文件：`src/lib/thread.ts`（按每条的标识记读过没有、认下一条和「读到哪条为止」；回到顶部和滚回原位改成先直接设、被拉回就分步走，每步最多两屏，到顶停稳 3 次）；`src/lib/adapter.ts`（`ThreadItem` 加 `key`，站点加 `stableOrder`、`itemKey()`，导出 `STABLE_ORDER`）；`src/entrypoints/content.ts`（只导 PDF 的「到这一条为止」和「还在生成」按标识比）；新测试页 `tests/fixtures/chatgpt-thread.html`（6 轮虚拟列表、行没有序号、一次滚超过 3 屏被拉回、打开停在底部）；`tests/e2e.test.mjs`（三条：最后一条只导 PDF 读全 6 轮并滚回原位、第 3 条只到第 3 轮、整段收藏 6 问 6 答）；`docs/recon/2026-11-23-ChatGPT长对话虚拟列表侦察记录.md`；`docs/PRD.md` FR-13 一句；`docs/LESSONS.md` L-28；本文件。
- 测试：`npm run build && npm test` 原样结果 `ℹ tests 116` / `ℹ pass 116` / `ℹ fail 0`（`full.txt`，开始时 1 分钟负载 51.22）；`npm run compile` 无报错；`node scripts/check-rules.mjs` 通过。反向验证：`src/` 换回 `origin/main` 跑新三条全红（只导 PDF「读对话 4 条 ✓ 排版 2 轮」从第 4 问开始、整段「2 问 2 答」，`red-old-code.txt`），换回、测、还原在一条命令里，还原后和新版逐字比对一致。证据目录 `~/Library/Application Support/chatgpt-clipper/evidence/2026-11-23-issue-32/`。
- 验证：替身通过（无头 Chromium + 仿 ChatGPT 虚拟列表的测试页）。侦察在常浩的真实 Chrome 里做（只读、只滚动）。未在真实环境验证：修复本身要合并、重新构建、刷新插件后在「梳理数字分身框架」上再拉一次；几十轮以上的对话、网速慢时往上加载的情况没试。
- 截图：无。
- 发布与回读：未发布。
- 与授权不一致之处、遗留问题、范围外发现：① 回到顶部、滚回原位比原来慢：每次到位后要停稳约 1.2 秒，长对话往上分步滚每两屏 0.4 秒。② Claude 站的读取逻辑不变（仍按固定行号），只是回顶、回原位也走同一个分步函数。③ 滚回原位在 ChatGPT 上是尽量回到原处，页面高度变了时可能差一点。
- 本轮新坑：L-28。

## 整段读取不算 ChatGPT 隐藏页面层里的副本（2026-11-23，Claude，#28 合并后真实 Chrome 代验发现、按全局规则「修看到的相关问题」直接修；已提交、PR 待合并、未发布）

- 时间：开工 `2026-11-23 13:12`。★ 来由：#28 合并后在真实 Chrome 走 S9，ChatGPT 上 1 问 1 答的对话报「读对话 2 条，漏了 2 条」，查到页面里有一块隐藏的页面层放着副本（L-27）。整段收藏同样受影响。
- 改了哪些文件：`src/lib/adapter.ts`（`threadItems()` 只认 `checkVisibility()` 为真的条目）；`tests/e2e.test.mjs`（新用例「ChatGPT 页面里藏着一份对话副本…」）；`docs/LESSONS.md`（L-27）；本文件。
- 测试：`npm run build && npm test` 原样结果 `ℹ tests 113` / `ℹ pass 113` / `ℹ fail 0`（`full.txt`，开始时 1 分钟负载 53.60）；`npm run compile` 无报错；`node scripts/check-rules.mjs` 通过。反向验证：去掉过滤跑新用例报红「读对话 2 条…漏了 4 条」（`red-old-code.txt`），和真实页面现象一致；改、测、还原在一条命令里。证据目录 `~/Library/Application Support/chatgpt-clipper/evidence/2026-11-23-issue-30/`。
- 验证：替身通过（无头 Chromium + ChatGPT 测试页里加一份 display:none 副本）。真实 Chrome（#28 合并、主目录 13:06 重新构建、常浩刷新插件后）：① S0 页面 `clipper-diag`：内容脚本和后台都是 `2026-11-23T05:05:59.820Z`，各步通。② ChatGPT「门卫机器人审查」对话（1 问 1 答，回答约 9500px 高），Claude in Chrome 真实拖拽最后一条丝带往下约 260px 松手：三步卡，13.6 秒导好，`~/Downloads/2026-11-23 数字分身｜0E-3a 门卫机器人（风险级 L3，最后一轮）（截至 13-11）.pdf`，A4 11 页，pdftotext 看到标题、来源、原链接、提问和回答；卡片标黄「漏了 2 条」就是本节修的问题。③ ChatGPT「梳理数字分身框架」（3 轮、约 6 万像素）：每轮都留在页面上，没被卸载；外面有 `data-virtualized-turn`，更长的对话会不会卸载没试。没在真实 Chrome 验的：修复本身（要合并后）、Claude 站、生成中跳过、拉到 200px 时丝带横纹的样子。
- 截图：无。
- 发布与回读：未发布。
- 与授权不一致之处、遗留问题、范围外发现：① 常浩没点名这个修复；它让「整段读取」回到原定行为，按全局规则第 3 节直接修，交付时列出。② `findAnswers()` 也会给隐藏副本挂丝带（看不见，无害），没改。③ ChatGPT 长对话可能也开始虚拟列表（`data-virtualized-turn`），若真卸载远处的轮，`order: (_el, i) => i` 会出错，要另做侦察。
- 本轮新坑：L-27。

## 只导出 PDF：丝带拉过 200px 松手只导 PDF（2026-11-23，Claude，常浩先后选入口 B 版、丝带二版「拉得更长」，说选定即视为对丝带改动的确认；已提交、PR 待合并、未发布）

- 时间：开工 `2026-11-23 12:50`。★ 来由：常浩在对话进行中要把内容导出来做过程评审，不需要进 Obsidian；原来的导出 PDF（FR-15）只在收藏完的卡片上，收藏一定写 Vault。
- 改了哪些文件：`src/lib/ui.ts`（丝带拉过 `PULL_PDF` 200px 变灰蓝横纹 `.paper`、写「松手只导PDF」，松手调新的第四个参数 `onPdf`；最长拉到 60 + 320；`progressCard()` 可传步骤和开头标题，加 `PDF_STEPS` 三步，进度线按 `--n` 排）；`src/entrypoints/content.ts`（新 `exportUntil()`：从开头读到被拉的这一条、只排 PDF、存「下载」，文件名带「截至 HH-mm」，这一条还在生成就跳过；整段收藏和它共用新拆出的 `snapAnswer()`）；`src/lib/thread.ts`（`readThread()` 加 `until`，读到那一条就停）；`src/lib/adapter.ts`（各站 `streaming()`、导出 `answerStreaming()`）；`src/lib/pdf.ts`（`exportPdf()` 加 `printing` 回调，卡片换到「存 PDF」一步）；`tests/e2e.test.mjs`（「拉过 200px 只导 PDF」四条：变色与拉回、整段 6 问 6 答且 Vault 不多东西、中间一条只到第 3 轮、还在生成跳过；`exportFrom` 拆出 `lastPdf`）；文档：`docs/PRD.md`（FR-13 补一句、新 FR-16）、`docs/DECIDED.md`（新一行）、`GLOSSARY.md`（「只导 PDF」、丝带一条）、`README.md`、`AGENTS.md`「AI 接入」产出一行、`docs/acceptance/真实Chrome冒烟清单.md`（新 S9，触发表两行）。已登记 DECIDED.md。
- 测试：`npm run build && npm test` 第一遍 `ℹ pass 111` / `ℹ fail 1`（`full.txt`：新用例断言「丝带不变已收藏」，但全量里前面的用例已收藏过同一条，丝带本来就是绿的；改成断言导出前后状态不变）；改后 `npm test` 原样结果 `ℹ tests 112` / `ℹ pass 112` / `ℹ fail 0`（`full-2.txt`，开始时 1 分钟负载 16.64）；`npm run compile` 无报错；`node scripts/check-rules.mjs` 通过。只跑新用例的两遍：第一遍 4 条错 2 条（卡片文字里的「✓」没算进正则、滚动方式让第 3 条没渲染出来，都是测试写法），改后 4 条全过（`e2e-pdf-2.txt`）。没做反向验证（新用例断言的横纹丝带和只导 PDF 在旧代码里都不存在）。证据目录 `~/Library/Application Support/chatgpt-clipper/evidence/2026-11-23-issue-28/`。
- 验证：替身（Playwright 无头 Chromium + 仿 Claude 虚拟列表的测试页 + 内存假文件系统）；PDF 用本机 poppler 读出文字核对。未在真实环境验证：没在常浩的真实 Chrome 里拉过；ChatGPT 上「还在生成」靠输入框停止键 `[data-testid="stop-button"]`，这个标记没侦察过，测试只覆盖了 Claude 的 `data-is-streaming`。
- 截图：无（设计预览在 https://claude.ai/artifact/EmPx9VyGgH8J8rACQpRtcj ，入口三版在 https://claude.ai/artifact/VSpChc2khYcrLjJySfhCf2 ）。
- 发布与回读：未发布；主目录 `.output/chrome-mv3` 没动，合并后要 `npm run build` 再到扩展页刷新。
- 与授权不一致之处、遗留问题、范围外发现：① 常浩没逐条回三个细节（默认整段、生成中跳过、文件名带时刻），按预览页写明的推荐做了。② 拉在中间某条上的范围是「从开头到这一条」，常浩在预览页看过这个说法，没单独确认。③ 卡片导好后 8 秒自动关（有标黄的不关），沿用收藏卡的做法。④ 只做了电脑版。
- 本轮新坑：无。

## E 批：真实 Chrome 冒烟清单（2026-11-21，Claude，常浩回「先做 E」；已合并 PR #25（`386d25d`），无需发布）

- 时间：开工 `2026-11-21 09:36`。★ 来由：评估指出四次线上事故都只在真实 Chrome 出现，自动测试全是替身；每次合并后的真实验证全靠临场想，整段收藏、节选、Claude 站每次都漏。
- 合并前按独立审查改了触发表（常浩经拍板清单回「A 组都按推荐」，推荐答复是「先把第 9 行改成 S0–S4、S6、S8 再合并，worktree 先不删」）：改到 `src/lib/vault/` 加走 S4（整段暂存）、S6（在 Obsidian 里打开）；表里没列的源码写明全走；S8① 写明对话页要是没休眠的标签页（休眠的补装不上，见 `background.ts` 的 `reinject`）。
- 改了哪些文件：新建 `docs/acceptance/真实Chrome冒烟清单.md`（什么改动走哪几项、前提、S0–S8 九项各怎么做、应该看到什么、谁做、怎么记录）；`AGENTS.md` 导航表加一行；本文件。
- 测试：`node --test tests/handoff-format.test.mjs` 原样结果 `ℹ pass 2` / `ℹ fail 0`；`node scripts/check-rules.mjs` 通过。只改文档，没跑全量。
- 验证：清单本身没有按它走一遍；S0、S1、S2、S7 四项的做法和 2026-11-21 C 批代验时实际做的一致。
- 截图：无。
- 发布与回读：无需发布。
- 与授权不一致之处、遗留问题、范围外发现：① 三个旧 worktree 已查过，常浩回「先不删」，等他另回。审查还提到 S0「设置页点自检」Claude in Chrome 可能点不了插件页（拿不准），清单里已写了改发 `clipper-diag` 事件的替代做法，没改。② 查的时候发现第四个 `~/Sandbox/worktrees/chatgpt-clipper-l07`（分支 `claude/hook-exec-path`，今天 00:05 的提交，没开 PR），是别的会话正在做的，没动。
- 本轮新坑：无。

## C 批：结构简化，不改行为（2026-11-20，Claude，常浩回「先做 C」；已合并 PR #24（`981cb45`，2026-11-21 常浩回「合并」），主目录已重新构建，未打包发布）

- 时间：开工 `2026-11-20 23:17`。★ 来由：接手成本评估的 C 批（issue #23）：两个巨型函数、身兼七职的 vault.ts、同一概念多套叫法、限时和发消息各写各的。
- 改了哪些文件：五个提交。① `tests/snapshot.test.mjs` 改名 `tests/e2e.test.mjs`，`scripts/hooks/pre-push`、README、LESSONS 同步（没有拆成多个文件：用例共用一个浏览器、前后有状态依赖，拆开要重写整套搭建）。② 新 `src/lib/timeout.ts`（`within()`、`Stuck`、限时表 `LIMITS`，测试统一用 `globalThis.__limits` 改小）、`src/lib/ask.ts`（唯一的 `ask()` / `send()`）；`src/lib/messages.ts` 改成每种消息一行 `req` / `res`；`src/entrypoints/background.ts` 的消息处理改成按类型的处理表 `handlers`。③ `src/lib/vault.ts` 拆到 `src/lib/vault/` 七个文件（store、fs、dir、journal、save、staging、diag），`vault.ts` 只做统一出口；整段收藏四步改叫 `beginThread` / `stageThreadFile` / `endThread` / `cancelThread`。④ 新 `src/lib/persist.ts`（`saveSingle` / `saveThread` 入库返回 `Outcome`，`describeSingle` / `describeThread` 定下卡片显示什么）；`src/entrypoints/content.ts` 的 `capture()` 拆出 `produce()`，两条流程共用入库和收尾；`tests/thread-save.test.mjs` 改成 `tests/persist.test.mjs`（直接导入真实模块，补单条收藏判定表 4 条）。⑤ `src/lib/adapter.ts` 改成 `chatgptSite`、`claudeSite` 两个站点对象；新 `src/lib/dom.ts` 收三个重复的小函数；去掉 `Snapshot.nodes`、`Snapshot.ms`、`TITLE_SELECTORS`。文档：README 代码结构表、`GLOSSARY.md` 两处、本文件。
- 测试：见下一行；`npm run compile` 无报错；`node scripts/check-rules.mjs` 输出「通用规则检查通过」。不含端到端的 6 个测试文件 `ℹ pass 58` / `ℹ fail 0`。
- 验证：替身（无头 Chromium 加测试页、内存假文件系统），没在常浩的真实 Chrome 里试。端到端分步跑：第 ②③ 步后 49 条过 47，两条计时用例偶发失败、单独重跑都过（`e2e-step3.txt`、`e2e-step3-rerun2.txt`）；第 ④ 步后 `ℹ pass 49` / `ℹ fail 0`（`e2e-step4.txt`）。第 ⑤ 步后的全量当时机器负载均值 45～68（别的会话在编译），三遍都没全绿，每遍失败的用例不同、单独重跑都过：`full-final.txt` 107 条过 89（一条限时用例失败连带取消 15 条）、`full-final-2.txt` 过 106（失败的那条是我把测试里的人为限时改成 4 秒改坏的，已改成 2.5 秒，单独两遍都过）、`full-final-3.txt` 过 105（改版自检提醒、恢复限时两条计时用例）。负载降下来后（开始时 1 分钟负载 9.71）的一遍全量 `ℹ pass 107` / `ℹ fail 0` / `ℹ cancelled 0`（`full-quiet.txt`），也写在 PR #24 评论里。证据目录 `~/Library/Application Support/chatgpt-clipper/evidence/2026-11-20-issue-23/`。
- 真实 Chrome 代验（2026-11-21 09:20，合并、主目录 00:58 重新构建、常浩刷新插件后，Claude in Chrome 操作 chatgpt.com 那条生成图片的回答，真实鼠标点击）：① 页面自检：内容脚本和后台都是 00:58 的包，七步全通，不带已收藏条数。② 丝带一打开就是「已收藏」（重构后指纹没变）。③ 再收一次：四步全绿，「271px · 已复制」「已更新」，绿块可点开 Obsidian；Vault 里同一个文件夹的 `answer.png`、笔记 09:20 更新，没有新建文件夹，笔记无 `incomplete`。④ 导出 PDF：「已存到「下载」· 1 页」，`~/Downloads/2026-11-21 用你知道的关于我的一切….pdf`（约 4MB）。没在真实 Chrome 验的：整段收藏、节选、Claude 站、各种失败退回下载的路径。
- 截图：无（界面没变）。
- 发布与回读：未发布。主目录的 `.output/chrome-mv3` 已在合并后重新构建。
- 与授权不一致之处、遗留问题、范围外发现：① 测试文件只改名、没拆分（原因见上）。② 测试里那条「后台不回话」用例的人为限时从 1.5 秒改成 2.5 秒：机器忙时 1.5 秒内连退回下载的消息都回不来。③ 端到端里的计时类用例在机器很忙时会偶发失败，这次没治本。④ `src/entrypoints/content.ts` 还有约 430 行，改版自检（`watchChat` / `arm`）和挂丝带没有动。⑤ 没有改变用户看得到的行为；内部函数名、测试开关名变了。⑥ 只做了电脑版。
- 本轮新坑：无。

## 评估后第一批：修静默失败与卡死缺口、文档对齐（2026-11-20，Claude，常浩看过评估和分批清单后回「先做 A 和 B」；已合并 PR #22（`4203531`），主目录已重新构建，未打包发布）

- 时间：开工 `2026-11-20 19:34`。★ 来由：当天做了接手成本评估（Claude 通读源码）和 Fable 5.2 High 独立评估，合并出 A～E 五批；常浩选先做 A、B（issue #21）。
- 改了哪些文件（A 代码）：`src/lib/snapshot.ts`（`embedResources()` 返回没嵌进的图片、字体数；32px 以内的小图标不算；导不出画面的 canvas 算进图片）；`src/entrypoints/content.ts`（没嵌进时「PNG 文件」标黄、卡片和笔记写明数量；新 `ask()`：发给后台的消息统一限时，整段收藏的三条消息、取跨域图片都用它；测试改限时从 `<html data-clipper-save-limit>` 换成内容脚本环境里的 `__saveLimit`）；`src/lib/markdown.ts`（`buildNote()` 只有改版自检没过时才写「页面可能改版了」）；`src/lib/vault.ts`（`recover()` 整体限时 15 秒，到时报错、日志留着）；`src/entrypoints/background.ts`（文件只收 `data:` 地址；不是设置页问的自检不带已收藏条数）；`src/lib/naming.ts`（没有标题时笔记叫「<站名> 回答.md」）；`src/entrypoints/options/index.html`（页面标题改「AI 回答收藏器 · 设置」）。
- 改了哪些文件（测试）：`tests/snapshot.test.mjs`（新用例「长图里有图片没取到…」；自检用例加「页面拿到的不带已收藏条数」「后台不收非 data: 地址」；超时用例改用 `__saveLimit`，并断言网页改 `data-clipper-save-limit` 不管用）；`tests/vault-save.test.mjs`（新用例「上次没写完的收藏恢复不了…」）；`tests/thread-save.test.mjs`（三条「后台一直不回话」用例）；`tests/naming.test.mjs`。
- 改了哪些文件（B 文档）：`AGENTS.md`（开头去掉「离线 HTML」、写上 Claude；导航表加术语表、登记表、归档三行；「分工」第二条换成骨架现行写法；结构树）；`README.md`（代码结构表补全）；`docs/PRD.md`（FR-5、FR-7 补本轮和 2026-11-12 的行为；第 6、9 节 `debugger` 的过期说法）；`docs/LESSONS.md`（「没有提交前钩子」「还没有条目」两处过期；两处源码行号改成函数名）；`docs/acceptance/M1-验收矩阵.md`（第 4 行补 P9 已修）；`CURRENT.md`（2026-11-12 及更早的 30 节移到 `docs/history/CURRENT-2026-11-02至11-12.md`，内容未改）；新建 `GLOSSARY.md`、`docs/DECIDED.md`（27 行，前 25 行是补登记）。已登记 DECIDED.md。
- 测试：在本 worktree 里 `node --test tests/*.test.mjs` 原样结果 `ℹ pass 103` / `ℹ fail 0`（`full-2-final.txt`；改同类之前的一遍也是 103 过，`full-1.txt`）；`npm run compile` 无报错；`node scripts/check-rules.mjs` 输出「通用规则检查通过」。反向验证：把 `src/` 换回 `origin/main` 跑新用例，端到端三条全红（`red-old-code-e2e.txt`），其余五条里命名一条红、恢复和三条不回话的用例都挂到 15 秒超时被取消（`red-old-code-unit.txt`）。证据目录 `~/Library/Application Support/chatgpt-clipper/evidence/2026-11-20-issue-21/`。
- 验证环境：替身。端到端是 Playwright 无头 Chromium 加编的测试页，存储层是内存假文件系统。未在真实环境验证：没在常浩的真实 Chrome 里试；标黄卡片的样子沿用已有的标黄样式，没截图看。
- 真实 Chrome 代验（2026-11-20 21:50，合并、主目录重新构建、常浩在扩展页刷新后，Claude in Chrome 操作 chatgpt.com 一个生成图片的对话，真实鼠标点丝带）：① 页面 `clipper-diag`：内容脚本和后台都是 21:45 打的包，各步通，「列出记录」只有「没写完的收藏 0，整段收藏任务 0，文件夹 1」，不带已收藏条数。② 正常收藏：四步全绿，「271px · 已复制」「已存入」；Vault 里 `00 待整理/ChatGPT收藏/2026-11-20 用你知道的关于我的一切…/` 有 `answer.png`（1286275 字节，打开看过图在）和笔记。③ 往回答里临时加一张取不到的 200×100 图再收：顶部「已收藏，但可能不完整」，「PNG 文件」标黄，黄块「长图里有 1 张图没取到 / 其余部分已存好」，入库「已更新」；截图 `real-chrome-标黄卡片.png`（证据目录）。④ 去掉那张图再收一次恢复：四步全绿、「已更新」，笔记里没有 `incomplete`，文件夹只有一个。没在真实 Chrome 验的：恢复限时、整段收藏消息限时、取图限时（都要后台或文件夹卡住才触发）、字体没嵌进、Claude 站、后台拒收非 data: 地址。观察到：进度卡窄的时候「371px · 已复制」会折成两行（原来就这样，没改）。
- 截图：`~/Library/Application Support/chatgpt-clipper/evidence/2026-11-20-issue-21/real-chrome-标黄卡片.png`。
- 发布与回读：未发布。主目录的 `.output/chrome-mv3`（常浩 Chrome 加载的那份）没动；合并、主目录拉齐后要 `npm run build`，再到扩展页点刷新。
- 与授权不一致之处、遗留问题、范围外发现：① 顺手改（同类）：取跨域图片也限时 20 秒；导不出的 canvas 算进「没取到的图」（这一条没有测试）；设置页标题。② 字体只统计「该嵌却没取到」的；样式表跨域、读不了规则时仍然不知道缺没缺字体，不标黄。③ 恢复限时后，如果日志里的句柄真的失效，每次入库都会 15 秒后失败、退回下载，没有放弃恢复的出口（这种情况是推断，没复现过）；要不要在设置页加出口待常浩定。④ `src/lib/pdf.ts` 自己的 `send()` 仍不限时（后台打印各步有限时），留给 C 批合并消息函数时一起做。⑤ PRD 第 3 节「点插件图标进入选择模式」、第 5 节「处理伪元素」「CDP 撑高视口截图留作后备」三处代码里没有，没删，等常浩定。⑥ 跑全量测试清空了系统剪贴板（L-17）。⑦ 反向验证第一遍没加超时，旧代码下恢复用例一直挂着，停掉后从备份恢复了源码，重做时加了 `--test-timeout`。⑧ 只做了电脑版。
- 本轮新坑：无。

## 推送前钩子：从 worktree 推送不再把测试的 git 操作落到本仓库（2026-11-20，Claude，常浩回「开工，全部可合并」；已提交、PR 见下、无需发布）

- 时间：开工 `2026-11-20 12:25`。★ 来由：#16 装的推送前钩子（骨架 0.4.0）从 worktree 推送时，git 把本仓库的位置（`GIT_DIR`）带进钩子，钩子跑的 `tests/hooks.test.mjs` 在临时目录建仓库、提交、推送都继承了它：推送的分支多出测试提交，主目录变成裸仓库，测试却全过。#16 合并时没带修复；本仓库钩子 12:2x 前已停用，检查时没中招（`core.bare=false`，无测试提交）。
- 改了哪些文件：`scripts/hooks/pre-push`（`cd` 之后 `unset $(git rev-parse --local-env-vars)`；本项目定制的 `TESTS` 不动）、`tests/hooks.test.mjs`（换成骨架 0.4.1 版本：自己的 git 调用不继承这些变量，新增一条从 worktree 真推的用例）。和 my-skills#116 一致。
- 测试：本 worktree 里 `sh scripts/hooks/pre-push` 退出码 0（`通用规则检查通过`，`ℹ pass 49` / `ℹ fail 0`）；`node --test tests/hooks.test.mjs` `ℹ pass 4` / `ℹ fail 0`；全量 `npm run build && npm test` 退出码 0，`ℹ pass 97` / `ℹ fail 0`。证据：`~/Library/Application Support/agent-kit/evidence/2026-11-20-pre-push-hook-gitdir/`。
- 验证环境：本机真实 worktree。合并、主目录更新后装回 `git config core.hooksPath scripts/hooks`，再从 worktree `git push --dry-run` 一次，看分支提交数、`core.bare`、有没有测试提交。
- 本轮新坑：无（跨项目的坑，已向常浩提全局坑提案，未写入）。

## 入库卡死续：定位到句柄失效，限时连带中止、查授权不回改试读、设置页加版本与自检（2026-11-20，Claude，常浩说「还是不行…你来接手…必须修复这个问题」；已合并 PR #17（`9a1e82a`），未发布）

- 时间：开工 `2026-11-20 10:50`（约，接手时未用 `date` 记录，按会话时间）。★ 来由：#15 合并、打包后常浩仍入不了库，要求在本会话接手修好。
- 改了哪些文件：`src/lib/vault.ts`（`idb()` 每步限时，到时中止事务、关连接；`saveDir()` 读不出旧句柄照样存新的；`findDir()` 查授权不回改用 `probeDir()` 试读；新 `diagnose()`、`savePageDiag()`、`loadPageDiag()`）；`src/lib/messages.ts`（`diag` 消息、`Diag`、`BUILD`）；`wxt.config.ts`（打包时间写进代码）；`src/entrypoints/background.ts`（回 `diag`）；`src/entrypoints/content.ts`（`clipper-diag` 事件）；`src/entrypoints/options/`（底部版本行、「自检」按钮和结果区；选择失败的提示标成警示色）；`tests/snapshot.test.mjs`（新用例两条，原「查授权一直不回」用例加「只有查授权不回照常入库」）；`docs/PRD.md` FR-5、`README.md` 两处、`docs/LESSONS.md` L-26；本文件。
- 测试：`node --test tests/*.test.mjs` 原样结果 `ℹ pass 93` / `ℹ fail 0`（证据目录 `2026-11-20-vault-hang-2/full-5.txt`）；`npm run compile` 无报错；`node scripts/check-rules.mjs` 通过。反向验证：旧代码（#15）下新用例报红 `'写被堵住' !== '写进了'`（`red-old-code.txt`）。中途两遍不算数：`full-3.txt` 93 条过 91（交接格式本来就红；「整段收藏」一条超时），`full-4.txt` 机器负载均值 148 时浏览器启动超时、20 条失败。
- 验证：常浩的真实 Chrome 158.0.8127.37（Claude in Chrome 操作 chatgpt.com 页面，扩展页和设置页由常浩操作）。① 旧版：点收藏，「入库」70 秒不动。② 加载 11:10 版：页面 `clipper-diag` 自检，查授权 3 秒不回。③ 加载 11:26 版：查授权、查只读授权、读文件夹都 3 秒不回。④ 常浩移除并重装插件、重新选文件夹：设置页截图显示设置页和后台自检全通（查授权 granted、读文件夹通）；我点一次收藏，`00 待整理/ChatGPT收藏/2026-11-20 …/` 下 11:43 写入 `answer.png`（139387 字节）和笔记。测试浏览器（Playwright Chromium，无头）里看过设置页新版式。
- 截图：设置页自查截图在会话临时目录，未入库；常浩发来的设置页截图在会话里。
- 发布与回读：未发布；主目录 `.output/chrome-mv3` 已打包，常浩的 Chrome 加载的是 11:26 那一版（全量测试会重新构建这个目录，时间戳会变，代码相同）。
- 与授权不一致之处、遗留问题、范围外发现：① Chrome 内部为什么不回话没查清，「升级重启后旧句柄失效」是按时间线的推断；下次 Chrome 升级重启后可能再出现，届时进度卡会在几秒内写明并退回下载，设置页重新选文件夹即可。② 常浩移除插件时清掉了「已收藏」记录（70 条）和设置，Vault 文件不受影响；记录没有恢复。③ 新增（常浩未点名）：设置页版本行和「自检」、页面 `clipper-diag` 事件（网页脚本也能触发，结果只有状态、数量和打包时间，没有文件夹名和收藏内容）。④ `saveDir()` 读不出旧句柄时不清「已收藏」清单：这时如果真换了文件夹，旧文件夹收藏过的回答在新文件夹会显示「已收藏过」。⑤ 第一轮推断（读句柄的事务卡住堵住写）不是常浩这次的原因，但缺口真实存在，修复保留。⑥ 验证时在常浩的一个对话里点了 4 次收藏（前 3 次卡在入库没写入，第 4 次写入一个文件夹）。⑦ 范围外：上一节（#15）的交接缺「开工 HH:mm」和「本轮新坑」两行，`handoff-format` 用例在 main 上是红的，本节补上后转绿；这条回答的收藏文件夹名取的是提问而不是回答里的标题，没查。⑧ 只做了电脑版。
- 本轮新坑：L-26。


## 装提交、推送前的必经检查钩子（2026-11-20，Claude，常浩批复盘 P4、P6「批（按改过的）」；已提交、PR 待合并，无需发布）

- 时间：开工 `2026-11-20 11:02`。★ 来由：跨项目复盘 P6「检查脚本接进必经环节」：没有 CI 的仓库装 pre-push 钩子；P4 的 commit-msg 钩子一起装。钩子来自起步骨架 0.4.0（my-skills#112）。
- 改了哪些文件：`scripts/hooks/pre-push`（推送前跑 `node scripts/check-rules.mjs` 和 `node --test $(ls tests/*.test.mjs | grep -v snapshot)`）、`scripts/hooks/commit-msg` + `commit-msg.mjs`（修复类提交正文要有「同类：」一行）、`tests/hooks.test.mjs`（单测 + 临时仓库真跑）、`AGENTS.md`（加安装命令 `git config core.hooksPath scripts/hooks`）；`CURRENT.md` 还顺手补了 #15 交接漏的开工时刻和「本轮新坑：L-25」两行（#15 合并后交接格式测试红）；本文件。
- 测试：`node --test tests/hooks.test.mjs` 原样 `ℹ pass 3` / `ℹ fail 0`；在本 worktree 里 `sh scripts/hooks/pre-push` 退出码 0（证据 `~/session-retro/2026-10-18_2026-11-18/evidence/p6-hooks/chatgpt-clipper.txt`）。
- 验证环境：替身（临时 git 仓库、本机裸仓库）；本仓库的 `core.hooksPath` 合并后才在本机装，装后真推一次再算验收。
- 外部前提与实测：依赖 git 的 `core.hooksPath` 和钩子退出码，已在临时仓库实测。
- 与授权不一致之处、遗留问题、范围外发现：无。
- 本轮新坑：无。

## 入库卡死：取 Vault 文件夹、查授权和等后台回话都限时（2026-11-20，Claude，常浩真实 Chrome 收藏卡在「入库」、发来扩展卡片、后台控制台和设置页三张截图；已提交、PR 待合并，未发布）

- 时间：开工 `2026-11-20 09:56`（按证据目录建立时间补记）。★ 来由：#14 合并后常浩说「有问题，没办法入库了，卡死了」，刷新插件和页面后仍卡。Playwright 里 #14、#7 两份产物各收藏两次都正常，复现不出；常浩截图显示加载来源是主目录 `.output/chrome-mv3`、后台控制台空白、设置页停在「未选择」且状态提示为空（同库的 Obsidian 路径读得出）→ 判定卡在 `loadDir()` / `queryPermission()`。
- 改了哪些文件：`src/lib/vault.ts`（新 `findDir()`：取文件夹 + 查授权限时 5 秒，到时 `state: 'stuck'`；`DirState` 加 `'stuck'`）；`src/entrypoints/background.ts`（入库和整段收藏改用 `findDir()`，`stuck` 时回 `no-permission` 并写明读不出授权）；`src/entrypoints/content.ts`（等后台回「入库」限时 60 秒，到时标「超时」、退回下载、给「重试」）；`src/entrypoints/options/main.ts`（设置页用 `findDir()`，`stuck` 时写明、突出「选择文件夹」）；`tests/snapshot.test.mjs`（新用例）；`docs/PRD.md` FR-5；`docs/LESSONS.md` L-25；本文件。
- 测试：见 PR；证据目录 `~/Library/Application Support/chatgpt-clipper/evidence/2026-11-20-vault-hang/`（`red-old-code.txt` 旧代码下进度卡 30 秒没收尾，`green-new-code.txt`，`full-*.txt`）。
- 验证：Playwright Chromium（无头），用永不返回的 `queryPermission` 模拟；没在常浩的真实 Chrome 里试。
- 遗留：为什么常浩的 Chrome 里取文件夹或查授权不返回，没查清；先请常浩在设置页重新选一次文件夹，好了就说明是旧句柄坏了。
- 本轮新坑：L-25。

## 插件更新后给已开页面补装脚本，不用刷新（FR-9「只补装」）（2026-11-19，Claude，常浩选「换个改法（只补装）」，又同意加 chatgpt.com、claude.ai 两个站的 host 权限；已合并 PR #14（`73ea2de`），主目录已打包）

- 时间：开工 `2026-11-19 16:07`。★ 来由：积压清单组 7（全局 G-35），碰到 FR-9 已定内容，按第 15 节问过（#12）：常浩选「只补装，补装失败仍提醒刷新，第一次升级的两条丝带接受」。
- 改了哪些文件：`src/entrypoints/background.ts`（`runtime.onInstalled` 安装、更新时按 `PAGES` 查已开标签页，`scripting.executeScript` 补装 `content-scripts/content.js`，失败的只记日志）；`src/entrypoints/content.ts`（`main(ctx)`：新的一份启动时 WXT 让旧的作废，旧的断开监听、清计时、收起自己的 `[data-clipper-ui]`；选区监听改用 `ctx.addEventListener`）；`src/lib/messages.ts`（`PAGES` 一处定义，内容脚本和后台共用）；`wxt.config.ts`（加 `scripting` 和两个站的 host 权限，注释写明来由）；`tests/snapshot.test.mjs`（浏览器带真重载开关；新用例「插件更新或重新加载后，已开的页面不用刷新…」；原兜底用例改名、取最新服务进程）；`docs/PRD.md` FR-9 末句；`docs/LESSONS.md` L-13、L-21 补充，新增 L-24；`README.md` 权限表；`public/安装说明.txt`「更新」一段。
- 测试：`node --test tests/*.test.mjs` 原样结果 `ℹ pass 55` / `ℹ fail 0`，连跑三遍一致（证据目录 `2026-11-19-fr9-reinject/full-1-summary.txt`、`full-2.txt`，文档定稿后最终版 `full-3-final.txt`）；`npm run compile` 无报错；`node scripts/check-rules.mjs` 通过。反向验证：旧代码下新用例报红「补装后不该再提醒」（`red-old-code.txt`）；只加 scripting 不加 host 权限仍红（`green-new-code.txt`）；去掉让位逻辑报红（同一条回答两套丝带，`red-without-stepdown.txt`）。
- 验证：Playwright Chromium（无头），浏览器级 CDP `Extensions.loadUnpacked` 真重载（同扩展页「重新加载」）；没在常浩的真实 Chrome 里试。
- 截图：无（界面没变，只是不再出提醒）。
- 发布与回读：未发布；合并后 `npm run zip`。
- 与授权不一致之处、遗留问题、范围外发现：① 常浩原批只说加 `scripting`，做的时候发现补装还要两个站的 host 权限（L-24），停下单独问过，常浩回「加两个站权限」。② 从本版之前的版本第一次升上来那一次，旧脚本不认让位，已开页面可能两条丝带、旧的还会提醒刷新，刷新一次后正常（常浩选的就是不处理这一情形）。③ 顺手改：README 权限表原来写「不要 debugger」、只列 chatgpt.com，已和现状对齐。④ 范围外：AGENTS「分工」还写「范围外的问题记进交接，不顺手修」，与全局第 3 节「代码库归你」不一致（骨架 0.3.1 已改），没动。⑤ 本项目没有 `docs/DECIDED.md`，要不要建由常浩定。
- 本轮新坑：L-24。

## 生成图片的回答认不出：重新侦察，选择器补上这类回答（2026-11-18，Claude，常浩贴来插件复制的修复请求，要求重新侦察、改 adapter.ts；常浩刷新插件试过后说「试过了，提交」；已合并 PR #9（`ea687b9`）、无需发布）

- 时间：开工 `2026-11-18 21:44`（约）。★ 来由：常浩在一个 chatgpt.com 对话页看到「ChatGPT 改版了」提醒，修复请求写回答选择器 0 个、提问 2 个，界面标记里有 `generated-image-gallery`。
- 改了哪些文件：`src/lib/adapter.ts`（`ANSWER_SELECTOR` 加上「带消息编号、不在 `…:assistant` 里面的 `data-response-body`」；ChatGPT 的 `NOISE` 加上生成图片上的「编辑」「分享」按钮；`answerKey` 没有单元标记时用消息编号；`MD.keepButton`：生成图片的预览按钮）；`src/lib/markdown.ts`（按钮一律不转，`MD.keepButton` 例外，图片说明才进得了笔记）；`tests/fixtures/image-answer.html`（新：仿生成图片对话，两问两答，图片是 blob: 地址，图上叠按钮）；`tests/snapshot.test.mjs`（新 `describe('ChatGPT 生成图片的回答')` 3 个用例；改版自检用例里修复请求的选择器那行跟着改）；`docs/recon/2026-11-18-生成图片回答侦察记录.md`（新）；`docs/LESSONS.md`（L-23）。
- 测试：`node --test tests/*.test.mjs` 原样结果 `ℹ pass 53` / `ℹ fail 0`（证据目录 `2026-11-18-生成图片-全量测试.log`）；`npm run compile` 无报错；`node scripts/check-rules.mjs` 通过。改代码前新用例报红「waiting for locator('#second clipper-ribbon')」超时（`2026-11-18-生成图片-改前红.log`）；中途没加 `keepButton` 时笔记用例报红（正文为空），未另存日志。中途：Playwright 浏览器缓存又不在了（L-16），`npx playwright install chromium` 装回。
- 验证：Claude in Chrome 只读看了常浩 Chrome 里 4 个对话的结构（没读对话文字）：普通对话回答标记都在，只有生成图片的回答换了结构（详见侦察记录）。新选择器在真实页面上核过：生成图片对话认出 2/2，3 个普通对话新旧选择器命中完全相同（5/5、2/2、1/1），没有重复认出；图上按钮选择器只命中「编辑」「分享」4 个、不碰预览按钮。看完已关标签页。测试页（Playwright Chromium，无头）：两条回答都挂丝带、不提醒改版，长图和藏起按钮的真实渲染逐像素比通过（blob 图片嵌进去了），笔记提问是同一轮的、正文是「已生成图像 1」、没有按钮文字。真实 Chrome：常浩刷新插件后试过，回复「试过了，提交」（试了哪条回答、长图和笔记里图片是否正常没说明；内容脚本能读页面建的 blob 地址，按此推断成立）。
- 截图：无（没有界面改动；真实页面截图含私人图片，未存）。
- 发布与回读：未发布，无需发布；`npm run build` 已由测试跑过，未 `npm run zip`（等提交时一起）。
- 与授权不一致之处、遗留问题、范围外发现：① Claude 自定：笔记里生成图片只写图片说明（blob 地址离开页面就失效，不写成图片链接，也没有另存原图）；图上「编辑」「分享」按钮不进长图。② 改了已有行为（只影响生成图片的回答，普通回答不变）：原来这类回答没有丝带、多轮时还弹改版提醒，现在能收藏、不再提醒。③ 修复请求里有一个 `data-talvt-turn-state="in_progress"`，推断复制时某张图还在生成，未核实。④ 生成图片的回答里如果还带文字说明，结构没见过，未覆盖。⑤ 修复请求里的回答选择器那行变长了（照实写新选择器）。
- 本轮新坑：L-23。

---

2026-11-12 及更早的交接已归档到 [docs/history/CURRENT-2026-11-02至11-12.md](docs/history/CURRENT-2026-11-02至11-12.md)。
