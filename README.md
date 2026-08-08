# Frontend Mentor Microfrontends

[Português](#português) | [English](#english)

## Português

Monorepo para executar desafios do [Frontend Mentor](https://www.frontendmentor.io/) como aplicações independentes e reuni-los em um portfólio multi-framework.

### Arquitetura

| Unidade                  | Responsabilidade                                        | Porta local |
| ------------------------ | ------------------------------------------------------- | ----------: |
| `mfe-root-config`        | Rotas globais, import map, registro e fallback          |        9000 |
| `mfe-shell-angular`      | Navegação e páginas do portfólio                        |        4200 |
| `mfe-ip-address-tracker` | Desafio Vue 3, standalone e integrado                   |        4201 |
| `packages/*`             | Contratos, eventos, configuração e tokens sem framework |           — |

O root config usa `single-spa-layout` para definir a composição das rotas, manter o shell compartilhado e carregar os microfrontends conforme a navegação. Cada aplicação é registrada por um nome público, permitindo que seja integrada e executada de forma independente.

Mais detalhes estão em [docs/architecture.md](docs/architecture.md) e nas decisões em [docs/adr](docs/adr).

### Tecnologias

- pnpm workspaces e Turborepo;
- TypeScript estrito;
- single-spa, single-spa-layout, SystemJS e import maps;
- Angular 22 com componentes standalone, Router, Signals e SCSS;
- Vue 3, Vite, Vuetify, Pinia e Leaflet;
- ESLint flat config e Prettier.

### Requisitos

- Node.js 22.22.3 ou superior (ou Node.js 24.15+);
- pnpm 11 ou superior;
- portas 9000, 4200 e 4201 disponíveis.

### Instalação e execução

```bash
pnpm install
pnpm dev
```

Abra `http://localhost:9000`. Para validar o acesso direto integrado, abra `http://localhost:9000/projects/ip-address-tracker`.

Comandos disponíveis:

| Comando                                                         | Ação                                                      |
| --------------------------------------------------------------- | --------------------------------------------------------- |
| `pnpm dev`                                                      | Inicia root config, shell e Vue em paralelo               |
| `pnpm dev:root`                                                 | Inicia somente o root config                              |
| `pnpm dev:shell`                                                | Inicia o bundle single-spa do shell                       |
| `pnpm dev:ip-tracker`                                           | Inicia Vue standalone e gera o bundle single-spa em watch |
| `pnpm --filter @pc4ucode/mfe-shell-angular dev:standalone`      | Executa o shell sozinho em 4200                           |
| `pnpm --filter @pc4ucode/mfe-ip-address-tracker dev:standalone` | Executa o Vue sozinho em 4201                             |
| `pnpm build`                                                    | Compila todos os pacotes e aplicações                     |
| `pnpm lint`                                                     | Executa ESLint                                            |
| `pnpm typecheck`                                                | Valida os tipos sem emitir arquivos                       |
| `pnpm test`                                                     | Executa os testes declarados por workspace                |
| `pnpm format`                                                   | Formata o repositório                                     |
| `pnpm format:check`                                             | Confere a formatação                                      |

### Estrutura

```text
AGENTS.md                      # instruções gerais para agentes e revisões
apps/
  AGENTS.md                    # contrato comum dos microfrontends
  mfe-root-config/            # orquestrador TypeScript
    AGENTS.md                  # regras de composição e fallback
  mfe-shell-angular/          # experiência visual do portfólio
    AGENTS.md                  # regras específicas do shell Angular
  mfe-ip-address-tracker/     # desafio Vue 3 migrado
    AGENTS.md                  # regras específicas do app Vue
packages/
  AGENTS.md                    # regras dos contratos compartilhados
  shared-types/               # contratos de domínio
  shared-events/              # eventos CustomEvent tipados
  shared-config/              # rotas, nomes e catálogo
  design-tokens/              # tokens CSS básicos
.github/
  pull_request_template.md    # checklist de qualidade e deploy
docs/
  adr/                        # decisões arquiteturais
  architecture.md
```

### Codex e AGENTS.md

O repositório usa arquivos [`AGENTS.md`](AGENTS.md) versionados para fornecer contexto persistente
ao Codex e a outros agentes compatíveis. Eles descrevem arquitetura, comandos, estilo, testes,
segurança, pull requests, implantação e regras de revisão que não devem depender de uma conversa.

O Codex monta uma cadeia de instruções da raiz do repositório até o diretório em que o trabalho é
realizado. Regras mais próximas do arquivo alterado são mais específicas e prevalecem quando houver
conflito. Neste monorepo, as cadeias principais são:

| Área alterada          | Instruções aplicadas, em ordem                                                                                |
| ---------------------- | ------------------------------------------------------------------------------------------------------------- |
| Repositório em geral   | [`/AGENTS.md`](AGENTS.md)                                                                                     |
| Root config            | raiz → [`apps/AGENTS.md`](apps/AGENTS.md) → [`mfe-root-config`](apps/mfe-root-config/AGENTS.md)               |
| Shell Angular          | raiz → [`apps/AGENTS.md`](apps/AGENTS.md) → [`mfe-shell-angular`](apps/mfe-shell-angular/AGENTS.md)           |
| IP Address Tracker     | raiz → [`apps/AGENTS.md`](apps/AGENTS.md) → [`mfe-ip-address-tracker`](apps/mfe-ip-address-tracker/AGENTS.md) |
| Pacotes compartilhados | raiz → [`packages/AGENTS.md`](packages/AGENTS.md)                                                             |

Antes de iniciar uma alteração, leia a cadeia aplicável. Atualize o arquivo mais próximo quando a
regra pertencer somente a uma unidade; altere um arquivo ancestral apenas quando a convenção valer
para todos os seus descendentes. Evite duplicar a mesma regra em vários níveis.

As seções `## Code Review Rules` orientam as revisões do Codex no GitHub. Elas concentram riscos
comportamentais e arquiteturais, enquanto formatação, lint, tipos, testes e build continuam sob os
comandos automatizados do projeto. Ao criar um novo MFE, adicione um `AGENTS.md` local quando ele
tiver framework, ciclo de vida, comandos ou riscos diferentes dos já cobertos por `apps/AGENTS.md`.

Consulte também a
[documentação oficial sobre instruções com AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md).

### Adicionar um novo microfrontend

1. Crie `apps/mfe-nome` com um nome de pacote, porta e scripts exclusivos.
2. Preserve uma entrada standalone e crie uma entrada que exporte `bootstrap`, `mount` e `unmount`.
3. Gere um bundle no formato `System.register` e habilite CORS no servidor do MFE.
4. Adicione metadados e rota em `packages/shared-config/src/index.ts`.
5. Adicione nome e URL ao import map de `apps/mfe-root-config/index.html`.
6. Adicione a `<route>`/`<application>` em `apps/mfe-root-config/src/layout.html`.
7. Documente a porta e valide rota direta, assets, montagem e desmontagem.

#### React

Use React + TypeScript e `single-spa-react`. Crie `main.tsx` para `createRoot` standalone e `single-spa-entry.tsx` para os ciclos. O elemento raiz deve ter um namespace próprio; não exporte o estado interno do React.

#### Angular

Use componentes standalone. Mantenha `main.ts` com `bootstrapApplication` e uma entrada dedicada que crie um host, faça bootstrap e destrua o `ApplicationRef` no unmount. Gere a entrada integrada em SystemJS com um `uniqueName` exclusivo.

#### Vue

Use uma fábrica que instale Router/Pinia/plugins por montagem. `main.ts` monta no `#app`; a entrada integrada usa `single-spa-vue`. Quando houver Router, use a rota global do projeto como base no modo integrado.

### Comunicação e dependências

`@pc4ucode/shared-events` oferece `portfolio:navigate` e `portfolio:theme-changed` como `CustomEvent`. Dados de domínio não transitam por stores de framework. Angular, Vue e React não são externalizados nem colocados no import map nesta fase: cada MFE empacota seu runtime, favorecendo isolamento em troca de alguns bytes duplicados.

### Deploy independente

Cada aplicação publica seu próprio `dist` em um caminho/CDN versionado. O pipeline do root config promove apenas um import map que aponta para as versões aprovadas. Cache longo pode ser usado nos assets com hash; o arquivo de entrada e o import map devem ter cache curto. Rollback consiste em reverter a URL do import map, sem recompilar os demais MFEs.

Para ambientes diferentes, gere o import map durante o deploy e configure `VITE_MFE_BASE_URL` no build Vue. A URL pública do shell também deve ser injetada no `publicPath` da configuração de build.

### Qualidade

Antes de abrir uma PR, execute:

```bash
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

---

## English

Monorepo for running [Frontend Mentor](https://www.frontendmentor.io/) challenges as independent applications and bringing them together in a multi-framework portfolio.

### Architecture

| Unit                     | Responsibility                                              | Local port |
| ------------------------ | ----------------------------------------------------------- | ---------: |
| `mfe-root-config`        | Global routes, import map, registration, and fallback       |       9000 |
| `mfe-shell-angular`      | Portfolio navigation and pages                              |       4200 |
| `mfe-ip-address-tracker` | Vue 3 challenge, available standalone and integrated        |       4201 |
| `packages/*`             | Framework-agnostic contracts, events, configuration, tokens |          — |

The root config uses `single-spa-layout` to define route composition, keep the shared shell active, and load microfrontends as users navigate. Each application is registered under a public name so it can be integrated and run independently.

For more details, see [docs/architecture.md](docs/architecture.md) and the decisions recorded in [docs/adr](docs/adr).

### Technologies

- pnpm workspaces and Turborepo;
- strict TypeScript;
- single-spa, single-spa-layout, SystemJS, and import maps;
- Angular 22 with standalone components, Router, Signals, and SCSS;
- Vue 3, Vite, Vuetify, Pinia, and Leaflet;
- ESLint flat config and Prettier.

### Requirements

- Node.js 22.22.3 or later (or Node.js 24.15+);
- pnpm 11 or later;
- ports 9000, 4200, and 4201 available.

### Installation and development

```bash
pnpm install
pnpm dev
```

Open `http://localhost:9000`. To verify direct access in integrated mode, open `http://localhost:9000/projects/ip-address-tracker`.

Available commands:

| Command                                                         | Action                                                               |
| --------------------------------------------------------------- | -------------------------------------------------------------------- |
| `pnpm dev`                                                      | Starts the root config, shell, and Vue app in parallel               |
| `pnpm dev:root`                                                 | Starts only the root config                                          |
| `pnpm dev:shell`                                                | Starts the shell's single-spa bundle                                 |
| `pnpm dev:ip-tracker`                                           | Starts Vue standalone and builds the single-spa bundle in watch mode |
| `pnpm --filter @pc4ucode/mfe-shell-angular dev:standalone`      | Runs the shell by itself on port 4200                                |
| `pnpm --filter @pc4ucode/mfe-ip-address-tracker dev:standalone` | Runs the Vue app by itself on port 4201                              |
| `pnpm build`                                                    | Builds every package and application                                 |
| `pnpm lint`                                                     | Runs ESLint                                                          |
| `pnpm typecheck`                                                | Checks types without emitting files                                  |
| `pnpm test`                                                     | Runs the tests declared by each workspace                            |
| `pnpm format`                                                   | Formats the repository                                               |
| `pnpm format:check`                                             | Checks repository formatting                                         |

### Structure

```text
AGENTS.md                      # repository-wide agent and review instructions
apps/
  AGENTS.md                    # shared microfrontend contract
  mfe-root-config/            # TypeScript orchestrator
    AGENTS.md                  # composition and fallback rules
  mfe-shell-angular/          # portfolio visual experience
    AGENTS.md                  # Angular shell-specific rules
  mfe-ip-address-tracker/     # migrated Vue 3 challenge
    AGENTS.md                  # Vue application-specific rules
packages/
  AGENTS.md                    # shared contract rules
  shared-types/               # domain contracts
  shared-events/              # typed CustomEvent events
  shared-config/              # routes, names, and catalog
  design-tokens/              # basic CSS tokens
.github/
  pull_request_template.md    # quality and deployment checklist
docs/
  adr/                        # architecture decisions
  architecture.md
```

### Codex and AGENTS.md

This repository uses versioned [`AGENTS.md`](AGENTS.md) files to provide persistent context to
Codex and other compatible agents. They describe architecture, commands, style, tests, security,
pull requests, deployment, and review rules that should not depend on a conversation.

Codex builds an instruction chain from the repository root down to the directory where work is
performed. Rules closer to the changed file are more specific and take precedence when guidance
conflicts. The main chains in this monorepo are:

| Changed area         | Instructions applied in order                                                                                 |
| -------------------- | ------------------------------------------------------------------------------------------------------------- |
| Repository-wide work | [`/AGENTS.md`](AGENTS.md)                                                                                     |
| Root config          | root → [`apps/AGENTS.md`](apps/AGENTS.md) → [`mfe-root-config`](apps/mfe-root-config/AGENTS.md)               |
| Angular shell        | root → [`apps/AGENTS.md`](apps/AGENTS.md) → [`mfe-shell-angular`](apps/mfe-shell-angular/AGENTS.md)           |
| IP Address Tracker   | root → [`apps/AGENTS.md`](apps/AGENTS.md) → [`mfe-ip-address-tracker`](apps/mfe-ip-address-tracker/AGENTS.md) |
| Shared packages      | root → [`packages/AGENTS.md`](packages/AGENTS.md)                                                             |

Read the applicable chain before starting a change. Update the closest file when a rule belongs to
only one unit; change an ancestor file only when the convention applies to all its descendants.
Avoid duplicating the same rule at multiple levels.

The `## Code Review Rules` sections guide Codex reviews on GitHub. They focus on behavioral and
architectural risks, while formatting, linting, types, tests, and builds remain enforced by the
project's automated commands. When adding a new MFE, create a local `AGENTS.md` if its framework,
lifecycle, commands, or risks differ from the guidance already covered by `apps/AGENTS.md`.

See the
[official documentation for custom instructions with AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
for discovery and precedence details.

### Adding a new microfrontend

1. Create `apps/mfe-name` with a unique package name, port, and scripts.
2. Keep a standalone entry point and create an integrated entry that exports `bootstrap`, `mount`, and `unmount`.
3. Generate a `System.register` bundle and enable CORS on the MFE server.
4. Add its metadata and route to `packages/shared-config/src/index.ts`.
5. Add its name and URL to the import map in `apps/mfe-root-config/index.html`.
6. Add its `<route>`/`<application>` to `apps/mfe-root-config/src/layout.html`.
7. Document the port and verify direct routing, assets, mounting, and unmounting.

#### React

Use React with TypeScript and `single-spa-react`. Create `main.tsx` for the standalone `createRoot` entry and `single-spa-entry.tsx` for the lifecycles. The root element must use its own namespace; do not expose React's internal state.

#### Angular

Use standalone components. Keep `main.ts` with `bootstrapApplication` and a dedicated entry that creates a host, bootstraps the application, and destroys the `ApplicationRef` during unmount. Generate the integrated entry as SystemJS with a unique `uniqueName`.

#### Vue

Use a factory that installs Router, Pinia, and plugins for each mount. `main.ts` mounts the application on `#app`, while the integrated entry uses `single-spa-vue`. When using Router, set the project's global route as its base in integrated mode.

### Communication and dependencies

`@pc4ucode/shared-events` provides `portfolio:navigate` and `portfolio:theme-changed` as `CustomEvent` events. Domain data does not move through framework stores. Angular, Vue, and React are not externalized or included in the import map at this stage: each MFE bundles its own runtime, favoring isolation in exchange for some duplicated bytes.

### Independent deployment

Each application publishes its own `dist` to a versioned path or CDN. The root config pipeline promotes only an import map pointing to the approved versions. Long-term caching can be used for hashed assets, while the entry file and import map should use short cache durations. A rollback consists of reverting the import map URL without rebuilding the other MFEs.

For different environments, generate the import map during deployment and set `VITE_MFE_BASE_URL` in the Vue build. The shell's public URL must also be injected into the build configuration's `publicPath`.

### Quality

Before opening a PR, run:

```bash
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```
