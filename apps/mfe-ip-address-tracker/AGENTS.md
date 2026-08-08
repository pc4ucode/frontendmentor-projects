# Instrucoes do IP Address Tracker

## Responsabilidade e estilo

- Use Vue 3 Composition API, TypeScript, Pinia, Vue Router, Vuetify e Leaflet conforme os padroes
  existentes. Componentes usam nomes claros e estilos sob `.mfe-ip-address-tracker`.
- `create-app.ts` e a fabrica comum. Crie Pinia e Router por instancia para impedir vazamento de
  estado entre montagens.
- Preserve `main.ts` com base `/` para standalone e `single-spa-entry.ts` com base
  `/projects/ip-address-tracker` para integracao.
- O build integrado deve continuar em `System.register`, com entrada `mfe.js`, CSS `mfe.css` e
  assets resolvidos a partir de `VITE_MFE_BASE_URL`.

## Desenvolvimento e teste

- Standalone: `pnpm --filter @pc4ucode/mfe-ip-address-tracker dev:standalone`; integrado:
  `pnpm dev` na raiz.
- Valide com `pnpm --filter @pc4ucode/mfe-ip-address-tracker lint`, `typecheck` e `build`.
- O script `test` atual e informativo. Ao implementar consultas reais de IP/dominio, introduza
  testes para normalizacao, validacao, sucesso, timeout/erro, resposta malformada e estado do mapa.
- Verifique visualmente layout responsivo, teclado, estados de erro/carregamento, tiles/atribuicao
  do mapa e remount depois de sair e voltar a rota integrada.

## Seguranca

- Valide IPs e dominios antes de formar requisicoes. Codifique parametros; nao aceite protocolos,
  URLs arbitrarias ou HTML fornecido pelo usuario/API.
- Chaves de provedores nao podem ficar em `VITE_*` nem no bundle. Se uma API exigir segredo,
  coloque a chamada atras de um backend/proxy autorizado com limites e tratamento de abuso.

## Code Review Rules

### Router e assets integrados

- Sinalize mudancas que usem a base standalone no modo single-spa, removam a carga/limpeza de
  `mfe.css` ou quebrem URLs sob `VITE_MFE_BASE_URL`. Caminho seguro: bases explicitas por entrada e
  stylesheet criado no mount e removido no unmount.

### Estado e entrada de consulta

- Sinalize store/router compartilhado entre instancias ou consulta externa construida com entrada
  nao validada. Caminho seguro: plugins por montagem e validacao/codificacao antes da fronteira de
  rede.
