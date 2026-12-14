# Site institucional SBA Advogados — `souzabarrosaraujo.adv.br`

Site estático publicado por **GitHub Pages** a partir da branch `main` deste repositório
(`advmateusbarros/advmateusbarros.github.io`). Não há build, bundler nem dependências: o que
está no repositório é exatamente o que vai ao ar, cerca de **1 minuto** depois do commit. O
domínio vem do arquivo `CNAME`.

> Este arquivo fica dentro de um site público. Não escreva aqui token, chave, senha nem
> dado de cliente.

Visão integrada dos dois projetos: `..\CLAUDE.md`.
Sistema que publica neste repositório: `..\9.9- Download código-fonte-advogapro\`.

## ⚠️ O GitHub é a fonte oficial — sincronize antes de tudo

A **Central de Publicações** do Sistema de Gestão Jurídica faz **commits diretos no
repositório remoto**, pela API do GitHub, sem passar por esta cópia local. Também o faz o
módulo de **SEO e Analytics** (instalar rastreador, corrigir sitemap). Por isso a cópia local
**fica atrasada sem aviso** e pode estar atrasada agora.

**Antes de abrir, editar, auditar ou testar qualquer coisa deste site:**

```powershell
cd "C:\CÓDIGO SISTEMA SBA\advmateusbarros.github.io-main"; git fetch origin; git status -sb
```

```powershell
cd "C:\CÓDIGO SISTEMA SBA\advmateusbarros.github.io-main"; git pull --ff-only origin main
```

A branch `main` deste repositório rastreia `origin/main` (configurado em 07/12/2026). Sem
esse rastreamento, `git status` **não** avisa "behind" — foi assim que esta cópia ficou 2
commits atrás sem ninguém ver. Para conferir se continua valendo:

```powershell
cd "C:\CÓDIGO SISTEMA SBA\advmateusbarros.github.io-main"; git rev-parse --abbrev-ref main@{upstream}
```

Se responder "no upstream configured", refaça:

```powershell
cd "C:\CÓDIGO SISTEMA SBA\advmateusbarros.github.io-main"; git branch --set-upstream-to=origin/main main
```

Contagem explícita, que funciona com ou sem rastreamento (esquerda = local, direita = remoto):

```powershell
cd "C:\CÓDIGO SISTEMA SBA\advmateusbarros.github.io-main"; git fetch origin; git rev-list --left-right --count main...origin/main
```

### O que fazer em cada resultado

| `git status -sb` diz | Significa | O que fazer |
|---|---|---|
| `## main...origin/main` sem setas, nada listado | sincronizado e limpo | pode trabalhar |
| `behind N` | a Central publicou | `git pull --ff-only origin main` |
| `ahead N` | há commit local não enviado | revisar e `git push origin main` (nunca `--force`) |
| `ahead` **e** `behind` | divergiu | **pare**; `git pull --rebase` só depois de conferir commit por commit, ou peça orientação |
| arquivos com ` M` / `??` | alteração local não commitada | ver abaixo |

### Com alteração local pendente

Nunca descarte. Faça backup e guarde antes de sincronizar:

```powershell
cd "C:\CÓDIGO SISTEMA SBA\advmateusbarros.github.io-main"; git stash push -u -m "backup pre-sync $(Get-Date -Format yyyy-MM-dd-HHmm)"
```

```powershell
cd "C:\CÓDIGO SISTEMA SBA\advmateusbarros.github.io-main"; git pull --ff-only origin main; git stash list
```

Depois compare: se o remoto já traz a mesma alteração (caso comum — a Central publicou o que
estava pendente aqui), o `stash` fica só como backup. Se a alteração era de verdade sua,
`git stash pop` e resolva os conflitos à mão. **Só apague o `stash` quando tiver certeza de
que nada único foi perdido** (`git diff HEAD stash@{0}` sem linhas `+`).

Proibido: `git push --force`, `git reset --hard`, apagar `stash` sem conferir.

### Antes de commitar aqui

Sincronize de novo (`git fetch` + `--ff-only`) imediatamente antes de commitar: a Central
pode ter publicado enquanto você editava. Depois do push, confirme no ar
(`https://souzabarrosaraujo.adv.br/...`) cerca de 1 minuto depois.

## Estrutura

```
index.html                     home
404.html                       erro
CNAME  robots.txt  llms.txt  sitemap.xml  faviconn.ico
advogadaempresarial/           landing de área
advogadocriminalista/          landing de área
direitomedico/                 landing de área
  auxilio_moradia_para_medicos_residentes/   landing de tema
  bonificacao_para_prova_de_residencia_medica/
socios/mateusbarros/           perfil
socios/nicolyaraujo/           perfil
publicacoes/
  index.html                   HUB dos artigos (seções por área + JSON-LD CollectionPage)
  criminal/  direitomedico/  licitacoes/  tributario/    artigos
  publicacoes.html             redirecionamento (legado)
ferramentas/<área>/<slug>.html ferramentas interativas (geradas pela Central; a pasta nasce na 1ª publicação)
src/css/                       style.css · artigo.css · artigo-plus.css
src/js/                        script.js · head.js · artigo-plus.js · sba-medicao.js · sba-ferramentas.js (gerado)
src/images/                    logo · novaslogos · favicon · team · office · about
```

Hoje: 25 arquivos HTML — 19 páginas de conteúdo, a home, o hub e 4 redirecionamentos.

## Arquivos que o sistema escreve (não edite à mão)

| Arquivo | Quem escreve | Regra |
|---|---|---|
| `src/js/sba-medicao.js` | *SEO e Analytics → Configurar → Instalar no site* | **gerado**; a próxima instalação sobrescreve. Para mudar, altere a configuração no sistema e reinstale |
| `<script src="/src/js/sba-medicao.js" defer></script>` antes de `</head>` | idem | deve existir em **toda** página de conteúdo. Páginas de redirecionamento ficam de fora, de propósito |
| `publicacoes/<área>/<slug>.html` com `<meta name="sba-cms-id">` | Central de Publicações | o texto é mantido **no sistema**; editar aqui é sobrescrito na próxima publicação |
| `publicacoes/index.html`, trechos entre `<!-- sba-cms:<slug> -->` e `<!-- /sba-cms:<slug> -->` | Central de Publicações | cards gerados; fora das marcas, o hub é seu |
| `sitemap.xml` | Central de Publicações e *Corrigir sitemap* | blocos `<url>` de artigos entram e saem pelo sistema |
| `ferramentas/<área>/<slug>.html` com `sba-cms-id` | Central de Publicações (formato *Ferramenta interativa*) | igual aos artigos: editar aqui é sobrescrito |
| `src/js/sba-ferramentas.js` | Central de Publicações, no commit de uma ferramenta, quando o motor muda | **gerado**; desenha qualquer ferramenta (simulador, checklist, questionário, calendário, fluxograma) a partir do JSON da página. Não edite |
| Trechos entre `<!-- sba-lista:<área> [tese=<slug>] [estilo=claro\|escuro] [limite=N] -->` e `<!-- /sba-lista -->` | Central de Publicações, a **cada** publicação e despublicação, e no botão *Atualizar o site* do Mapa do site | lista automática dos artigos e ferramentas no ar. Com `tese=`, **só** os daquela tese e sem a página pilar dela. Fora das marcas a página é sua; **dentro**, é reescrito |
| Trechos entre `<!-- sba-teses:<área> [estilo=claro\|escuro] [limite=N] -->` e `<!-- /sba-teses -->` | idem | cards das **páginas pilar das teses** da área (rótulo = núcleo temático; ordem e texto definidos no sistema). É o degrau PORTAL → TESE do cluster. Sem pilar no ar, fica só um comentário (nada aparece) |
| Trechos entre `<!-- sba-outros-temas:<área> tese=<slug> [limite=N] -->` e `<!-- /sba-outros-temas -->` | idem | na página de tema: "Explore outros temas", com os cards das pilares das **outras** teses da área. As landings geradas pela Central já trazem a marca |
| Trechos entre `<!-- sba-portal:<área> -->` e `<!-- /sba-portal -->` | idem | no portal da área: navegação por tema, uma seção por **núcleo temático**, outros temas, ferramentas e publicações por tema. A marca é colada uma vez; o conteúdo é do sistema (migration 93) |

**Listas automáticas.** Qualquer página feita à mão (home, `<área>/index.html`,
`<área>/<tema>/index.html`) pode ganhar uma lista: basta colar as duas marcas onde a grade
deve aparecer. Na próxima publicação o sistema preenche (ou já, pelo botão *Atualizar listas*
em *Central de Publicações → Mapa do site*). `área` é a pasta da área (`direitomedico`,
`criminal`…) ou `todas`; `tese` é o slug da tese no sistema (a lista mostra os itens da tese
primeiro e completa com os da área).

Onde há marcas hoje (11/12/2026):

| Página | Marcas |
|---|---|
| `direitomedico/index.html` | `sba-teses:direitomedico` (antes da lista) e `sba-lista:direitomedico` |
| `direitotributario/index.html` | `sba-teses:tributario` e `sba-lista:tributario` (com 3 cards feitos à mão, mantidos) |
| `advogadocriminalista/index.html` | seção `#artigos` nova: `sba-teses:criminal estilo=escuro` e `sba-lista:criminal estilo=escuro limite=6` (com o card feito à mão da prisão em flagrante, mantido) |
| `direitomedico/<tema>/index.html` (2 landings de tema) | `sba-lista:direitomedico tese=…` (seção *Leia também*) |

A seção *Foco em residência médica* do portal de Direito Médico continua com seus dois cards
feitos à mão; os hubs de tese publicados pela Central aparecem na grade `sba-teses`, logo
acima dos artigos. A página de pasta que tem a lista de uma área é tratada pelo sistema como
o **portal** daquela área (Mapa do site).

**`robots.txt` e `llms.txt`** liberam e orientam os robôs de busca e de IA. Mantenha o
`Sitemap:` no `robots.txt`: a auditoria cobra.

Página **sem** `sba-cms-id` é considerada "feita à mão" e o sistema **nunca** a sobrescreve —
ele apenas a importa como somente-leitura, para acompanhar SEO e revisão.

## Regras do site que o sistema depende

1. **Endereço de página no ar nunca muda.** Renomear ou mover um arquivo publicado quebra o
   Google e o registro no sistema. Para tirar do ar, use *Despublicar* na Central.
2. **Toda página de conteúdo** precisa de `<title>`, `<meta name="description">`,
   `<link rel="canonical">` absoluta, um único `<h1>`, `lang="pt-BR"`, viewport, Open Graph
   com imagem, JSON-LD válido, `alt` em toda imagem, estar no `sitemap.xml` e carregar o
   rastreador. É exatamente o que a auditoria de SEO técnico cobra.
3. **Botões de WhatsApp** devem levar mensagem pronta (`?text=`): o rastreador acrescenta
   "(Vim pela página: …)" e a Central de Atendimento identifica a origem do contato.
4. **Estrutura do hub**: as seções por área, a grade de cards e o JSON-LD `CollectionPage`
   (`hasPart`) são localizados por padrão de texto pelo sistema. Mudar essa estrutura exige
   ajustar `src/lib/publicacoes/site.ts` no sistema.
5. **CSS e JS compartilhados**: o template de artigo do sistema aponta para
   `src/css/style.css`, `src/css/artigo.css`, `src/css/artigo-plus.css`, `src/js/script.js`,
   `src/js/head.js`, `src/js/artigo-plus.js`, `faviconn.ico` e
   `src/images/novaslogos/svg/sba-horizontal-dourado.svg`. Renomear, mover ou mudar as classes
   desses arquivos **quebra os artigos gerados**.

## Mudou layout, CSS ou template aqui?

Depois de commitar e publicar, rode no sistema (que lê esta pasta local):

```powershell
cd "C:\CÓDIGO SISTEMA SBA\9.9- Download código-fonte-advogapro"; node "supabase/tests/publicacoes_site.mjs"
```

```powershell
cd "C:\CÓDIGO SISTEMA SBA\9.9- Download código-fonte-advogapro"; node "supabase/tests/seo_lib.mjs"
```

E confira a prévia do editor de publicações, que usa o CSS real deste repositório.
Nenhum desses testes toca no repositório remoto.
