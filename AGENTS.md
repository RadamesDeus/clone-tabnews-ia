# clone-tabnews-ia

Repositório: https://github.com/RadamesDeus/clone-tabnews-ia (branch `main`)

## Stack

- Next.js 16.2.12 (App Router), React 19, TypeScript
- CSS global simples, sem Tailwind
- Gerenciador de pacotes: npm
- Qualidade: ESLint 9 (flat config, `eslint-config-next`) e Prettier (padrões, sem opções extras)

## Comandos

- `npm run dev` — desenvolvimento em http://localhost:3000
- `npm run build` / `npm start` — produção
- `npm run lint` — ESLint (`eslint .`; o `next lint` não existe mais no Next 16)
- `npm run format` / `npm run format:check` — Prettier

## Notas de arquitetura

- A home (`app/page.tsx`) é estática com `revalidate = 60` (ISR) e busca o total de conteúdos na API do TabNews, com timeout de 3s. Não usar `force-dynamic`/`no-store` nela.
- `react-confetti` é carregado com `next/dynamic` (`ssr: false`) em `app/confetti.tsx`, fora do bundle inicial.
- `next-env.d.ts` é gerado pelo Next e fica no `.gitignore`.
- `.agents/` guarda a skill `vercel-react-best-practices` (terceiros); o Prettier a ignora.

## Preferências do usuário

- Idioma: português (Brasil).
- Gosta de soluções o mais simples possível, com o mínimo de código necessário.
- Commits só quando pedido.
