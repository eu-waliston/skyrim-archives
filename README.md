# SKYRIM ARCHIVES

Enciclopédia independente de fãs dedicada a **The Elder Scrolls V: Skyrim**. O recorte de conteúdo é Skyrim Special Edition + Dawnguard, Hearthfire e Dragonborn. O conteúdo de Creation Club/Anniversary Edition fica fora desta versão do catálogo.

## Stack

- Monorepo com npm workspaces
- Frontend: React, Vite, TypeScript, React Router e CSS
- API: Node.js, Express, TypeScript, Mongoose e Zod
- Banco de dados: MongoDB
- Infra local: Docker Compose

## Requisitos

- Node.js 22 LTS ou superior
- npm 10+
- Docker Engine + Docker Compose (recomendado para MongoDB)

## Configuração

```bash
cp .env.example apps/api/.env
npm install
npm run db:up
npm run db:seed
npm run dev
```

Frontend: http://localhost:5173  
API: http://localhost:3333  
Health check: http://localhost:3333/api/health  
Catálogo: http://localhost:3333/api/catalog/races  
Atlas: http://localhost:5173/atlas  
Curadoria: http://localhost:5173/curadoria

Configure `ADMIN_API_KEY` em `apps/api/.env` para liberar a importação administrativa. Sem essa chave, as rotas de gravação ficam desativadas.

## Scripts

```bash
npm run dev       # build shared + frontend e API
npm run build     # build de todos os workspaces
npm run typecheck # checagem TypeScript
npm run db:up     # inicia MongoDB
npm run db:down   # encerra MongoDB
npm run db:seed   # importa o catálogo inicial sem sobrescrever registros existentes
```

## Módulos implementados nesta etapa

- Raças jogáveis: 10 registros com bônus e características iniciais.
- Habilidades: 18 registros agrupados em combate, furtividade e magia.
- Arquétipos de personagem: construções sugeridas, sem tratar arquétipos como classes fixas do jogo.
- Geografia: nove Holds e localidades de Skyrim, além de pontos selecionados de Solstheim e outras áreas.
- Personagens, facções e missões: catálogo inicial de entidades e linhas narrativas.
- Biblioteca, bestiário, itens, magias, Shouts, divindades, lore, artefatos e colecionáveis.
- Atlas interativo esquemático com filtros e fichas de localidade.
- Pesquisa, páginas de detalhes e relações entre registros.
- API genérica de catálogo com filtros por termo, região, categoria, expansão e estado editorial.
- Pipeline de importação JSON com pré-validação e autenticação por chave administrativa.
- Painel de cobertura e estado de curadoria.

## Endpoints

```
GET  /api/catalog/types
GET  /api/catalog/:type
GET  /api/catalog/:type/:slug
GET  /api/admin/coverage
POST /api/admin/import/preview
POST /api/admin/import
```

As rotas de importação exigem o header `x-admin-key`. O corpo esperado é `{ "entries": [...] }`, validado pelo schema compartilhado em `packages/shared`.

## Estrutura

```
apps/
  web/       React + Vite
  api/       Express + MongoDB
packages/
  shared/    schemas, tipos e rótulos compartilhados
docs/        escopo, fontes e política editorial
```

## Qualidade e limites do catálogo

Os registros versionados no repositório são uma **base curada inicial**, não uma afirmação de que todo objeto, NPC, livro, perk, missão, célula ou localização do jogo já foi catalogado. O painel mede a revisão dos registros existentes; não estima automaticamente a completude absoluta do jogo. A expansão do catálogo deve acontecer por importação auditável, conferência e revisão.

## Princípios editoriais e legais

- Preservar os nomes originais em inglês e apresentar títulos em português quando houver tradução.
- Registrar a edição/DLC, fonte e estado de revisão.
- Distinguir fatos do jogo, interpretação de lore e conteúdo feito por fãs.
- Não reproduzir integralmente textos protegidos dos livros do jogo.
- Dar atribuição e respeitar licenças das fontes adaptadas.
- SKYRIM ARCHIVES é um projeto independente de fãs, sem afiliação, patrocínio ou endosso da Bethesda ou ZeniMax.
