# Detonado

Guias de platina e de 100% com cara de revista de games dos anos 90. Cada guia é uma "edição": capa, roteiro em zeradas, quadro de perdíveis, troféus comentados um por um e checklists. Você marca o que já pegou; com login, o progresso vai junto para qualquer aparelho.

## Regra da casa

- Jogo com troféus ganha **guia de platina**, com a lista oficial de troféus.
- Jogo sem troféus ganha **guia de 100%**, com objetivos de conclusão. Nada de troféu inventado.
- Cada guia cita as fontes da lista oficial e das dicas na seção "Fontes".

## Estrutura

```
detonado/
├── index.html              # capa da revista, sumário e "Minha estante"
├── guia.html               # página de um guia (guia.html?jogo=<slug>)
├── <slug>.html             # página de compartilhamento de cada edição (gerada; manda para o guia)
├── fitas.html              # fitas de vídeo: coleções com vídeo (fitas.html?fita=<id>)
├── secoes.html             # Seções: Dicas & Macetes, Cartas dos leitores, Detonador do mês
├── builds.html             # Builds: sem ?build é a banca (cada build é uma revista, capa de js/capa.js); builds.html?build=<slug> abre a build
├── arvores/                # mapas interativos da árvore de passivas de cada build (abertos dentro de builds.html com ?embed=1)
├── css/revista.css         # todo o visual
├── js/
│   ├── comum.js            # progresso no localStorage, cabeçalho, rodapé, D20, avisos
│   ├── conta.js            # login (Google ou e-mail) e sincronização com o Firestore
│   ├── capa.js             # monta a página inicial
│   ├── guia.js             # monta a página do guia
│   ├── fitas.js            # monta a página das fitas (prateleira, TV e lista de cenas)
│   ├── secoes.js           # monta a página Seções
│   ├── cartas.js           # cartas e detonadores publicados (vêm dos formulários do GitHub)
│   ├── poster.js           # desenha o pôster central (brinde de quem fecha um guia)
│   ├── sons.js             # toca os sons das fitas (gravações reais em sons/, créditos em sons/CREDITOS.md)
│   ├── firebase-config.js  # configuração pública do app Web do Firebase
│   ├── paginas.js          # edições com página de compartilhamento (gerado)
│   ├── jogos/              # um arquivo por guia
│   └── fitas/              # um arquivo por fita
├── sons/                  # gravações CC0 dos sons das fitas (créditos em sons/CREDITOS.md)
├── ferramentas/compartilhar.js  # gera as prévias de link (não roda no site)
└── assets/
    ├── favicon.svg
    └── og/                 # imagens de prévia de link, 1200x630 (geradas)
```

O site é estático, sem etapa de build. Para testar, sirva a pasta com qualquer servidor local, por exemplo `python3 -m http.server`, e abra `http://localhost:8000`.

Os scripts e o CSS são carregados com `?v=` no endereço. Ao mudar um arquivo, aumente esse número em todas as páginas que o carregam. Além de furar o cache, é assim que o site percebe que há versão nova: o GitHub Pages deixa o navegador guardar cada página por 10 minutos, então ao abrir, `comum.js` baixa a própria página do servidor e, se algum `?v=` mudou, recarrega uma vez (ou mostra um aviso com o botão "Atualizar", se a pessoa já começou a mexer).

## Adicionar uma fita

1. Crie `js/fitas/<id>.js` seguindo `zelda-heart-pieces.js`. O arquivo empurra um objeto em `window.DETONADO_FITAS` com `id`, `jogo` (o slug do guia), `titulo`, `subtitulo`, `cores`, `intro`, `fontes`, `video` (a fita inteira, opcional) e `grupos` de cenas.
2. Cada cena tem `id`, `nome` e, se quiser, `tags`, `texto`, `linhas` (`[[rótulo, texto]]`, como ato por ato), `alerta` e `video`. O vídeo pode ser um link do YouTube com `?t=segundos` ou um arquivo `.mp4` do próprio site.
3. As etapas do vídeo (a lista clicável abaixo da TV) saem sozinhas das cenas com `?t=` no mesmo vídeo da fita, em ordem de tempo. Para usar os capítulos do próprio vídeo, ponha `etapas: [[segundos, 'nome'], ...]`; para só somar avisos às cenas, `etapasExtras` no mesmo formato.
4. O progresso da fita fica no jogo do campo `jogo`. Usar o mesmo ID de um item do guia faz o check valer nos dois lugares.
5. Carregue o arquivo em `fitas.html`, antes de `fitas.js`. A fita entra sozinha na miniestante do jogo dela (uma por valor de `jogo`), em pé, mostrando a lombada.

## Adicionar um guia

1. Crie `js/jogos/<slug>.js` seguindo `baldurs-gate-3.js`: `trofeus`, `roteiro`, `checklists`, `ficha`, `cores` e `fontes`.
2. Os nomes e descrições dos troféus ficam em inglês, exatamente como na lista oficial. A tradução vai em `pt`.
3. Um passo do roteiro ligado a um troféu com a tag `PERDÍVEL` ganha o carimbo "Perdível" sozinho. Um capítulo com `aviso` vira ponto sem volta: ganha a caixa "Última chance", com os passos perdíveis daquela zerada ainda sem marcar. Não marque nada como perdível sem fonte.
4. Use as tags da casa: `HISTÓRIA`, `PERDÍVEL`, `FINAL`, `DIFICULDADE`, `CHEFE`, `ROMANCE`, `ACUMULATIVO`, `COMBATE` e as específicas do jogo (como `DARK URGE`).
5. Carregue o arquivo em `index.html` e `guia.html`, antes de `conta.js`.
6. Os IDs dos troféus e dos itens de checklist são a chave do progresso salvo. Não mude um ID depois de publicado.
   Troféus de grupos extras do PSN (DLC ou atualização, que não contam para a platina) vão em `extras: { idDoTrofeu: 'nome do grupo' }`: eles aparecem na lista, mas ficam fora da porcentagem e da platina automática.
7. Gere a prévia de link da edição (veja "Prévia de link" abaixo).
8. Opcional: builds do grupo num arquivo à parte (`<slug>-builds.js`, carregado só em `guia.html`, depois do guia). Ele preenche `builds` e `buildsIntro`, e a página ganha a parte "Builds do grupo", com uma aba por personagem. Os IDs `b-<personagem>-<nível>` e `b-<personagem>-i<n>` também são progresso salvo.
9. Jogo sem troféus (guia de 100%): use `tipo: '100'` e siga `zelda-ocarina-of-time.js`. Em vez de troféus, o arquivo traz `objetivos` (grupos com `itens: [id, texto, capítulo]`), `cuidados` (o lugar dos perdíveis) e um `cap` em cada capítulo do roteiro. Os itens aparecem no checklist de 100% e também dentro do capítulo do roteiro indicado, com o mesmo check. Grupos com `extra: true` aparecem no guia, mas ficam fora da porcentagem. `antes` e `fontesNota` trocam os textos de abertura do roteiro e das fontes, e `arte: 'triforce'` troca o D20 da capa.

## Adicionar uma build

1. Crie `js/builds/<slug>.js` seguindo `fubgun-ice-shot-deadeye.js` e carregue em `builds.html`, antes de `builds.js`.
2. As configurações de gemas ficam em `CONFIGS`, uma vez só; as etapas apontam para elas por `config`. No endgame, a primeira variante tem a lista completa e as outras são derivadas por mudanças (`MUDA`), mas a página sempre mostra a lista inteira.
3. `marcos` alimentam o "O que fazer agora" de cada etapa (tipo `gema`, `arma`, `frasco` ou `fim`).
4. Os IDs de `recompensas` e `entradaMapas` são a chave dos checks salvos no navegador. Não mude um ID publicado.
5. Árvore: com `arvore: 'arvores/<slug>.html'` (mapa interativo, variantes na ordem etapas da campanha → variantes de endgame), cada etapa ganha o mapa embutido e a build ganha a aba Árvore. `ascensao` (ordem dos notáveis) aparece nessa aba. Sem o mapa, fica só o botão para abrir no site original.
6. Partes opcionais: `moedas`, `mana`/`manaCondicional`, `diagnostico`, `filtro` (link do filtro de itens), `tituloEntrada`/`tituloInvestir`, `notaRecompensas`/`avisoRecompensas`, `rota` (checklist por área numa etapa), `atlas` (entrada nos mapas, na última etapa e no Endgame), `atalho` numa etapa (botão para outra etapa). Recompensa com escolha leva um 7º campo `{ opcoes: [...], dica? }`: começa sem seleção e fica salva. Em `arvore` pode ir `?v=N` para furar o cache quando o mapa mudar. Sem `crafting`, a aba Crafting não aparece. `arte` escolhe o desenho da capa na banca (`gema`, `olho`, `armadilha`).
7. Build de versão recente ganha `recente` (texto do aviso) e o selo "Acesso antecipado · pode conter erros".

## Prévia de link

Quem cola um link do Detonado no WhatsApp, no Discord ou no X vê uma imagem com a capa da edição. Como os robôs dessas prévias não rodam JavaScript e todo guia é o mesmo `guia.html`, cada edição tem uma página própria na raiz (`zelda-ocarina-of-time.html` etc.) só com as tags da prévia; ela manda o leitor direto para o guia. O guia troca o endereço da barra para essa página, então o link que a pessoa copia já leva a capa certa.

As imagens (`assets/og/`), essas páginas e `js/paginas.js` são gerados a partir das capas de verdade da página inicial. Rode de novo quando entrar uma edição nova ou a capa de uma mudar (precisa do Playwright e do site servido na porta 8765):

```
python3 -m http.server 8765
node ferramentas/compartilhar.js
```

O WhatsApp e o Discord guardam a prévia de um link por um tempo; uma imagem nova pode demorar a aparecer em links que já foram compartilhados.

## Seções: dicas, cartas e Detonador do mês

- **Dicas & Macetes** vêm do campo `macetes` de cada guia: `[tipo, título, texto, [nome da fonte, link], [ids de troféus]]`, com tipo `dica`, `macete`, `segredo` ou `glitch`. Só entra o que a fonte diz, com o link. Glitch sai com o aviso de que a redação não testou.
- **Cartas** e **Detonador do mês** chegam pelos formulários do GitHub (`.github/ISSUE_TEMPLATE/carta.yml` e `detonador.yml`, com as etiquetas `carta` e `detonador`). Para publicar, copie para `js/cartas.js` no formato descrito lá, só com o que o leitor autorizou. Nada de carta ou detonador inventado: seção vazia diz que está vazia.

## Brinde e impressão

- Ao fechar um guia (platina ou 100%), a parte "Brinde" do guia tira o pôster central do plástico: ele sai com o nome do leitor e a data, para baixar em PNG (`js/poster.js`). Na hora em que fecha, o pôster pula na tela com o som de "completa".
- "Imprimir checklist" abre um painel para escolher as partes e imprimir só o que falta. Sai em preto e branco, com quadrados para riscar à caneta. Ctrl+P direto usa as escolhas da última vez.

## Detonado Mensal (a revista do mês)

`revista.html` é a revista para folhear: no computador, duas páginas por vez com a folha virando em 3D; no celular, uma página com arrasto para os lados. Setas do teclado, lista de páginas e link direto `revista.html?ed=especial-tga-2026#p=10`.

- O motor fica em `js/revista.js` e o visual em `css/mensal.css`.
- Cada edição é um arquivo `js/revistas/AAAA-MM.js` que chama `DetonadoMensal.edicao({ ... paginas: [H => ({ nome, cls, html })], poster: { desenhar(canvas) } })`. A ordem das páginas importa: a capa fica sozinha, depois os pares 2-3, 4-5... Deixe o pôster central num par (páginas pares/ímpares do meio) e marque as duas metades com `poster: true`.
- Registre a edição em `js/revistas/lista.js`, com a mais nova primeiro.
- A edição mensal sai no **último dia do mês**, cobrindo tudo o que lançou e foi anunciado no mês. Eventos grandes ganham edição especial avulsa (`especial: true` na lista e na edição; aparece como "Detonado Especial" no lugar do número). No ar: o especial do The Game Awards 2026.
- A regra da casa vale aqui também: cada página leva `H.fontes([...])` no pé. O que não deu para conferir fica de fora, e a página diz isso. Dicas, macetes e glitches vêm dos campos `macetes` dos guias, que já têm fonte.

## Jogos: estojos e manuais

`jogos.html` mostra os estojos na estante. Clicou, o estojo vem para a frente, a tampa abre (disco no PS5, cartucho no Switch 2) e o manual sai do grampo para folhear. Link direto: `jogos.html#manual=<slug>`.

- Motor em `js/manuais.js`, visual em `css/manual.css`. As capas ficam em `assets/capas/<slug>.jpg` (as imagens das caixas mandadas pelo dono do site).
- Cada manual é um arquivo `js/manuais/<slug>.js` que chama `DetonadoManuais.manual({ slug, plataforma: 'ps5' | 'switch2', capa, paginas: [(H, jogo) => ({ nome, cls, html })] })`. Carregue-o em `jogos.html` depois de `js/manuais.js`.
- São manuais do Detonado, feitos por fã, não os oficiais. Regra da casa: só entra o que tem fonte (`H.fontes([...])` no pé). Controle que a fonte não lista não aparece no manual.

## Login e sincronização

`js/conta.js` usa o Firebase Authentication (Google ou e-mail e senha) e guarda o progresso no Firestore, no documento `detonado/{uid}`. O app Web é o mesmo do projeto `retroprofiles`, que já autoriza o domínio `kenyont.github.io`. Os dados ficam numa coleção separada e não se misturam com os do RetroProfiles.

No primeiro login em um aparelho, o progresso local é juntado com o da conta: troféus ficam com a data mais antiga e os checklists são unidos. Depois disso, vale a versão mais recente, e os outros aparelhos conectados recebem a mudança na hora. Ao sair, o progresso some daquele navegador e continua na conta.

Sem `window.DETONADO_FIREBASE` (troque por `null` em `js/firebase-config.js`), o site funciona só com o progresso do navegador.

### Regra do Firestore

No console do Firebase, em **Firestore Database → Rules**, acrescente este bloco às regras que já existem, dentro de `match /databases/{database}/documents`:

```
match /detonado/{uid} {
  allow read, write: if request.auth != null && request.auth.uid == uid;
}
```

Sem essa regra, o login funciona, mas o botão da conta mostra "Erro ao salvar" e o progresso fica só no navegador.

Se o site for publicado em outro domínio, adicione-o em **Authentication → Settings → Authorized domains**.
