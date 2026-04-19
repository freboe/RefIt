# RefIt 开发指南

## 环境要求

- Node.js >= 18
- VSCode >= 1.85

## 快速开始

```bash
npm install
npm run compile
```

按 `F5` 启动扩展开发宿主环境进行调试。

## 脚本

| 命令 | 说明 |
|------|------|
| `npm run compile` | 编译 TypeScript |
| `npm run watch` | 监听文件变化自动编译 |

## 项目结构

```
src/
  extension.ts    # 插件入口，注册命令
out/              # 编译输出（git 忽略）
package.json      # 插件清单与命令/快捷键配置
tsconfig.json     # TypeScript 配置
```

## 核心逻辑

`refit.copyRef` 命令读取当前编辑器的选区，生成格式为 `relative/path#L行号` 的引用并写入剪贴板。

- 单行选区: `foo.py#165`
- 多行选区: `foo.py#165-167`

## 打包发布

```bash
npm install -g @vscode/vsce
vsce package          # 生成 .vsix
vsce publish          # 发布到 Marketplace
```
