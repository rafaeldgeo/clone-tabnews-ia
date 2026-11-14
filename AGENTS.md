# clone-tabnews-ia

## Sobre o projeto

Implementação do [TabNews](https://tabnews.com.br) (comunidade brasileira de tecnologia, com conteúdos e discussões) para o curso [curso.dev](https://curso.dev), utilizando agentes de IA.

Fonte: `README.md`. Não há planejamento, issues ou funcionalidades além disso registrados no repositório.

## Estado atual

O projeto está no começo. A página inicial é um aviso "Em construção": frase sobre a reconstrução do TabNews, total de publicações lido da API pública do TabNews e revalidado a cada 60 s via ISR (cabeçalho `x-pagination-total-rows` de `/api/v1/contents?strategy=new`), link para o site oficial e confete (react-confetti) ao carregar. Ainda não existe nada do TabNews em si (login, publicações, comentários, banco de dados).

## Stack

- Next.js 16.2.12 (App Router, JavaScript), com React e React DOM
- react-confetti (animação de confete)
- Node v24

## Estrutura

- `app/page.js`: página "Em construção" (Server Component, busca o total na API; `revalidate = 60`)
- `app/confete.js`: Client Component com o confete
- `app/layout.js`: layout raiz e título
- `app/globals.css`: estilos globais
- `package.json`: scripts `dev`, `build` e `start`

## Comandos

- `npm run dev`: servidor de desenvolvimento em `http://localhost:3000` (no Codespaces, use a aba Portas)
- `npm run build`: build de produção
- `npm run start`: serve o build de produção

## Repositório

- GitHub: `rafaeldgeo/clone-tabnews-ia`
- Branch principal: `main`
