# Deploy SKYRIM ARCHIVES na Vercel

## Arquitetura

O projeto é publicado a partir da raiz do monorepo:

- Frontend Vite/React: build em `apps/web/dist`.
- API Express: Vercel Function em `api/[...path].ts`, servindo os endpoints `/api/*`.
- Rotas do React Router: rewrites explícitos para `index.html`.
- Dados: catálogo seed disponível mesmo sem MongoDB.

## Conexão com MongoDB

Sem `MONGODB_URI`, a API trabalha somente com o catálogo seed incluído no repositório. Isso mantém a navegação pública funcional, mas não habilita importações administrativas persistentes.

Para habilitar persistência, configure no projeto Vercel uma variável `MONGODB_URI` de um serviço MongoDB acessível externamente (por exemplo, MongoDB Atlas). Não use `localhost` em produção. Depois, execute o seed pelo ambiente apropriado para preencher o banco.

A variável `ADMIN_API_KEY` deve ser configurada com um segredo forte antes de habilitar operações administrativas. Não exponha esse valor em variáveis `VITE_*`.

## Verificações

O workflow valida:

```bash
npm install
npm run build
npm run typecheck:vercel
npm test
```

O frontend usa caminhos relativos para a API em produção; em desenvolvimento, continua usando `http://localhost:3333` como fallback.
