# Modelo de domínio — SKYRIM ARCHIVES

## Princípio

O catálogo é um grafo de registros tipados. Cada registro possui `type + slug` como identidade editorial estável. Relações apontam para outro registro com a mesma chave composta.

## Domínios

- Mundo: Holds, localidades e atlas.
- Personagem: raças, habilidades, perks, arquétipos, personagens, seguidores, treinadores e comerciantes.
- Narrativa: missões, facções, lore, livros, civilizações e divindades.
- Gameplay: itens, magias, Shouts, alquimia, ingredientes, poções, encantamentos e fabricação.
- Exploração: criaturas, artefatos, colecionáveis, mapas do tesouro, Dragon Priests, santuários e flora.
- Jogador: builds e progresso por partida.

## Registros e revisão

Cada entrada contém fonte(s), expansão, estado editorial e relações. Estados possíveis:

- `draft`: esqueleto ou importação sem revisão.
- `review`: fonte registrada, ainda aguardando conferência.
- `verified`: conferido na edição indicada e aprovado editorialmente.

Os novos registros de seed começam em `review`. A cobertura de revisão é calculada sobre o conteúdo cadastrado. Não existe uma porcentagem automática de conclusão do universo do jogo sem um inventário de referência confiável.

## Perks e Build Planner

Um perk possui habilidade, nível mínimo da habilidade, efeito, rank, requisitos obrigatórios e alternativas de requisito. Os ranks são nós independentes porque consomem pontos individuais. O planejador usa o nível de personagem para estimar o orçamento de pontos e os níveis de habilidade para validar desbloqueios.

Árvores Werewolf e Vampire Lord são registradas separadamente das 18 habilidades comuns e identificadas como Dawnguard.

## Alquimia

Cada ingrediente deve ter quatro efeitos. A ferramenta encontra a interseção entre dois ou três conjuntos de efeitos. Ela não estima potência, duração ou valor de venda enquanto esses dados e fórmulas não estiverem curados por versão.

## Progresso do jogador

O tracker usa chaves `type:slug` no armazenamento local do navegador. Cada partida mantém sua própria lista de registros concluídos e pode ser exportada como JSON. A sincronização entre dispositivos exige autenticação e persistência remota, não incluídas nesta etapa.

## Cartografia

Coordenadas do atlas atual usam o sistema `schematic`. Nunca devem ser interpretadas como coordenadas reais do mapa de jogo. Dados geográficos exatos dependem de fonte, procedência e licença validadas.

## Importação

Formato:

```json
{
  "entries": [
    {
      "type": "ingredients",
      "slug": "blue-mountain-flower",
      "name": "Blue Mountain Flower",
      "namePt": "Flor-da-montanha-azul",
      "summary": "Ingrediente alquímico.",
      "category": "Alchemy Ingredient",
      "expansion": "base",
      "status": "review",
      "details": {
        "effects": [
          "Restore Health",
          "Fortify Conjuration",
          "Fortify Health",
          "Damage Magicka Regen"
        ]
      },
      "sources": [
        {
          "title": "UESP Skyrim Ingredients",
          "url": "https://en.uesp.net/wiki/Skyrim:Ingredients"
        }
      ],
      "relations": []
    }
  ]
}
```

A prévia valida o schema, duplicações dentro do lote e relações para as quais não existe destino no catálogo ou no próprio lote. Após a correção dos avisos, o importador faz upsert por categoria + slug.
