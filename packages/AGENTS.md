# Instrucoes para pacotes compartilhados

## Escopo e arquitetura

Pacotes em `packages/` sao contratos pequenos, estaveis e framework-agnostic. Nao importe Angular,
Vue, React, routers, stores ou codigo de `apps/`.

- `shared-types`: somente tipos; nao introduza efeitos de runtime.
- `shared-events`: nomes, payloads tipados, dispatch/listen e unsubscribe.
- `shared-config`: rotas, nomes publicos e catalogo nao sensivel; nunca segredos ou configuracao
  privada de ambiente.
- `design-tokens`: primitives CSS reutilizaveis; nao crie componentes nem estilos globais de app.

Uma abstracao compartilhada deve ter consumidores reais em mais de uma unidade. Caso contrario,
mantenha-a no app proprietario ate o contrato estabilizar.

## Desenvolvimento e teste

- Execute `pnpm --filter <nome-do-pacote> lint`, `typecheck`, `test` e `build`.
- Os scripts `test` atuais sao marcadores. Para logica de runtime nova, adicione testes reais e nao
  use o marcador como evidencia de cobertura.
- Mudancas de contrato exigem busca de todos os consumidores, typecheck/build do monorepo e nota de
  compatibilidade na PR.
- Eventos devem ter payload minimo, sem dados sensiveis, e helpers de assinatura devem sempre
  retornar uma forma confiavel de unsubscribe.

## Code Review Rules

### Compatibilidade de contratos

- Sinalize renomeacao/remocao de rota, nome de MFE, campo de tipo, evento ou token sem atualizar
  todos os consumidores ou sem plano de migracao. Caminho seguro: mudanca aditiva quando possivel,
  busca global de usos e validacao completa do workspace.

### Independencia de framework

- Sinalize dependencia de framework, app ou estado de runtime nos pacotes compartilhados. Caminho
  seguro: expor somente tipos, dados estaticos, eventos do navegador e tokens CSS estaveis.

### Eventos globais

- Sinalize listener sem unsubscribe, payload excessivo/sensivel ou evento usado como store global.
  Caminho seguro: eventos semanticos pequenos, tipados e com ciclo de vida explicito.
