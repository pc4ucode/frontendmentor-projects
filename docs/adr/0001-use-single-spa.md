# ADR 0001: Usar single-spa para composição / Use single-spa for composition

[Português](#português) | [English](#english)

## Português

- Status: aceito
- Data: 2026-07-18

### Contexto

Os desafios precisam manter frameworks diferentes, execução independente e composição sem iframe. O shell visual não deve se tornar o orquestrador.

### Decisão

Usar single-spa e single-spa-layout em um root config TypeScript sem framework. Aplicações são resolvidas por import map e SystemJS e expõem `bootstrap`, `mount` e `unmount`.

### Consequências

Cada aplicação pode ter build e deploy próprios. O contrato de integração é pequeno, porém exige disciplina de roteamento, CORS, assets, CSS e ciclos de desmontagem. O root config passa a ser infraestrutura crítica e deve permanecer sem lógica de apresentação.

---

## English

- Status: accepted
- Date: 2026-07-18

### Context

The challenges need to preserve different frameworks, independent execution, and composition without iframes. The visual shell should not become the orchestrator.

### Decision

Use single-spa and single-spa-layout in a framework-agnostic TypeScript root config. Applications are resolved through an import map and SystemJS and expose `bootstrap`, `mount`, and `unmount`.

### Consequences

Each application can have its own build and deployment. The integration contract is small, but it requires discipline around routing, CORS, assets, CSS, and unmount lifecycles. The root config becomes critical infrastructure and must remain free of presentation logic.
