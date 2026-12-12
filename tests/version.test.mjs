import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildVersion, gitCommitCount } from '../src/lib/build-version.ts';

const built = new Date('2026-12-12T13:40:00Z');

test('版本号末位是提交数，显示名带北京时间的打包时间', () => {
  assert.deepEqual(buildVersion('0.1.0', 83, built), { version: '0.1.83', version_name: '0.1.83（2026-12-12 21:40 打包）' });
});

test('提交数变了，版本号跟着变', () => {
  assert.notEqual(buildVersion('0.1.0', 84, built).version, buildVersion('0.1.0', 83, built).version);
});

test('取不到提交数时退回 package.json 的版本，构建照常', () => {
  assert.deepEqual(buildVersion('0.1.0', null, built), { version: '0.1.0', version_name: '0.1.0（2026-12-12 21:40 打包）' });
});

test('提交数超出 Chrome 每段上限 65535 时退回原版本', () => {
  assert.equal(buildVersion('0.1.0', 70000, built).version, '0.1.0');
});

test('浅克隆的提交数不完整，当作取不到', () => {
  const run = cmd => (cmd.includes('is-shallow') ? 'true\n' : '1\n');
  assert.equal(gitCommitCount(run), null);
});

test('完整仓库取到提交数；git 不可用时当作取不到', () => {
  assert.equal(gitCommitCount(cmd => (cmd.includes('is-shallow') ? 'false\n' : '83\n')), 83);
  assert.equal(gitCommitCount(() => { throw new Error('git: command not found'); }), null);
});
