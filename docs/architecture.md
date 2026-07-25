# Arquitetura de microfrontends / Microfrontend Architecture

[Português](#português) | [English](#english)

## Português

### Visão geral

O navegador é o ponto de composição. `mfe-root-config` inicia o single-spa, interpreta o layout declarativo e resolve nomes de aplicações por import map. O shell Angular não conhece URLs de bundles e nenhum desafio controla a navegação global.

### Responsabilidades

#### Root config

- define as rotas globais e as regiões do layout;
- resolve e carrega módulos pelo SystemJS;
- registra aplicações no single-spa;
- ativa `urlRerouteOnly`;
- apresenta um ciclo de vida de fallback quando um bundle não carrega;
- converte `portfolio:navigate` em navegação single-spa.

Ele não contém Angular, Vue ou React e não implementa páginas do portfólio.

#### Shell Angular

- renderiza cabeçalho, menu, conteúdo institucional e rodapé;
- apresenta início, catálogo, sobre e contexto do desafio ativo;
- pode rodar sozinho por `main.ts`;
- cria e destrói sua aplicação Angular por `single-spa-entry.ts`.

O Angular Router reage à URL do navegador, mas não registra MFEs nem importa bundles.

#### IP Address Tracker

- preserva componentes, Pinia, Vuetify, Leaflet, assets e regras originais;
- usa uma fábrica comum para instalar plugins uma vez por instância;
- roda standalone por `main.ts` com base `/`;
- roda integrado por `single-spa-entry.ts` com base `/projects/ip-address-tracker`.

#### Pacotes compartilhados

- `shared-types`: somente tipos de domínio;
- `shared-events`: nomes, detalhes e helpers para `CustomEvent`;
- `shared-config`: rotas, nomes e metadados não sensíveis;
- `design-tokens`: CSS de fundação, sem componentes.

### Fluxo de carregamento

1. O navegador abre o root config na porta 9000.
2. O HTML declara o import map com os bundles nas portas 4200 e 4201.
3. O root config constrói rotas/aplicações a partir de `layout.html`.
4. SystemJS resolve o nome do shell e single-spa executa seus ciclos.
5. Em `/projects/ip-address-tracker`, o layout também ativa o Vue.
6. Ao sair da rota, single-spa chama `unmount`; o Vue remove sua árvore e o Angular permanece.
7. Se um import falhar, um módulo de fallback local monta uma mensagem e uma ação de nova tentativa.

### Roteamento

| URL                            | Shell | Vue IP Tracker |
| ------------------------------ | ----- | -------------- |
| `/`                            | ativo | inativo        |
| `/projects`                    | ativo | inativo        |
| `/projects/ip-address-tracker` | ativo | ativo          |
| `/about`                       | ativo | inativo        |

O servidor do root config deve ter fallback para `index.html` em produção, permitindo acesso direto a qualquer rota. O Router Angular é uma projeção visual da URL; a decisão de montagem pertence apenas ao root config.

### Import maps e SystemJS

O mapa local associa nomes estáveis a URLs mutáveis. Os bundles integrados são `System.register`; não há importação por caminho relativo entre aplicações. Em produção, o mapa é um artefato de ambiente e pode promover ou reverter cada MFE individualmente.

Nenhum runtime de framework é compartilhado nesta versão. Isso evita incompatibilidades e acoplamento de upgrade. A otimização de dependências comuns só deve ser considerada com medições e políticas de versão explícitas.

### Comunicação

Eventos globais são raros e semânticos:

- `portfolio:navigate` — solicita mudança da URL global;
- `portfolio:theme-changed` — informa `light` ou `dark`.

Os helpers retornam uma função de unsubscribe. Redux, NgRx, Pinia e serviços Angular permanecem dentro de suas aplicações.

### Isolamento de estilos

Angular usa encapsulamento de componentes e o namespace `.shell`. O Vue usa `.mfe-ip-address-tracker`; as antigas regras de `body` foram movidas para esse nó. Regras de Vuetify e Leaflet continuam globais por exigência dessas bibliotecas, mas usam classes prefixadas próprias. Não há reset CSS compartilhado agressivo.

### Estratégia de dependências

- dependências de build são locais ao workspace que as utiliza;
- contratos pequenos usam `workspace:*`;
- pacotes compartilhados nunca importam frameworks;
- cada MFE empacota seu framework;
- o lockfile pnpm garante resolução reproduzível no monorepo.

### Evolução

Novos MFEs repetem apenas o contrato de ciclos e registro. O catálogo pode crescer sem transformar o shell em orquestrador. Testes E2E devem validar montagem, deep links, falha de rede e desmontagem antes de automatizar deploys.

---

## English

### Overview

The browser is the composition point. `mfe-root-config` starts single-spa, interprets the declarative layout, and resolves application names through an import map. The Angular shell does not know bundle URLs, and no challenge application controls global navigation.

### Responsibilities

#### Root config

- defines the global routes and layout regions;
- resolves and loads modules through SystemJS;
- registers applications with single-spa;
- enables `urlRerouteOnly`;
- provides a fallback lifecycle when a bundle fails to load;
- converts `portfolio:navigate` events into single-spa navigation.

It does not include Angular, Vue, or React and does not implement portfolio pages.

#### Angular shell

- renders the header, menu, institutional content, and footer;
- provides the home page, catalog, about page, and context for the active challenge;
- can run independently through `main.ts`;
- creates and destroys its Angular application through `single-spa-entry.ts`.

Angular Router reacts to the browser URL but does not register MFEs or import bundles.

#### IP Address Tracker

- preserves the original components, Pinia store, Vuetify, Leaflet, assets, and rules;
- uses a shared factory to install plugins once per application instance;
- runs standalone through `main.ts` with `/` as its base;
- runs in integrated mode through `single-spa-entry.ts` with `/projects/ip-address-tracker` as its base.

#### Shared packages

- `shared-types`: domain types only;
- `shared-events`: names, payloads, and helpers for `CustomEvent`;
- `shared-config`: routes, names, and non-sensitive metadata;
- `design-tokens`: foundational CSS without components.

### Loading flow

1. The browser opens the root config on port 9000.
2. The HTML declares the import map containing the bundles on ports 4200 and 4201.
3. The root config creates routes and applications from `layout.html`.
4. SystemJS resolves the shell name, and single-spa runs its lifecycles.
5. At `/projects/ip-address-tracker`, the layout also activates the Vue application.
6. When leaving the route, single-spa calls `unmount`; Vue removes its tree while Angular remains active.
7. If an import fails, a local fallback module displays a message and a retry action.

### Routing

| URL                            | Shell  | Vue IP Tracker |
| ------------------------------ | ------ | -------------- |
| `/`                            | active | inactive       |
| `/projects`                    | active | inactive       |
| `/projects/ip-address-tracker` | active | active         |
| `/about`                       | active | inactive       |

In production, the root config server must fall back to `index.html` so that any route can be accessed directly. Angular Router is a visual projection of the URL; mounting decisions belong exclusively to the root config.

### Import maps and SystemJS

The local map associates stable names with mutable URLs. Integrated bundles use `System.register`; applications do not import one another through relative paths. In production, the map is an environment artifact that can promote or roll back each MFE independently.

No framework runtime is shared in this version. This avoids incompatibilities and upgrade coupling. Optimizing common dependencies should only be considered after collecting measurements and defining explicit version policies.

### Communication

Global events are rare and semantic:

- `portfolio:navigate` — requests a change to the global URL;
- `portfolio:theme-changed` — reports `light` or `dark`.

Event helpers return an unsubscribe function. Redux, NgRx, Pinia, and Angular services remain within their applications.

### Style isolation

Angular uses component encapsulation and the `.shell` namespace. Vue uses `.mfe-ip-address-tracker`; the previous `body` rules were moved to this element. Vuetify and Leaflet rules remain global as required by those libraries, but they use their own prefixed classes. There is no aggressive shared CSS reset.

### Dependency strategy

- build dependencies are local to the workspace that uses them;
- small contracts use `workspace:*`;
- shared packages never import frameworks;
- each MFE bundles its own framework;
- the pnpm lockfile ensures reproducible dependency resolution across the monorepo.

### Evolution

New MFEs only need to repeat the lifecycle and registration contract. The catalog can grow without turning the shell into an orchestrator. E2E tests should validate mounting, deep links, network failures, and unmounting before deployments are automated.
