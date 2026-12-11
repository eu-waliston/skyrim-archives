# SKYRIM ARCHIVES

Enciclopédia independente de fãs dedicada a **The Elder Scrolls V: Skyrim**. O recorte principal é Skyrim Special Edition + Dawnguard, Hearthfire e Dragonborn. Conteúdos de Creation Club/Anniversary Edition são mantidos fora do escopo principal até que exista uma decisão editorial própria.

## Stack

- Monorepo com npm workspaces
- Frontend: React, Vite, TypeScript, React Router e CSS
- API: Node.js, Express, TypeScript, Mongoose e Zod
- Banco de dados: MongoDB
- Infra local: Docker Compose
- Persistência de ferramentas pessoais: localStorage com exportação de backup

## Configuração

Requisitos: Node.js 22+, npm 10+ e Docker Engine + Docker Compose.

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
Atlas: http://localhost:5173/atlas  
Build Planner: http://localhost:5173/build-planner  
Laboratório de Alquimia: http://localhost:5173/laboratorio/alquimia  
Jornada: http://localhost:5173/jornada  
Grafo: http://localhost:5173/grafo  
Curadoria: http://localhost:5173/curadoria

Configure `ADMIN_API_KEY` em `apps/api/.env` para liberar operações administrativas. Sem essa chave, importações e pré-validações ficam desativadas.

## Scripts

```bash
npm run dev       # shared + frontend + API
npm run build     # build completo de todos os workspaces
npm run typecheck # checagem TypeScript
npm test          # testes de integridade do catálogo
npm run db:up     # inicia MongoDB
npm run db:down   # encerra MongoDB
npm run db:seed   # importa registros iniciais sem sobrescrever documentos existentes
```

## Módulos e ferramentas

### Base enciclopédica

Raças, habilidades, perks, arquétipos, Holds, localidades, personagens, facções, missões, livros, criaturas, itens, magias, Shouts, divindades, lore, artefatos e colecionáveis.

### Ferramentas de jogador

- **Build Planner:** raça, nível, níveis de habilidade, orçamento de perks, requisitos e pré-requisitos; permite salvar e exportar builds localmente.
- **Laboratório de Alquimia:** seleciona dois ou três ingredientes e calcula efeitos compartilhados a partir dos quatro efeitos catalogados por ingrediente.
- **Minha Jornada:** marca missões, locais, livros, artefatos, Shouts, conquistas, Dragon Priests e mapas do tesouro por partida; os dados ficam no navegador e podem ser exportados.
- **Grafo de conhecimento:** rede de relações explícitas entre personagens, localidades, missões, facções, livros e outras categorias.
- **Atlas:** diagrama de navegação com filtros por região, categoria e expansão. As posições são esquemáticas, não georreferenciadas.

### Catálogos adicionais

Perks, ingredientes, poções, encantamentos, fabricação, seguidores, treinadores, comerciantes, poderes, conquistas, mapas do tesouro, Dragon Priests, santuários, flora, pesca e civilizações.

A categoria de pesca está preparada no schema, mas não recebe conteúdo neste recorte inicial para evitar misturar conteúdos de Creation Club/Anniversary Edition sem curadoria específica.

## Endpoints

```
GET  /api/health
GET  /api/catalog/types
GET  /api/catalog/graph
GET  /api/catalog/:type
GET  /api/catalog/:type/:slug
GET  /api/admin/coverage
GET  /api/admin/integrity
POST /api/admin/import/preview
POST /api/admin/import
```

Rotas de importação exigem o header `x-admin-key`. O corpo esperado é `{ "entries": [...] }`, validado por Zod em `packages/shared`. A prévia informa duplicações e relações sem destino. A importação usa upsert idempotente por `type + slug`.

## Estrutura

```
apps/
  web/
    src/features/
      builds/       # Build Planner
      alchemy/      # Laboratório
      player/       # Jornada e armazenamento local
      graph/        # Grafo de conhecimento
      atlas/        # Atlas e filtros
      admin/        # Curadoria e importação
  api/
    src/modules/
      catalog/      # Catálogos e seeds por domínio
      admin/        # Cobertura, integridade e importação
packages/
  shared/           # schemas, tipos e rótulos compartilhados
docs/
  PROJECT_SCOPE.md
  SOURCES_AND_CONTENT_POLICY.md
  DOMAIN_MODEL.md
```

## Integridade e qualidade

O painel separa revisão editorial de volume cadastrado. O endpoint `/api/admin/integrity` verifica relações que apontam para registros inexistentes e a presença de fontes. O workflow executa o build e testes de integridade dos dados.

## Limites da cobertura atual

Os registros commitados são um **lote inicial estruturado**, não uma afirmação de que todo NPC, perk, livro, missão, ingrediente, equipamento, mapa ou célula do jogo já está catalogado. O Build Planner e o Laboratório de Alquimia já funcionam com os registros disponíveis, mas exibem apenas o conjunto atual. O tracker mede o progresso dos registros que existem no catálogo, não a conclusão absoluta do jogo.

O mapa atual é um diagrama esquemático. A cartografia precisa depende de uma fonte geográfica completa e de licença compatível.

## Princípios editoriais e legais

- Preservar nomes originais em inglês e apresentar nomes/descrições em português brasileiro.
- Registrar expansão, fonte e estado de revisão.
- Distinguir conteúdo canônico, interpretação de lore e conteúdo de fãs.
- Redigir resumos originais; não reproduzir integralmente livros ou diálogos protegidos.
- Respeitar licenças e atribuições das fontes.
- SKYRIM ARCHIVES é independente e não afiliado à Bethesda ou ZeniMax.
