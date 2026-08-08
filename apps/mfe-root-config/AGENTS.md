# Instrucoes do root config

## Responsabilidade

Esta unidade e infraestrutura de composicao sem framework. Ela possui import map, layout global,
registro single-spa, traducao do evento `portfolio:navigate` e fallback de carregamento. Nao mova
para ca pagina, estado de negocio ou componentes do portfolio.

## Desenvolvimento e teste

- Execute `pnpm --filter @pc4ucode/mfe-root-config lint`, `typecheck` e `build`.
- Para validar em execucao, inicie todos os MFEs com `pnpm dev` na raiz e teste as rotas em 9000.
- Ao alterar `index.html`, `src/layout.html` ou nomes de aplicativos, confira o mesmo nome em
  `shared-config`, no bundle publicado e no host criado pelo single-spa.
- O script `test` atual e apenas informativo; registre verificacoes manuais e adicione teste
  automatizado quando introduzir logica com comportamento isolavel.

## Implementacao

- Preserve `urlRerouteOnly`, fallback de history no servidor e a separacao entre layout e carga de
  modulos.
- Fallbacks devem ser acessiveis e nao podem revelar detalhes sensiveis. Construa mensagens nao
  confiaveis com `textContent`, nunca por interpolacao em `innerHTML`.
- URLs de producao pertencem ao import map gerado por ambiente; nao fixe novas URLs de deploy no
  codigo-fonte.

## Code Review Rules

### Orquestracao

- Sinalize logica visual/de negocio no root config ou decisao de montagem fora do layout/registro
  central. Caminho seguro: manter aqui somente roteamento global, carga, status e fallback.

### Falhas de carregamento

- Sinalize mensagens de erro externas inseridas como HTML ou fallback que impeça nova montagem
  limpa. Caminho seguro: renderizar texto, oferecer retry acessivel e remover todo fallback no
  `unmount`.
