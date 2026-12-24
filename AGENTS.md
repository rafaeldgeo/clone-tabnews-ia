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

Existe a rota `GET /api/v1/status`, que retorna a data/hora atual e, do Postgres, a versão, o máximo de conexões e as conexões abertas. Ainda não existe nada do TabNews em si (login, publicações, comentários); o banco só é usado por essa rota.

## Ambientes

- **Desenvolvimento (máquina local)**: o Next.js fala com o Postgres do Docker (`compose.yaml`), sem SSL.
- **Preview e produção (Vercel)**: a Vercel hospeda o servidor e o Neon (Postgres) hospeda o banco. O Preview é o ambiente intermediário, mais parecido com a produção, para testar antes de publicar. As variáveis de cada ambiente são cadastradas no projeto da Vercel (o `.env.development` não vai para lá).
- **O código é o mesmo em todos os ambientes**; só o valor das variáveis muda. `infra/database.js` usa `DATABASE_URL` quando existir (é o formato que o Neon fornece) e, se não, as variáveis separadas `POSTGRES_*`. O SSL é ligado para qualquer host que não seja local (`localhost`, `127.0.0.1`, `::1`), porque o Neon exige e o Docker não tem.
- Por isso o ambiente local deve seguir a mesma lógica dos remotos (ler a conexão de variáveis de ambiente), mas ele não conhece os bancos remotos: o `.env.development` aponta para o Docker.
- Nada no código pode depender de variáveis que só existem localmente: a rota de status conta as conexões com `current_database()`, e não com `POSTGRES_DB`.

## Regras

- **Toda rota precisa de um teste E2E**: o teste sobe o servidor de verdade (`next start`) e acessa a rota por HTTP, usando o banco Postgres real. Nada de mocks do banco nem de chamar o handler direto. Ao criar ou alterar uma rota, crie ou atualize o teste em `tests/`.
- **Seguir o GitHub flow**: toda mudança parte da `main` atualizada (`git checkout main` e `git pull --ff-only origin main`), em uma branch nova, e chega à `main` por pull request. Nada de commit direto na `main`.
- **Depois do merge, apagar a branch local e a remota**: volte para a `main`, atualize-a e apague a branch (`git branch -d <branch>` e `git push origin --delete <branch>`, ou `gh pr merge --delete-branch`).

## Stack

- Next.js 16.2.12 (App Router, JavaScript), com React e React DOM
- react-confetti (animação de confete)
- ESLint (`eslint-config-next/core-web-vitals`, flat config) e Prettier (padrões, integrado via `eslint-config-prettier`)
- Vitest (testes em `tests/`, config em `vitest.config.mjs`) e `@vitest/eslint-plugin` (regras do Vitest no ESLint, só em `tests/`)
- Husky 9 e lint-staged 17: hook de pre-commit que roda ESLint (`--fix`, sem warnings) e Prettier (`--write`) nos arquivos em stage
- Postgres 19.0 em Docker (`compose.yaml`), acessado com `pg` (`infra/database.js`)
- Node 26 (fixado em `engines` do `package.json`; `.nvmrc` e o CI leem essa versão)

## Estrutura

- `app/page.js`: página "Em construção" (Server Component, busca o total na API; `revalidate = 60`)
- `app/confete.js`: Client Component com o confete (react-confetti carregado sob demanda)
- `app/api/v1/status/route.js`: rota `GET /api/v1/status` (sempre dinâmica)
- `infra/database.js`: `query()`, que abre a conexão com o Postgres (por `DATABASE_URL` ou `POSTGRES_*`, com SSL fora do local), executa e fecha
- `compose.yaml`: Postgres 19.0 local na porta 5433 do host (a 5432 costuma estar com o Postgres 16 nativo do WSL), `restart: unless-stopped`, volume `postgres_data`
- `.env.development`: credenciais do banco local, `POSTGRES_*` e `DATABASE_URL` (fora do git); `.env.example` é o modelo
- `app/layout.js`: layout raiz e título
- `app/globals.css`: estilos globais
- `eslint.config.mjs`: configuração do ESLint
- `.prettierrc` e `.prettierignore`: configuração do Prettier
- `.github/workflows/`: `lint.yml` (ESLint e Prettier) e `tests.yml` (`npm test`: build e Vitest, com um serviço Postgres 19.0), ambos nos pull requests
- `.husky/pre-commit`: roda `npx lint-staged` (os hooks são instalados pelo script `prepare` no `npm install`)
- `.lintstagedrc.json`: JS passa por `eslint --fix` e `prettier --write`; os demais arquivos, por `prettier --write --ignore-unknown`
- `vitest.config.mjs` e `tests/`: configuração e testes do Vitest
- `package.json`: scripts `dev`, `build`, `start`, `lint`, `format`, `format:check`, `test` e `test:watch`

## Comandos

- `docker compose up -d`: sobe o Postgres local (precisa estar no ar para `npm test` e `npm run dev`)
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
