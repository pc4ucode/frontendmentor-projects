# ADR 0003: Manter frameworks isolados / Keep frameworks isolated

[Português](#português) | [English](#english)

## Português

- Status: aceito
- Data: 2026-07-18

### Contexto

Compartilhar runtimes ou estado interno reduziria bytes, mas imporia versões coordenadas e aumentaria o acoplamento entre desafios originalmente independentes.

### Decisão

Angular, Vue e futuros runtimes React serão dependências locais e empacotadas por MFE. Compartilhamento se limita a TypeScript, configuração estática, tokens CSS e eventos do navegador. Não haverá biblioteca de componentes multi-framework nem store global.

### Consequências

Upgrades e deploys são mais seguros e independentes, ao custo de duplicação de runtime. Essa troca será revisitada somente com métricas reais de desempenho e uma estratégia formal de compatibilidade.

---

## English

- Status: accepted
- Date: 2026-07-18

### Context

Sharing runtimes or internal state would reduce bundle size, but it would require coordinated versions and increase coupling between challenges that were originally independent.

### Decision

Angular, Vue, and future React runtimes will remain local dependencies bundled by each MFE. Sharing is limited to TypeScript, static configuration, CSS tokens, and browser events. There will be no multi-framework component library or global store.

### Consequences

Upgrades and deployments are safer and more independent at the cost of runtime duplication. This trade-off will only be revisited when real performance metrics and a formal compatibility strategy are available.
