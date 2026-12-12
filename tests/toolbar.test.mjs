import { test } from 'node:test';
import assert from 'node:assert/strict';
import { grayPixels, toolbarState, UNCONFIRMED } from '../src/lib/toolbar.ts';

test('能写进 Obsidian：彩色，提示写版本和「正常」', () => {
  const s = toolbarState('0.1.84（2026-12-12 22:40 打包）');
  assert.equal(s.ok, true);
  assert.equal(s.title, 'AI 回答收藏器 0.1.84（2026-12-12 22:40 打包）\n正常：收藏会写进 Obsidian');
});

test('写不进：变灰，提示写原因、后果和怎么办', () => {
  const s = toolbarState('0.1.84', '文件夹「收藏」的授权已失效');
  assert.equal(s.ok, false);
  assert.equal(s.title, 'AI 回答收藏器 0.1.84\n有问题：文件夹「收藏」的授权已失效。现在收藏只会下载到电脑，点这个图标打开设置页处理');
});

test('图标变灰：彩色像素换成同亮度的灰，透明度不变', () => {
  const px = grayPixels(new Uint8ClampedArray([255, 160, 0, 255, 10, 20, 30, 0]));
  assert.equal(px[0], px[1]); assert.equal(px[1], px[2]);
  assert.equal(px[0], Math.round(0.299 * 255 + 0.587 * 160));
  assert.equal(px[3], 255);
  assert.equal(px[7], 0);
});

test('写入授权查不出、只读得通：不算正常，写明收藏会先试着写', () => {
  const s = toolbarState('0.1.84', UNCONFIRMED, '收藏会先试着写进 Obsidian，写不进就下载到电脑');
  assert.equal(s.ok, false);
  assert.equal(s.title, 'AI 回答收藏器 0.1.84\n有问题：浏览器查不出 Obsidian 文件夹的写入授权（文件夹读得通）。收藏会先试着写进 Obsidian，写不进就下载到电脑，点这个图标打开设置页处理');
});
