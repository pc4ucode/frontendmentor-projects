# Instrucoes para microfrontends

## Escopo

Estas regras valem para tudo em `apps/` e complementam o `AGENTS.md` da raiz. Consulte tambem as
instrucoes do aplicativo especifico.

## Contrato comum

- Cada aplicativo deve continuar executavel de forma independente e, quando aplicavel, integrado
  ao single-spa.
- O root config decide montagem e URLs globais. Aplicativos podem reagir a URL, mas nao registrar,
  importar ou controlar outros MFEs.
- Entradas integradas expoem ciclos `bootstrap`, `mount` e `unmount`. Toda montagem deve criar uma
  instancia limpa; toda desmontagem deve remover DOM, listeners, estilos e recursos criados.
- Use `@pc4ucode/shared-*` somente para contratos pequenos e framework-agnostic. Nao compartilhe
  stores, routers, componentes nem runtimes de framework.
- Mantenha assets e CSS sob namespace proprio. Nao aplique resets globais que possam atingir o
  shell ou outro MFE.

## Validacao

- Durante a iteracao use `pnpm --filter <nome-do-pacote> lint`, `typecheck` e `build`.
- Para mudancas visuais ou de roteamento, valide standalone e integrado, incluindo acesso direto a
  rota, ida e volta para outra rota e nova montagem sem recarregar a pagina.
- Teste falha no carregamento de bundle/stylesheet quando a mudanca tocar integracao ou fallback.

## Code Review Rules

### Ciclos de vida

- Sinalize `mount` que reutilize estado mutavel de uma instancia anterior ou `unmount` que deixe
  DOM, listeners, timers, subscriptions ou estilos globais ativos. Caminho seguro: criar recursos
  por montagem e liberar todos de forma idempotente na desmontagem.

### Execucao dual

- Sinalize mudancas que funcionem apenas standalone ou apenas integradas, especialmente em base de
  router, URL de assets, CORS e selecao do elemento host. Caminho seguro: manter entradas explicitas
  para os dois modos e validar ambas no mesmo diff.
