# CLAUDE.md

@AGENTS.md

## O projeto

Portfólio pessoal do Batchuka (usuário GitHub `Batchuka`), servido em https://batchuka.github.io. O objetivo é mostrar habilidades e projetos de forma mais organizada e livre do que um perfil do GitHub ou do LinkedIn.

A referência visual foi o site https://gabrielgreco.com: tipografia serifada grande no herói, barra lateral fixa com seções numeradas, uma faixa de números com contexto, um mascote animado e o seletor EN/PT no canto. Serve como inspiração de estrutura e tom, não para copiar: o visual e os textos precisam ser próprios.

## Decisões já tomadas

- **Hospedagem:** GitHub Pages, site de usuário (repositório `Batchuka/Batchuka.github.io`), sem domínio próprio por enquanto.
- **Stack:** Astro 7, saída estática. Sem backend: qualquer coisa interativa roda no navegador. Se um dia precisar de servidor, ele fica num serviço separado (Cloudflare Workers, Vercel) chamado pelo site.
- **Idiomas:** PT é o padrão, na raiz `/`; EN fica em `/en/` (`i18n` em `astro.config.mjs`, `prefixDefaultLocale: false`). Toda página existe nos dois idiomas, com o mesmo caminho depois do prefixo, para o seletor PT/EN funcionar (`translatePath` em `src/i18n/ui.ts`).
- **Deploy:** GitHub Actions (`withastro/action@v6` + `actions/deploy-pages@v5`) a cada push na `main`.

## Estado atual (2026-11-07)

- Página inicial com conteúdo real, publicada em 2026-11-07. Segue a estrutura do gabrielgreco (barra lateral numerada, herói serifado, faixa de números, cartões, chips), com textos e cores próprios. O usuário quer primeiro uma versão parecida e só depois mudar a estética. Ainda não há mascote, e a seção "Skills" do gabrielgreco ficou de fora porque exige backend.
- Seções: 01 Experiência (WM Trading, Simple Hubi, ArcelorMittal), 02 Formação (Ifes, duas ICs, técnico, eventos e os projetos da graduação), 03 Atualmente (os passos do laboratório, numerados: tep-plant, do Fortran para o Rust; monjolo; a IHM; e a pesquisa gajeiro, com a supervisão por Kubernetes e o artigo submetido ao IEEE ICIT 2027), 04 Perfil (só um item da barra lateral, que abre a aba do perfil), 05 Contato. As seções Ferramentas, Serviços e Projetos foram retiradas em 2026-11-09: os projetos aparecem ao longo da página (destaques da experiência, formação e Atualmente).
- Fontes do conteúdo: os PDFs que o usuário colou no chat em 2026-11-07 (trajetória na WM, dois CVs e duas cartas), os certificados em `J:\Meu Drive\formação\` e simplehubi.com. O Lattes (bloqueado por captcha) e o LinkedIn (exige login) não puderam ser lidos.
- A frase da Apresentação, escolhida pelo usuário em 2026-12-20, é "Desenvolvo sistemas de automação, backends orientados a eventos e supervisão de processos industriais." (em `src/data/home.ts`). A anterior ("Gosto de problema difícil. Os fáceis, eu automatizo.") foi achada chamativa e pretensiosa: o tom é profissional, sem pose. O marca-texto "Sim, este site foi feito com a ajuda de IA" saiu a pedido dele. A idade ao lado do nome sai de `site.birth` (mês e ano), calculada a cada build.

## Decisões de conteúdo do usuário

- Posicionamento: ele é engenheiro de software **e** engenheiro de controle e automação, com o mesmo peso. O site fala dele, não de uma área.
- Mote do site: ele é um projetista que entende o problema a fundo, junta conceitos de mundos diferentes e resolve de vez, com elegância (e automatiza para não fazer de novo). Cada experiência e projeto deve mostrar isso com um exemplo concreto, com humildade e sem pose.
- Pode publicar: e-mail, LinkedIn, Lattes, nomes de clientes (BYD, Vibra) e tudo o que está nos CVs. Ficam de fora: telefone, nomes de empresas que só estiveram em negociação e qualquer crítica à WM; sobre o fim do projeto de varejo, dizer apenas que ele mudou de rumo e virou a Simple Hubi. Este arquivo também é público, então não registrar aqui o que não pode ir para o site.
- Formação: não dizer que a graduação "vai ser concluída" nem dar detalhes sobre isso. Ele é engenheiro, e o resto é burocracia.
- PyTRobot é o `Batchuka/rpa-stateMachine-framework`, e a CLI é o `Batchuka/rpa-stateMachine-cli`.

## Onde fica cada coisa

- `src/data/site.ts`: nome, cargo, local e links (link vazio não aparece).
- `src/data/home.ts`: todo o texto da página inicial, em PT e EN, agrupado por seção.
- `src/components/Hero.astro`: a abertura, item 01 "Sobre" do menu. Não tem título de seção: o usuário achou "Apresentação" sem sentido e o nome em letra grande, exagerado (2026-12-20). O h1 é o nome e a idade, em letra pequena, com o cargo embaixo ("Engenheiro de Controle e Automação", em `site.role`; o lado de software está no número "+5 anos sendo engenheiro de software na WM Trading"); a frase é o título do bloco. O cargo aparece só ali: saiu da barra lateral para não repetir. O bloco acompanha a largura disponível (container query): largo, os números ficam à direita do texto; senão, embaixo. Os números são duas colunas de cards em `stats.columns` (2026-12-20), sem título de grupo: à esquerda o que ele fez (+5 anos, +4.500 h/ano, +200 clientes, +10 projetos, 7 desenvolvedores liderados), à direita o perfil (Multidisciplinar, Arquiteto, Especialista, Metódico, Pesquisador; os do perfil levam ao teste certo por `#profile-pi`/`-p16`/`-b5`). O "+10 projetos" vem da contagem dos projetos da WM no site (uns 12, fora o BPMS, em que ele só ajudou) e do resumo "mais de 10 projetos críticos"; "7 desenvolvedores" vem do feito 5 do `perfil.db` (sete pessoas passaram pela squad). O "5.000 processos de importação por dia" saiu: era capacidade projetada, não garantida, e ele não tem como demonstrar. Não pôr número que ele não consiga provar.
- `src/data/sections.ts`: a ordem das seções. A barra de navegação e os rótulos ("03 / ...") numeram por ela, então o rótulo de cada seção leva só o nome, sem número. O mapa e a linha do tempo entram na conta só quando os JSONs deles existem. `ocultas` esconde seções sem apagar o código nem o texto: desde 2026-12-20 Experiência, Formação e Atualmente estão ocultas, a pedido do usuário, para ver só Habilidades, Trajetória, Perfil e Contato. Os números da abertura que apontam para uma seção oculta (campo `section`) perdem o link.
- `src/components/SectionHead.astro`: o cabeçalho comum. Nas seções com citação (e na Trajetória, sem `title`), o nome da seção é o título grande e a citação fica embaixo, pequena e em itálico. Escala dos títulos: seção até 5,4rem, bloco (empresa, formação, passo) até 2,5rem, cartão dentro do bloco até 1,6rem; o leitor precisa ver o que está contido no quê.
- `src/data/supervision.ts`: texto da seção Atualmente (os passos e a pesquisa). O PDF do artigo fica em `public/papers/` e é a versão submetida (`gajeiro-research/paper-ieee/main.pdf`); se o artigo for aceito, trocar pela versão final com o aviso de copyright do IEEE.
- `src/components/SkillsMap.astro` (com `Radar.astro` e `src/lib/treemap.ts`): o mapa de habilidades, uma seção própria logo depois da Apresentação (até 2026-12-20 ficava dentro da abertura). Radar das categorias da Lightcast (altura = subcategorias cobertas), treemap das subcategorias (peso do nível 1/2/4/8/16), lista de habilidades. Os dados vêm de `src/data/skills-lightcast.json`, gerado por `python -m bancos exportar-portfolio` em Batchuka.carreira; o arquivo fica fora do git até os níveis serem confirmados, e sem ele o mapa e o item do menu não aparecem.
- `src/data/events.ts`: eventos da seção de formação e os idiomas, que aparecem abaixo dos números do herói.
- `src/data/profile.ts` e `src/components/Profile.astro`: o perfil de personalidade, uma seção da página (até 2026-12-20 era uma aba presa à borda direita), com uma subaba por teste (Predictive Index, 16Personalities, Big Five Aspects). `#profile` leva à seção, e `#profile-p16` / `#profile-b5` já abrem no teste. Os gráficos são redesenhados a partir dos números dos relatórios e os textos são resumo próprio; cada teste tem link para o site oficial. Não entram datas nem onde o teste foi feito, nem o guia de relacionamento do PI (fala de outra pessoa).
- `src/content/<experience|projects|education>/<pt|en>/<nome>.md`: um arquivo por item e por idioma; o schema está em `src/content.config.ts`. `order` define a posição e `draft: true` esconde o item. Não há mais seção de projetos: a coleção `projects` (com `group` `product`, `lab` ou `other`) só alimenta os subprodutos de uma formação, listados pelo nome do arquivo no campo `projects` da entrada de education (a graduação lista modbus-pyramid, pid-robot, stm32-rtos e arm-verilog; monjolo e gajeiro ficam em Atualmente). Há um modelo de experiência em `src/content/experience/*/modelo.md`. Nos resumos, destaques e notas das experiências, `[texto](href)` vira link (`src/utils/inline.ts`); cada experiência tem o id do arquivo (`#simple-hubi`) e cada destaque, o id com o número (`#wm-trading-3`). Um item de destaque pode ser texto simples ou `{ gain, icon, text }`: o ganho aparece à esquerda, com ícone (`person`, `clock`, `unlock`, `bot`, `deploy`, `standard`, `doc`, `bell`, `spark`, `bolt`, `plug`, `mail`, `shield`), e o texto deve caber em duas linhas.
- `src/components/`: um componente por seção (`Hero`, `Experience`, `Projects`, `Research`, `Supervision`, `Contact`, `Profile`), mais `Sidebar`, `LangSwitch`, `SectionHead` e `Home`, que junta as seções. As páginas `src/pages/index.astro` e `src/pages/en/index.astro` só envolvem `Home` no `Base`.
- Navegação (desde 2026-12-20): `Sidebar.astro` virou uma barra horizontal presa ao topo, a pedido do usuário, com a marca, as seções e o seletor PT/EN (`LangSwitch`, que deixou de flutuar no canto). O conteúdo fica centralizado, sem margem para a antiga barra lateral; local e cidadania foram para a abertura. Em tela estreita, as seções vão para uma segunda linha que rola na horizontal. O nome do arquivo ficou `Sidebar` para não mexer nos imports.
- Fotos e vídeos: `public/photos/<empresa>-<assunto>.webp|.mp4`, listados no campo `photos` das entradas de experiência e de formação e renderizados por `src/components/Gallery.astro`. Os originais ficam em `J:\Meu Drive\vagas\fotos\`. Antes de qualquer foto entrar no repositório (que é público), ela precisa ser girada pelo EXIF, reduzida (no máximo 1400 px) e regravada **sem metadados**: duas fotos da ArcelorMittal tinham GPS. O `sharp` não está instalado, então o Astro não otimiza imagens; o tratamento é feito antes, com Pillow, e os vídeos com ffmpeg (`-an -map_metadata -1`).
- Vídeo do YouTube: campo `video` das entradas de formação (`youtube` com o id, `title`, `poster` local em `public/photos/`, `duration`, `caption`), renderizado por `src/components/YouTube.astro`. A página mostra só a capa; o player (youtube-nocookie) carrega no clique. A defesa do TCC está em https://youtu.be/gRJCXFoU3RM.
- Logos das empresas: `public/logos/`, no campo `logo` das experiências (sem ele, aparece o quadrado com `mark`). O quadrado é pequeno, então entra só o símbolo, sem o nome: o PNG da ArcelorMittal foi recortado no arco, e o SVG da Simple Hubi perdeu os paths do texto e teve o `viewBox` recortado no "S". Também ficam lá os ícones do Green Cinnamon Labs (no cartão do herói), do monjolo e do gajeiro (nos passos de Atualmente), baixados dos repositórios e regravados sem metadados.
- `src/styles/global.css`: tokens de cor, fonte e medida em `:root`, mais a base tipográfica e o esqueleto da página. O CSS de cada seção fica no próprio componente.
- Fontes: Newsreader (títulos), Source Sans 3 (texto) e JetBrains Mono (rótulos), carregadas do Google Fonts em `Base.astro`.
- Armadilha do CSS com escopo do Astro: ele adiciona um atributo a cada seletor, o que muda a especificidade. Uma regra `li + li` vence `li:nth-child(3)`; para sobrescrever, repita a forma (`li + li:nth-child(3)`).
- Armadilha do servidor de desenvolvimento: se o schema de uma coleção muda antes de os arquivos se adequarem, ele guarda a coleção como vazia (no log: `The collection "projects" does not exist or is empty`) e não se recupera sozinho. Resolve com `astro dev stop` e `astro dev --background`.
- O repositório é **público** e o site está no ar desde 2026-11-07 (Pages com `build_type=workflow`). Cada push na `main` publica; não subir nada que não deva ficar visível. Contexto: a conta é gratuita e o GitHub recusa o Pages em repositório privado (HTTP 422), por isso o repositório não pode voltar a ser privado sem derrubar o site. A API também recusa desligar o Pages deste repositório (`DELETE /pages` dá HTTP 422, "not allowed"), por ser um site de usuário.
- Node local: 22.23.4, o mínimo do Astro 7, instalado pelo winget como `OpenJS.NodeJS.22` (atualizar com `winget upgrade OpenJS.NodeJS.22`). `npm run dev` e `npm run build` rodam normalmente.

## Próximos passos

1. O usuário revisa os textos no localhost.
2. Depois, mudar a estética para uma identidade própria (paleta, fontes, talvez um mascote), partindo dos tokens em `src/styles/global.css`.
3. Projetos: o laboratório Tennessee Eastman (pasta local `C:\Projetos\tep\`) está todo público na organização `Green-Cinnamon-Labs` (conferido em 2026-11-07). Antes de linkar qualquer outro repositório, confirmar se ele é público.

## Convenções

- Conversar com o usuário em português.
- Arquivos `.md`: um parágrafo por linha (o editor quebra a linha visualmente); não quebrar manualmente.
- Comentários em código: `/* */` ou `/** */`, nunca `//`; até 100 colunas por linha.
- Ao falar do laboratório TEP, não usar "digital twin" nem "CPS"/"TEP CPS Lab": dizer "planta simulada" / "o laboratório".
- Não fazer commit nem push sem o usuário pedir.
