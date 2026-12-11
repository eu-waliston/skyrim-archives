# Fontes, curadoria e política de conteúdo

## Fonte de referência

O UESP (Unofficial Elder Scrolls Pages) é uma referência comunitária central para a pesquisa do universo de The Elder Scrolls. O projeto deve registrar a URL específica da fonte consultada em cada registro, além da data de acesso e licença aplicável quando os dados forem adaptados.

Outras referências podem complementar o catálogo, mas não devem ser tratadas como autoridade automática. Divergências entre fontes devem ser anotadas para revisão editorial.

## Estados editoriais

- `draft`: registro importado ou criado, ainda sem revisão.
- `review`: conteúdo com descrição e fonte inicial, aguardando conferência.
- `verified`: conteúdo conferido na fonte do jogo e aprovado editorialmente.

O painel de cobertura mede a proporção de registros `verified` dentro do que já foi cadastrado. Ele não representa percentual de conclusão do jogo.

## Formato de importação

O arquivo deve conter um objeto com a propriedade `entries`. Cada item segue o schema compartilhado em `packages/shared/src/index.ts`.

Campos principais: `type`, `slug`, `name`, `namePt`, `summary`, `category`, `expansion`, `sources`, `relations`, `details` e, para localidades do atlas provisório, `coordinates`.

A importação é idempotente por `type + slug`: um registro existente é atualizado; um novo registro é inserido. Antes de aplicar, executar sempre a pré-validação.

## Cartografia

O atlas atual é uma representação esquemática para validar navegação, filtros e relações geográficas. As posições são aproximadas e não equivalem a coordenadas oficiais do mapa do jogo. A camada cartográfica precisa só deve ser incorporada depois de confirmar procedência, licença, atribuição e sistema de coordenadas.

## Direitos autorais

Descrições do projeto devem ser redigidas originalmente. Não copiar em massa textos de livros, diálogos, documentos, assets, mapas proprietários ou imagens de terceiros. Sempre respeitar a licença da fonte e manter atribuição quando exigida.
