# Furlaneti Consultoria — frontend institucional

Landing page pública em Vite 5, React 18, TypeScript 5.6 strict e Zustand 4.

## Desenvolvimento e validação

```sh
npm ci
npx playwright install chromium
npm run dev
npm run build
npm run test:e2e:storefront
```

Execute os comandos nesta pasta. O build executa `tsc -b` antes do Vite.
A suíte storefront inicia seu próprio servidor em 127.0.0.1:5173 e cobre desktop e celular.
Não deixe outro servidor ocupando essa porta durante os testes.

## Estrutura e convenções

- `src/App.tsx`: conteúdo institucional e âncoras públicas.
- `src/styles/global.css`: tokens e CSS sem classes utilitárias.
- `src/styles/icon-motion.css`: feedback em controles, com movimento reduzido e opt-out.
- `src/stores/themeStore.ts`: única fonte de estado global; persistência em `syncbar-theme`.
- `src/components/ThemeToggle.tsx`: controle de tema conectado ao store.
- `src/ui/animate-ui/Button.tsx`: primitive local original, implementado em CSS; não é uma cópia da biblioteca Animate UI e não depende de Motion.
- `test/features/storefront`: testes E2E por `data-testid`.

O tema padrão é escuro. A preferência explícita é aplicada ao atributo `data-theme` do elemento `html`, sem depender do tema do sistema operacional. Todos os links e botões têm `data-testid`.

## Revisão de conformidade

O guia anexado descreve uma aplicação de gestão maior, ausente neste checkout. Aqui não existem backend, autenticação, `apiClient`, React Query, formulários, máscaras, busca CEP/CNPJ, `Field`, `SignupPage` ou `InterfaceProvider`. Esses fluxos não foram inventados para a landing page estática. A auditoria não encontrou chamadas HTTP de aplicação, erros tratados por mensagem ou caches de tenant. Novas integrações deverão usar o cliente compartilhado real e os padrões do guia.

O `global.css` original do ecossistema também não foi fornecido. Os nomes de tokens seguem o guia; os valores locais foram definidos para esta página, com identidade âmbar e temas claro/escuro. Para igualdade visual exata entre produtos, substituir pelos valores do design system de origem.

Foram removidos Tailwind, seu plugin PostCSS e suas configurações. Foram habilitados `strict`, `noUnusedLocals` e `noUnusedParameters` também para os testes. Conteúdo e destinos de contato foram preservados. Navegação móvel, link de salto ao conteúdo, foco visível, nomes acessíveis e feedback de ícones respeitando movimento reduzido foram adicionados.

Validação realizada: build de produção e seis testes Playwright aprovados (três cenários em dois tamanhos). Os cenários cobrem âncoras, contatos, ausência de overflow, identificadores, tema manual contra preferência do SO, persistência, teclado e movimento reduzido. Não representam uma auditoria completa de acessibilidade.

## Pendência de dependências

Em 23/09/2026, `npm audit` reportou duas dependências vulneráveis de desenvolvimento: Vite (alta) e esbuild transitivo (moderada). A linha Vite 5 foi mantida por exigência explícita do guia. A correção sugerida pelo npm migra para Vite 8 e precisa ser reconciliada com a stack homologada. Não execute `npm audit fix --force` sem revisar essa migração. Relatórios: GHSA-fx2h-pf6j-xcff e GHSA-67mh-4wv8-2f99, além dos demais advisories apresentados pelo npm.
