// 收藏文件夹起名：用内存里的假目录代替 File System Access 的目录句柄
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mergePdfTiming, newFolder, obsidianUrl } from '../src/lib/vault.ts';

const fakeDir = (dirs, files = []) => ({
  async getDirectoryHandle(name) {
    if (dirs.includes(name)) return {};
    throw new DOMException('', files.includes(name) ? 'TypeMismatchError' : 'NotFoundError');
  },
});

test('另一条回答碰巧同名：加「 (2)」「 (3)」，不占用已有文件夹或同名文件', async () => {
  assert.equal(await newFolder(fakeDir([]), '2026-11-02 标题'), '2026-11-02 标题');
  assert.equal(await newFolder(fakeDir(['2026-11-02 标题']), '2026-11-02 标题'), '2026-11-02 标题 (2)');
  assert.equal(await newFolder(fakeDir(['2026-11-02 标题'], ['2026-11-02 标题 (2)']), '2026-11-02 标题'), '2026-11-02 标题 (3)');
});

test('在 Obsidian 里打开的链接：第一段是 Vault 名，其余加上收藏文件夹和笔记名（去掉 .md），多余斜杠和空格不影响', () => {
  assert.equal(obsidianUrl(' Obsidian Vault/00 待整理/ChatGPT收藏/ ', '2026-11-04 番茄钟 (2)', '番茄钟.md'),
    'obsidian://open?vault=Obsidian%20Vault&file=' + encodeURIComponent('00 待整理/ChatGPT收藏/2026-11-04 番茄钟 (2)/番茄钟'));
});

// #51 导出 PDF 用时记录（PR #52 审查 CLIP51-P2-03）：两张卡片同时导，先开始的后导完，也要按开始时间排在后面
test('导出 PDF 用时记录按开始时间新的在前，只留最近 20 次；先开始、后导完的不挤到前面', () => {
  const rec = (at, how = 'card') => ({ at, how, pages: 1, total: 100, steps: [] });
  // B（at 200）先导完，A（at 100）后导完
  assert.deepEqual(mergePdfTiming(mergePdfTiming([], rec(200)), rec(100)).map(t => t.at), [200, 100]);
  const old = Array.from({ length: 20 }, (_, i) => rec(1000 - i));
  // 已满 20 条时，比最旧的还早开始的一次不该挤掉更新的
  assert.deepEqual(mergePdfTiming(old, rec(1)).map(t => t.at), old.map(t => t.at));
  const next = mergePdfTiming(old, rec(2000, 'pull'));
  assert.equal(next.length, 20);
  assert.deepEqual([next[0].at, next.at(-1).at], [2000, 982]);
});
