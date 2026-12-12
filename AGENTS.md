# clone-tabnews-ia

## Sobre o projeto

Implementação do [TabNews](https://tabnews.com.br) (comunidade brasileira de tecnologia, com conteúdos e discussões) para o curso [curso.dev](https://curso.dev), utilizando agentes de IA.

Fonte: `README.md`. Não há planejamento, issues ou funcionalidades além disso registrados no repositório.

## Estado atual

O projeto está no começo. A página inicial é um aviso "Em construção": frase sobre a reconstrução do TabNews, total de publicações lido da API pública do TabNews e revalidado a cada 60 s via ISR (cabeçalho `x-pagination-total-rows` de `/api/v1/contents?strategy=new`), link para o site oficial e confete (react-confetti) ao carregar.

Detalhes da página inicial:

- O HTML sai do cache (ISR), então o total pode ter até 1 minuto de atraso e uma API lenta não atrasa o visitante.
- A chamada à API tem timeout de 5 s; se falhar, a página mostra uma mensagem no lugar do total.
- O confete é carregado sob demanda (`next/dynamic`, fora do bundle inicial), é removido quando termina e não aparece com `prefers-reduced-motion: reduce`.

Ainda não existe nada do TabNews em si (login, publicações, comentários, banco de dados).

## Stack

- Next.js 16.2.12 (App Router, JavaScript), com React e React DOM
- react-confetti (animação de confete)
- ESLint (`eslint-config-next/core-web-vitals`, flat config) e Prettier (padrões, integrado via `eslint-config-prettier`)
- Vitest (testes em `tests/`, config em `vitest.config.mjs`)
- Husky 9 e lint-staged 17: hook de pre-commit que roda ESLint (`--fix`, sem warnings) e Prettier (`--write`) nos arquivos em stage
- Node v24

## Estrutura

- `app/page.js`: página "Em construção" (Server Component, busca o total na API; `revalidate = 60`)
- `app/confete.js`: Client Component com o confete (react-confetti carregado sob demanda)
- `app/layout.js`: layout raiz e título
- `app/globals.css`: estilos globais
- `eslint.config.mjs`: configuração do ESLint
- `.prettierrc` e `.prettierignore`: configuração do Prettier
- `.github/workflows/`: `lint.yml` (ESLint e Prettier) e `tests.yml` (`npm test`: build e Vitest), ambos nos pull requests
- `.husky/pre-commit`: roda `npx lint-staged` (os hooks são instalados pelo script `prepare` no `npm install`)
- `.lintstagedrc.json`: JS passa por `eslint --fix` e `prettier --write`; os demais arquivos, por `prettier --write --ignore-unknown`
- `vitest.config.mjs` e `tests/`: configuração e testes do Vitest
- `package.json`: scripts `dev`, `build`, `start`, `lint`, `format`, `format:check`, `test` e `test:watch`

## Comandos

- `npm run dev`: servidor de desenvolvimento em `http://localhost:3000` (no Codespaces, use a aba Portas)
- `npm run build`: build de produção
- `npm run start`: serve o build de produção
- `npm test`: faz o build (`npm run build`) e depois roda o Vitest uma vez
- `npm run test:watch`: Vitest em modo watch (não faz o build)
- `npm run lint`: roda o ESLint
- `npm run format`: formata os arquivos com o Prettier
- `npm run format:check`: verifica a formatação sem alterar os arquivos

## Repositório

- GitHub: `rafaeldgeo/clone-tabnews-ia`
- Branch principal: `main`
