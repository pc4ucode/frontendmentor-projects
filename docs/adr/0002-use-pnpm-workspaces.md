# ADR 0002: Usar pnpm workspaces e Turborepo / Use pnpm workspaces and Turborepo

[Português](#português) | [English](#english)

## Português

- Status: aceito
- Data: 2026-07-18

### Contexto

Aplicações independentes precisam compartilhar contratos mínimos, scripts consistentes e um lockfile sem adotar uma plataforma de monorepo invasiva.

### Decisão

Usar pnpm workspaces para instalação/resolução e Turborepo para ordenar e executar `dev`, `build`, `lint`, `typecheck` e `test`. Nx não será usado nesta fase.

### Consequências

O workspace permanece simples e compatível com Windows. O cache reduz trabalho repetido em builds, enquanto tarefas persistentes de desenvolvimento não são armazenadas. Cada pacote continua responsável por seus próprios comandos.

---

## English

- Status: accepted
- Date: 2026-07-18

### Context

Independent applications need to share minimal contracts, consistent scripts, and a lockfile without adopting an intrusive monorepo platform.

### Decision

Use pnpm workspaces for installation and dependency resolution, and Turborepo to schedule and run `dev`, `build`, `lint`, `typecheck`, and `test`. Nx will not be used at this stage.

### Consequences

The workspace remains simple and compatible with Windows. Caching reduces repeated build work, while persistent development tasks are not cached. Each package remains responsible for its own commands.
