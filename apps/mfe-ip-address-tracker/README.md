# IP Address Tracker

[Português](#português) | [English](#english)

## Português

### Sobre o projeto

O **IP Address Tracker** é uma aplicação web para consulta e visualização de informações
associadas a endereços IP ou domínios, como localização, fuso horário, provedor de internet
e posição no mapa.

O projeto está sendo desenvolvido com base no desafio
[IP Address Tracker, do Frontend Mentor](https://www.frontendmentor.io/challenges/ip-address-tracker-I8-0yYAH0).
O desafio fornece o design e os requisitos funcionais usados como referência para a
implementação.

Esta aplicação faz parte de um portfólio com arquitetura de microfrontends. Ela pode ser
executada isoladamente durante o desenvolvimento ou integrada ao shell principal por meio
do single-spa.

### Tecnologias

- **Vue 3** — construção da interface com Composition API;
- **TypeScript** — tipagem estática;
- **Vite** — servidor de desenvolvimento e build;
- **Vuetify** e **Material Design Icons** — componentes visuais e ícones;
- **Pinia** — gerenciamento de estado;
- **Vue Router** — roteamento da aplicação;
- **Leaflet**, **Vue Leaflet** e **OpenStreetMap** — exibição do mapa;
- **single-spa-vue** e **SystemJS** — integração como microfrontend;
- **Sass/SCSS** — estilos;
- **ESLint** e **Prettier** — qualidade e padronização do código;
- **pnpm workspaces** e **Turborepo** — gerenciamento do monorepo.

### Pré-requisitos

- Node.js 22.22.3 ou superior;
- pnpm 11 ou superior;
- porta `4201` disponível para a aplicação standalone;
- portas `9000`, `4200` e `4201` disponíveis para a execução integrada.

### Instalação

Na raiz do monorepo, instale as dependências:

```bash
pnpm install
```

### Executar somente este projeto

Na raiz do monorepo:

```bash
pnpm dev:ip-tracker
```

Em seguida, acesse [http://localhost:4201](http://localhost:4201).

Também é possível iniciar somente a versão standalone:

```bash
pnpm --filter @pc4ucode/mfe-ip-address-tracker dev:standalone
```

### Executar integrado ao portfólio

Na raiz do monorepo, inicie todas as aplicações:

```bash
pnpm dev
```

Acesse
[http://localhost:9000/projects/ip-address-tracker](http://localhost:9000/projects/ip-address-tracker).

### Comandos úteis

Os comandos abaixo podem ser executados na pasta deste projeto:

```bash
pnpm dev:standalone  # inicia a aplicação standalone
pnpm dev             # inicia o standalone e recompila o microfrontend em modo watch
pnpm build           # valida os tipos e gera os builds standalone e single-spa
pnpm preview         # visualiza localmente o build de produção
pnpm lint            # executa o ESLint
pnpm typecheck       # valida os tipos TypeScript
```

Para servir o bundle do microfrontend em outro endereço, defina `VITE_MFE_BASE_URL`
antes do build. Quando não informada, a URL padrão é `http://localhost:4201/`.

### Codex e AGENTS.md

Ao trabalhar neste projeto com o Codex, leia a cadeia de instruções na seguinte ordem:

1. [`../../AGENTS.md`](../../AGENTS.md) — regras gerais do monorepo;
2. [`../AGENTS.md`](../AGENTS.md) — contrato comum dos microfrontends;
3. [`AGENTS.md`](AGENTS.md) — regras específicas do IP Address Tracker.

O arquivo mais próximo complementa as regras anteriores e prevalece em caso de conflito. Para este
app, ele protege especialmente a criação de Pinia e Router por montagem, as bases diferentes entre
standalone e single-spa, o ciclo de vida de `mfe.css`, a resolução por `VITE_MFE_BASE_URL` e a
validação segura de futuras consultas de IP ou domínio.

Atualize o `AGENTS.md` local quando comandos, ciclos de vida, integrações ou riscos deste app
mudarem. Convenções comuns a todos os MFEs pertencem a `apps/AGENTS.md`; regras de todo o monorepo
pertencem ao arquivo raiz. A seção `## Code Review Rules` também é usada pelo Codex para revisar
alterações deste diretório no GitHub.

---

## English

### About the project

**IP Address Tracker** is a web application for searching and displaying information
associated with IP addresses or domains, such as location, time zone, internet service
provider, and map position.

The project is being developed based on Frontend Mentor's
[IP Address Tracker challenge](https://www.frontendmentor.io/challenges/ip-address-tracker-I8-0yYAH0).
The challenge provides the design and functional requirements used as a reference for the
implementation.

This application is part of a microfrontend portfolio. It can run independently during
development or be integrated into the main shell through single-spa.

### Technologies

- **Vue 3** — interface development with the Composition API;
- **TypeScript** — static typing;
- **Vite** — development server and build tool;
- **Vuetify** and **Material Design Icons** — UI components and icons;
- **Pinia** — state management;
- **Vue Router** — application routing;
- **Leaflet**, **Vue Leaflet**, and **OpenStreetMap** — map rendering;
- **single-spa-vue** and **SystemJS** — microfrontend integration;
- **Sass/SCSS** — styling;
- **ESLint** and **Prettier** — code quality and consistency;
- **pnpm workspaces** and **Turborepo** — monorepo management.

### Prerequisites

- Node.js 22.22.3 or later;
- pnpm 11 or later;
- port `4201` available for standalone mode;
- ports `9000`, `4200`, and `4201` available for integrated mode.

### Installation

Install the dependencies from the monorepo root:

```bash
pnpm install
```

### Run this project only

From the monorepo root:

```bash
pnpm dev:ip-tracker
```

Then open [http://localhost:4201](http://localhost:4201).

You can also start only the standalone version:

```bash
pnpm --filter @pc4ucode/mfe-ip-address-tracker dev:standalone
```

### Run as part of the portfolio

Start all applications from the monorepo root:

```bash
pnpm dev
```

Open
[http://localhost:9000/projects/ip-address-tracker](http://localhost:9000/projects/ip-address-tracker).

### Useful commands

The following commands can be run from this project's directory:

```bash
pnpm dev:standalone  # starts the standalone application
pnpm dev             # starts standalone mode and rebuilds the microfrontend in watch mode
pnpm build           # checks types and creates the standalone and single-spa builds
pnpm preview         # locally previews the production build
pnpm lint            # runs ESLint
pnpm typecheck       # checks TypeScript types
```

To serve the microfrontend bundle from a different address, set `VITE_MFE_BASE_URL`
before building. Its default value is `http://localhost:4201/`.

### Codex and AGENTS.md

When working on this project with Codex, read the instruction chain in this order:

1. [`../../AGENTS.md`](../../AGENTS.md) — monorepo-wide rules;
2. [`../AGENTS.md`](../AGENTS.md) — shared microfrontend contract;
3. [`AGENTS.md`](AGENTS.md) — IP Address Tracker-specific rules.

The closest file extends the earlier guidance and takes precedence when rules conflict. For this
application, it specifically protects per-mount Pinia and Router creation, the different standalone
and single-spa bases, the `mfe.css` lifecycle, asset resolution through `VITE_MFE_BASE_URL`, and
safe validation for future IP or domain lookups.

Update the local `AGENTS.md` when this application's commands, lifecycles, integrations, or risks
change. Conventions shared by every MFE belong in `apps/AGENTS.md`; repository-wide rules belong in
the root file. Its `## Code Review Rules` section is also used by Codex when reviewing changes under
this directory on GitHub.
