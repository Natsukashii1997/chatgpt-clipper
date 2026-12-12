// 扩展页显示的版本：构建时由 wxt.config.ts 调用，写进 manifest 的 version 和 version_name。
// version 末位用 main 上的提交数，每合并一次就变；version_name 加上打包时间，同一提交重打的包也分得清。
import { beijingTime } from './naming.ts';

/** base 是 package.json 的版本（如 0.1.0）；commits 是提交数，取不到传 null */
export function buildVersion(base: string, commits: number | null, built: Date): { version: string; version_name: string } {
  const [major = '0', minor = '0'] = base.split('.');
  // Chrome 要求每段是 0–65535 的整数
  const version = commits != null && Number.isInteger(commits) && commits >= 0 && commits <= 65535
    ? `${major}.${minor}.${commits}`
    : base;
  const t = beijingTime(built);
  return { version, version_name: `${version}（${t.date} ${t.time} 打包）` };
}
