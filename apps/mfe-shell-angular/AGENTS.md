# Instrucoes do shell Angular

## Responsabilidade e estilo

- Use Angular standalone, Router, Signals quando adequados e SCSS com encapsulamento/namespace
  `.shell`.
- O Router do shell projeta a URL global para escolher a pagina visual; ele nao registra nem carrega
  MFEs. Para navegacao compartilhada, use o contrato `portfolio:navigate`.
- Mantenha `main.ts` para standalone e `single-spa-entry.ts` para integracao. A entrada integrada
  cria o elemento `portfolio-shell`, inicializa a aplicacao e destroi `ApplicationRef` no unmount.
- Prefira templates declarativos e bindings Angular; evite manipulacao direta do DOM fora da
  fronteira de ciclo de vida single-spa.

## Desenvolvimento e teste

- Integrado: `pnpm --filter @pc4ucode/mfe-shell-angular dev`; standalone:
  `pnpm --filter @pc4ucode/mfe-shell-angular dev:standalone`.
- Valide com `lint`, `typecheck`, `build` e, quando relevante, `build:standalone` no mesmo filtro.
- Atualize os arquivos `*.component.spec.ts` para mudancas de comportamento. O script `test` ainda
  e informativo e nao executa essas specs; nao alegue cobertura ate o runner ser conectado.
- Mudancas de rota devem validar refresh direto, navegacao por teclado e permanencia do shell ao
  montar/desmontar o MFE de desafio.

## Code Review Rules

### Limite do shell

- Sinalize importacao via SystemJS, registro single-spa ou conhecimento de URL de bundle dentro do
  Angular. Caminho seguro: deixar a orquestracao no root config e consumir apenas rotas/metadados e
  eventos compartilhados.

### Instancia Angular

- Sinalize montagem que anexe mais de um `portfolio-shell` ou desmontagem que nao destrua e zere a
  `ApplicationRef`. Caminho seguro: uma instancia por mount e limpeza idempotente no unmount.
