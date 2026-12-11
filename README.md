# SKYRIM ARCHIVES

Enciclopédia independente de fãs dedicada a **The Elder Scrolls V: Skyrim**. O escopo inicial contempla Skyrim Special Edition e as três expansões oficiais: Dawnguard, Hearthfire e Dragonborn. Conteúdos adicionais e Creation Club ficam fora deste primeiro recorte.

## Stack

- Monorepo npm workspaces
- Frontend: React, Vite, TypeScript, React Router e CSS
- API: Node.js, Express, TypeScript, Mongoose e Zod
- Banco: MongoDB
- Infra local: Docker Compose

## Requisitos

- Node.js 22 LTS ou superior
- npm 10+
- Docker Engine + Docker Compose (opcional, recomendado para MongoDB)

## Configuração

```bash
cp .env.example apps/api/.env
npm install
npm run db:up
npm run dev
```

Frontend: http://localhost:5173  
API: http://localhost:3333  
Health check: http://localhost:3333/api/health  
Catálogo inicial de raças: http://localhost:3333/api/races

Se preferir executar o MongoDB fora do Docker, ajuste `MONGODB_URI` em `apps/api/.env`.

## Scripts

```bash
npm run dev       # frontend + API
npm run build     # build de todos os workspaces
npm run typecheck # checagem TypeScript
npm run db:up     # inicia MongoDB
npm run db:down   # encerra MongoDB
```

## Primeiro marco entregue

- Monorepo organizado por aplicações e pacote compartilhado.
- Frontend com layout editorial inicial e navegação.
- Página inicial com módulos previstos e status de desenvolvimento.
- API Express com health check.
- MongoDB/Mongoose com conexão configurável.
- Endpoint de raças com dados iniciais de referência.
- Schemas compartilhados validados com Zod.

## Estrutura

```text
apps/
  web/       React + Vite
  api/       Express + MongoDB
packages/
  shared/    contratos e validações compartilhadas
docs/        decisões e escopo
```

## Princípios de conteúdo

- Nomes originais em inglês preservados junto de descrições em português.
- Cada registro deverá apontar sua origem e edição/DLC.
- Separar fatos do jogo, interpretação de lore e conteúdo criado por fãs.
- Não republicar integralmente textos protegidos de livros do jogo.
- O projeto não é afiliado, patrocinado ou endossado pela Bethesda ou ZeniMax.

## Próximos marcos

1. Catálogo completo de raças, habilidades e arquétipos.
2. Módulo de localidades e atlas interativo.
3. Personagens, facções e missões.
4. Biblioteca, bestiário, itens e mitologia.
5. Importação, curadoria e painel de cobertura do conteúdo.
