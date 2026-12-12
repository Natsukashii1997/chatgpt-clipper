// 只给 wxt.config.ts 构建时取提交数用（#53）；项目不装 @types/node，这里只声明用到的那一个函数。
declare module 'node:child_process' {
  export function execSync(command: string, options?: { stdio?: unknown }): { toString(): string };
}
