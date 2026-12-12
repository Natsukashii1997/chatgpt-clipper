// 工具栏图标（#55）：能写进 Obsidian 时彩色，写不进时变灰；鼠标停在图标上看版本和原因，点图标打开设置页。
// 「写不写得进」由后台用收藏入库时的同一段判断（background.ts 的 vaultDir）得出，这里只管显示什么。

export interface ToolbarState { ok: boolean; title: string }

/** 写入授权查不出、只试读得通时的说明（#55 审查 CLIP55-P1-01）：读得通不代表写得进，不按正常显示 */
export const UNCONFIRMED = '浏览器查不出 Obsidian 文件夹的写入授权（文件夹读得通）';

/** version 是扩展页上显示的版本；problem 是写不进 Obsidian 的原因，没有就是正常；then 是这时收藏会怎样 */
export function toolbarState(version: string, problem?: string, then = '现在收藏只会下载到电脑'): ToolbarState {
  const head = `AI 回答收藏器 ${version}`;
  return problem
    ? { ok: false, title: `${head}\n有问题：${problem}。${then}，点这个图标打开设置页处理` }
    : { ok: true, title: `${head}\n正常：收藏会写进 Obsidian` };
}

/** 把图标像素原地换成同亮度的灰（RGBA，透明度不变） */
export function grayPixels(px: Uint8ClampedArray): Uint8ClampedArray {
  for (let i = 0; i < px.length; i += 4) {
    const y = Math.round(0.299 * px[i]! + 0.587 * px[i + 1]! + 0.114 * px[i + 2]!);
    px[i] = px[i + 1] = px[i + 2] = y;
  }
  return px;
}
