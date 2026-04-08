- [x] Verify that the copilot-instructions.md file in the .github directory is created.
- [x] Clarify Project Requirements
  Create a basic Monorepo using pnpm workspaces with Vue 3 + Vite + TypeScript in apps/web and a shared TypeScript package in packages/shared.
- [x] Scaffold the Project
  Monorepo root, apps/web, and packages/shared were created and configured.
- [x] Customize the Project
  The web app now consumes a shared workspace package to provide a working cross-package example.
- [x] Install Required Extensions
  No extensions were required.
- [x] Compile the Project
  `pnpm typecheck` and `pnpm build` both pass.
- [x] Create and Run Task
  Added and started a VS Code task that runs `pnpm dev` from the workspace root.
- [ ] Launch the Project
- [x] Ensure Documentation is Complete
  Root README.md and this file are present and reflect the current project setup.

- Use pnpm workspaces for package management.
- Keep shared code in packages/shared and app-specific code in apps/web.