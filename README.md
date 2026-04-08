# Vue 3 Monorepo Starter

一个基于 pnpm workspace 的基础 Monorepo，默认包含：

- `apps/web`: Vue 3 + Vite + TypeScript 前端应用
- `packages/shared`: 共享 TypeScript 包

## 开始使用

```bash
pnpm install
pnpm dev
```

## 常用脚本

```bash
pnpm dev
pnpm build
pnpm typecheck
```

## 目录结构

```text
.
├── apps/
│   └── web/
├── packages/
│   └── shared/
├── package.json
├── pnpm-workspace.yaml
└── tsconfig.base.json
```