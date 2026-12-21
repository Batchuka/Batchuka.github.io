# batchuka.github.io

Portfólio pessoal, em português e inglês, publicado no GitHub Pages em https://batchuka.github.io.

Feito com [Astro](https://astro.build), gerado como site estático. O deploy roda em [.github/workflows/deploy.yml](.github/workflows/deploy.yml) a cada push na `main`.

## Rodar localmente

Requer Node.js ≥ 22.23.4 (o Astro 7 recusa versões anteriores).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
npm run preview  # serve dist/ localmente
```

## Dados da Trajetória e do mapa de habilidades

A Trajetória (linha do tempo) e o mapa de habilidades leem dois JSON gerados a partir dos bancos de
[Batchuka.carreira](https://github.com/Batchuka/Batchuka.carreira) (`bancos/perfil.db` e `bancos/taxonomy.db`). Eles
levam o que ainda não foi confirmado, então ficam fora do git: sem eles, a seção correspondente não aparece, e é assim
no deploy.

Rode em `Batchuka.carreira`, com os dois repositórios lado a lado na mesma pasta (o destino padrão é
`../Batchuka.github.io/src/data/`):

```sh
python -m bancos exportar-linha-do-tempo                # src/data/linha-do-tempo.json
python -m bancos exportar-portfolio --incluir-propostas # src/data/skills-lightcast.json
```

Sem `--incluir-propostas`, o mapa leva só os níveis já confirmados; `--destino <arquivo>` grava em outro lugar. Rode
os dois juntos depois de mexer no `perfil.db`, para que partam da mesma base.

Com `npm run dev` isso é automático: o plugin [dev/bancos-local.mjs](dev/bancos-local.mjs) exporta os dois ao subir e
de novo sempre que o `perfil.db` ou o `taxonomy.db` muda (pela tela, pelo MCP ou por SQL), e recarrega a página. Ele
procura os bancos em `../Batchuka.carreira` (ou em `BANCOS_REPO`) e usa o `python` do PATH (ou `PYTHON`).

### Edição local do mapa de habilidades

Só no `npm run dev` (ADR 0004 de Batchuka.carreira), o mapa ganha uma barra "Edição local" e controles no cartão de
cada habilidade: aparecer ou não no mapa, a Nota da habilidade, o nível e a Nota de cada experiência, e as evidências
(links, fotos, vídeos do YouTube) com as habilidades que provam. Cada clique chama `python -m bancos editar`, que valida
e grava no `perfil.db` (com um backup por dia no Drive). O seletor **Página / Completo** mostra o mapa como vai ao ar
ou também com as habilidades escondidas. A barra lista as evidências que não provam nenhuma habilidade e as habilidades
do mapa sem evidência. No build nada disso existe.

As Notas são Markdown e chamam diagramas pelo nome, como `{{diagrama:plataforma}}`; os nomes estão em
[src/components/diagrams/index.ts](src/components/diagrams/index.ts), e um nome que não está lá quebra o build.

## Estrutura

| Caminho                    | O que é                                                       |
| -------------------------- | ------------------------------------------------------------- |
| `src/pages/index.astro`    | Página em português (raiz `/`)                                |
| `src/pages/en/index.astro` | Página em inglês (`/en/`)                                     |
| `src/layouts/Base.astro`   | Layout comum: `<head>`, navegação, seletor PT/EN              |
| `src/i18n/ui.ts`           | Textos curtos de interface nos dois idiomas e helpers de rota |
| `public/`                  | Arquivos servidos como estão (favicon, imagens, PDFs)         |
