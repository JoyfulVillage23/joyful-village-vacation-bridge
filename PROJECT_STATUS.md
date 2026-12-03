# Estado do projeto — Joyful Village Vacation Bridge

## Informações gerais

| Campo | Registro |
| --- | --- |
| Projeto / organização | Joyful Village Vacation Bridge / Joyful Village |
| Objetivo | Apoiar a prática de inglês nas férias por meio de atividades diárias por nível, acompanhamento e resumo para o Village |
| Repositório oficial | https://github.com/JoyfulVillage23/joyful-village-vacation-bridge |
| Última atualização | 2026-12-03 00:47:54 -03:00 — America/Sao_Paulo |
| Branch de trabalho registrada | `desenvolvimento-henrique` |
| Base analisada | `08e04b65b26b60c05d96a02bbe3bffbbebceed8a` |
| HEAD no início da tarefa atual | `5c5157c55d531077a5988010b20e2444c2f04f19` — diagnóstico anterior disponível no remoto |
| Fase atual | Retomada neste computador conferida; branch sincronizada após fetch, aguardando a próxima tarefa |

## Resumo executivo

Na análise inicial, o repositório continha somente `index.html` e cinco commits disponíveis, com mensagens genéricas “Add files via upload”. O cliente reunia interface, estilos, dados e integração externa em um único arquivo; a separação posterior está registrada abaixo. Há três níveis, cinco categorias e 40 dias de atividades entre 23/12/2026 e 31/01/2027, com progresso local e código de sincronização online.

Na tarefa de 2026-12-01 foram preparados `AGENTS.md`, `PROJECT_STATUS.md`, `README.md` e `.gitignore`. Os arquivos foram posteriormente registrados no commit `2a9faf5`, disponível na branch local e na referência remota conferida em 2026-12-02. Nenhum comportamento do cliente foi alterado. As verificações de lógica em Node.js usam armazenamento, elementos de interface e API simulados em memória; não equivalem a testes no navegador ou no servidor real.

Na consulta de 2026-12-02, após `git fetch origin` bem-sucedido, `HEAD` e `origin/desenvolvimento-henrique` estavam em `2a9faf5`, com zero commits exclusivos de cada lado e árvore inicialmente limpa. A tarefa atual esclarece armazenamento, medição de progresso e PIN por leitura do cliente; apenas este status foi atualizado. Nenhum commit, push, merge ou deploy foi executado pelo agente nesta consulta.

Em consulta posterior no mesmo dia, o usuário forneceu o link do editor de um projeto Apps Script e informou ter localizado `codigo.gs`. O conteúdo não ficou acessível: navegação indisponível e conector Drive sem suporte à URL do editor, com consulta por identificador também sem resultado. Não foi possível confirmar o código, sua vinculação ao endpoint do cliente ou a planilha. Após fetch, a branch estava limpa e alinhada ao remoto em `e651cc4`, que já registra a explicação anterior; somente este status foi atualizado nesta tentativa.

Em seguida, o usuário forneceu o conteúdo de `codigo.gs` por anexo. A análise confirmou, para esse código, gravação na planilha vinculada, abas por nível e `Answers`, escolha do PIN no primeiro cadastro e fórmula de pontos. Oito cenários de lógica passaram com planilhas simuladas em memória, sem chamadas externas. A versão efetivamente publicada no endpoint e a identidade da planilha real continuam sem confirmação. O script não foi copiado para o repositório; somente este status foi atualizado, preservando alterações documentais locais da tentativa anterior.

Na tarefa anterior, o usuário solicitou separar o arquivo único. O bloco CSS foi extraído para `styles.css` e o JavaScript para `script.js`, com conteúdo idêntico ao original; `index.html` passou a carregar ambos por caminhos relativos, mantendo o script ao final do documento. Os atributos de apresentação existentes e os estilos dinâmicos do JavaScript foram preservados. `AGENTS.md` e README refletem a estrutura nova. Doze cenários no Chrome compararam a versão anterior e a separada, nos três níveis e nas larguras 1280/390. A separação foi posteriormente registrada em `5e265b9`, observado nesta sessão no local e na referência remota após fetch.

Na tarefa atual, foram ajustados somente apresentação e estrutura HTML: viewport correto, documento completo com charset/idioma, leitura maior, controles maiores, calendários empilhados em telas menores e diálogo adaptado ao celular. A reprodução anterior em dispositivo emulado de 390px usava viewport de 980px e escala de aproximadamente 0,398, reduzindo a página inteira. Agora a largura coincide com o aparelho. Passaram 36 cenários no Chrome: seis larguras × dois temas × três níveis. Todos os textos renderizados comparados e o arquivo `script.js` permaneceram iguais à base; nenhum POST ou erro JavaScript. Sem commit, push, merge ou deploy desta tarefa.

Em complemento solicitado pelo usuário, a seção Recursos Digitais usa duas colunas e cards quadrados até 600px. O ajuste acrescenta quatro regras ao bloco CSS móvel, com títulos e links preservados e sem cortes nos tamanhos testados. A grade acima de 600px permaneceu igual à versão anterior. Passaram 42 cenários focados em recursos; alterações mobile anteriores, ainda locais, foram preservadas.

As melhorias mobile anteriores foram posteriormente registradas em `9457b1b`. Na tarefa seguinte foi adicionado o menu de tema e a logo original com base branca, registrados em `cdaea1c`; passaram 30 cenários. O usuário posteriormente solicitou substituir esse menu por interruptor de sol/lua e remover a base branca.

Nesta tarefa, o controle foi simplificado para um switch acessível com clique/toque, arraste horizontal e teclado. Sem preferência manual válida segue o dispositivo; sem preferência detectável usa claro. A chave `vb-theme` e o isolamento do progresso foram preservados. A base branca foi removida por CSS, sem editar o PNG. Passaram 36 cenários de layout/padrão do sistema, além de mouse, toque, cancelamento de arraste, teclado, persistência e movimento reduzido, sem exceções ou POSTs.

O interruptor e a remoção da base da logo foram posteriormente registrados em `ff9231d`. Na consulta atual, o usuário pediu uma abordagem para evitar mistura por nomes iguais e um título/descrição de issue em inglês. Proposta preparada: identificador interno único e estável por aluno, nome apenas para exibição, identificador de entrada único separado do PIN e isolamento por aluno também no navegador e na aba Answers. Migração deve preservar dados e encaminhar registros ambíguos à revisão manual. É proposta para avaliação, sem implementação nem publicação automática de issue; apenas este status foi atualizado.

A proposta anterior foi registrada em `4a3d015`. Para a solicitação de prints, foram gerados 28 PNGs da versão local e da versão publicada, em desktop e celular, além de galeria comparativa e ZIP em `.local/`, ignorado pelo Git. O GitHub Pages do repositório respondeu HTTP 200 e seu HTML corresponde integralmente à `origin/main` em `08e04b6`. Capturas diretas do site publicado e da aplicação local, com fontes carregadas, perfil limpo e Apps Script bloqueado; sem alterações funcionais, commit, push ou deploy.

O registro das capturas foi posteriormente commitado em `b49d842`. Nesta tarefa, o usuário autorizou uma repaginação ampla conforme o Brand Kit do Ecossistema, sem adicionar ou alterar funcionalidades. O documento foi lido pelo conector Google Drive/Docs. Aplicados DM Sans, tokens da paleta clara, fundo creme, ações roxas, acentos amarelos, raios e sombras; reorganizados cabeçalho e apresentação dos cards, calendários, recursos e diálogo. Tema escuro adaptado localmente, pois o guia especifica a paleta clara. JavaScript e PNG original permanecem binariamente idênticos à base; conteúdo comparado nos três níveis. Passaram 66 cenários de layout/fluxo e oito verificações focadas finais de contraste/modal, além de teclado, arraste e movimento reduzido. Alterações somente locais, sem commit/push/deploy.

Em seguida, o usuário solicitou cabeçalho escuro e releitura integral do brand kit atualizado. O documento foi relido por completo e agora inclui paleta/tokens Dark Mode. Aplicados fundo `#17121F`, cards `#231A30`, cabeçalho/superfície elevada `#30233D`, ação `#C39BE8`, hover `#D2B1EF` e foco amarelo. Uma área creme temporária na logo foi retirada por correção expressa do usuário; o PNG permanece original e transparente diretamente sobre o cabeçalho. Passaram 32 cenários do cabeçalho e oito focados de contraste/modal. Conteúdo visual claro comparado sem diferenças, excluindo a scrollbar nativa. Alterações locais anteriores preservadas; sem commit/push/deploy.

Na retomada de 2026-12-03 neste computador, os três documentos foram lidos integralmente. O clone está na subpasta `joyful-village-vacation-bridge/` da pasta aberta. Branch autorizada, remoto oficial e árvore inicialmente limpa confirmados; após fetch, `HEAD` e `origin/desenvolvimento-henrique` coincidem em `5c5157c` (`0 0`). Não havia atualizações a integrar nem trabalho local modificado/não rastreado. O acesso HTTPS funcionou com Git `2.56.1.windows.2`; a causa do erro anterior e o procedimento de reparo não foram confirmados. Somente este status foi atualizado; aplicação e pendências preservadas, aguardando a próxima tarefa.

## Arquitetura e tecnologias

- **Cliente:** `index.html` contém a estrutura da interface; `styles.css` centraliza tokens e apresentação; `script.js` contém dados, regras, integração e funções encapsuladas em uma IIFE. Roteamento pelo hash da URL e SVGs gerados pelo JavaScript preservados. Na repaginação, estilos inline de apresentação do HTML foram movidos para classes; IDs, controles e atributos de comportamento mantidos. CSS relativo e script clássico ao final do HTML, após o diálogo. Sem framework, módulos ou build.
- **Identidade visual:** [Brand Kit do Ecossistema](https://docs.google.com/document/d/1qfOejghAovgmW0VAnWj9AlHZBt6zUWSTf6NGMNVcDoI/edit), relido integralmente após inclusão da paleta dark em 2026-12-02 pelo Google Drive/Docs. DM Sans 400/500/600/700; tokens light/dark, raios e sombras em `styles.css`. Institucionais fixos separados dos tokens funcionais. No dark: fundo `#17121F`, cards `#231A30`, elevado/cabeçalho `#30233D`, ações `#C39BE8`, hover `#D2B1EF`, texto `#FCF3EE` e foco `#FCBB0B`. Guia é referência digital, não manual institucional definitivo; exemplo PTSC não é template. Categorias/legenda preservadas; estados concluídos ajustados para contraste.
- **Apresentação responsiva:** documento com `doctype`, `lang="pt-BR"`, UTF-8 e viewport `width=device-width, initial-scale=1, viewport-fit=cover`, sem bloquear zoom. Texto-base móvel 17px; campos/labels/resumo 16px; notas móveis 15px e datas 14px; ações principais 50px de altura; dias com pelo menos 68px no celular. Meses empilhados até 900px; cadastro/status/materiais em coluna até 760px; campos em coluna até 600px. Navegação em três colunas no celular, títulos/labels com quebra de linha e diálogo com cabeçalho fixado durante rolagem.
- **Recursos Digitais:** até 600px, duas colunas com `minmax(0,1fr)` e cards `1 / 1`; acima disso, três colunas. Textos podem quebrar linha e “Abrir” fica na base. O card inteiro continua sendo o mesmo link, com URLs e atributos preservados.
- **Aparência:** botão `role="switch"` com sol/lua, `aria-checked` e indicador deslizante; sem menu nem opção visual Sistema. Clique/Enter/Espaço alternam; setas esquerda/direita escolhem claro/escuro. Pointer Events permitem arraste com mouse/toque e cancelamento sem troca acidental; o clique gerado após arraste é ignorado para evitar dupla alternância. Movimento reduzido desativa a animação.
- **Preferência de tema:** `vb-theme` continua guardando apenas `light` ou `dark`. Sem chave válida, `matchMedia` acompanha o dispositivo; sem suporte/sinal escuro, usa claro. O modo efetivo é aplicado em `data-theme` e atualizado quando o sistema muda, enquanto não houver escolha manual. Eventos `storage` sincronizam abas. Falha de armazenamento permite troca na página atual; dados dos alunos não usam essa chave.
- **Logo:** `assets/joyful-village-logo.png`, PNG RGBA original de 644 × 387, sem edição ou filtro; proporção e `alt="Joyful Village"` preservados. `.brand` e imagem transparentes, sem base nem pseudo-elemento de proteção. Cabeçalho creme no claro e `#30233D` no dark. A exclusão da área clara é preferência expressa do usuário, que prevalece sobre a possibilidade de proteção prevista no guia.
- **Dados:** `LEVELS` contém listas e recursos; `DEC`, `JAN` e `DAYS` definem o calendário fixo. Wolf Cubs tem 49 atividades e 9 referências de recursos; Wolves, 46 e 4; Wolves 4 & Advanced, 47 e 3. São 12 URLs distintas no mapa de recursos.
- **Estado local:** `S`, persistido em `localStorage` como `vb2026-<nível>`, reúne nome, teacher, dias, respostas, notas, assinaturas e, após conexão, dados de acesso e resumo de pontos. Isolamento por nível; não por aluno.
- **Conclusão de dia:** pelo menos uma atividade selecionada. A assinatura não é exigida para essa contagem. A interface limita a seleção a duas atividades; escrever uma resposta pode selecionar a atividade automaticamente.
- **Integração:** `fetch` com POST de JSON para um endpoint Google Apps Script já configurado no cliente. Ações `enter` e `save`; respostas esperadas incluem `ok`, `state.days` e `summary`. Cadastro exige primeiro nome, teacher, sessão e PIN de quatro dígitos. O salvamento automático usa atraso de 1,5 segundo.
- **Servidor fornecido por anexo:** código Google Apps Script, ainda fora do repositório. `doPost` recebe JSON e usa `LockService` para serializar operações. `SpreadsheetApp.getActiveSpreadsheet()` aponta para a planilha vinculada; nenhum ID de planilha é informado no código. O conteúdo recebido não comprova a versão publicada no endpoint do cliente.
- **Persistência do servidor no código recebido:** abas `Wolf Cubs`, `Wolves` e `Wolves 4 & Advanced`, criadas quando necessárias. Cada cadastro ocupa uma linha, com identificação, PIN na coluna E, indicadores, bônus do professor na K, total na L e estado completo em JSON na O, oculta pela interface da planilha. `Answers` guarda respostas escritas, substituindo as linhas daquele cadastro a cada salvamento; não é histórico de versões. A constante `SHEET_NAME = 'Progress'` não é utilizada.
- **Identidade e PIN no código recebido:** nível + sessão + nome normalizado sem distinção entre maiúsculas/minúsculas. Teacher não distingue o cadastro. Se a identidade ainda não existe, `enter` grava os quatro dígitos escolhidos pelo usuário; se existe, exige igualdade com o PIN salvo. PIN em texto legível; sem ação de recuperação/troca ou controle explícito de tentativas neste arquivo.
- **Pontos:** o cliente exibe os valores retornados pelo serviço. O script recebido soma 1 por atividade (até duas/dia), 1 por dia com atividade e assinatura não vazia, 5 por bloco completo de cinco dias consecutivos com atividade e o bônus manual da teacher. A fórmula na coluna L é J + K. A sequência considera o calendário fixo, não comprova realização física das atividades ou sua data real. A regra foi testada em memória; integração publicada não verificada.
- **Outros serviços:** Google Fonts (DM Sans); links para vídeos e playlists no YouTube; Clipboard para cópia, com alternativa de seleção manual.
- **Estrutura:** três arquivos de aplicação (`index.html`, `styles.css`, `script.js`), pasta `assets/` com a logo e quatro arquivos de documentação/configuração local, detalhados no README. Os três arquivos e a pasta de imagens precisam acompanhar qualquer cópia ou publicação autorizada. Sem `package.json`, lockfile, build ou dependências instaláveis declaradas.
- **Hospedagem e deploy:** [GitHub Pages do repositório](https://joyfulvillage23.github.io/joyful-village-vacation-bridge/) acessível em 2026-12-02, com HTML idêntico à `origin/main` em `08e04b6`; usado como referência publicada nos prints. Processo/configuração de deploy, responsáveis e ambiente de teste ainda não confirmados. Nenhuma publicação executada.
- **Execução local:** abrir `index.html` ou usar servidor estático conforme o README. Nenhuma variável de ambiente é consumida atualmente.

## Funcionalidades

Estados permitidos: **Concluído**, **Em desenvolvimento**, **Pendente**, **Aguardando definição**, **Bloqueado** e **Necessita revisão**. “Necessita revisão” inclui código existente cuja validação funcional completa ainda não foi realizada. A separação foi concluída sem mudanças nas regras de negócio; limites de cada validação permanecem explícitos abaixo.

| Funcionalidade / entrega | Estado | Evidência e limite |
| --- | --- | --- |
| Dados dos três níveis, cinco categorias e 40 dias | Concluído | Consistência, datas consecutivas e referências HTTPS verificadas em Node; disponibilidade dos vídeos não testada |
| Navegação por nível e renderização de calendários | Concluído | Três níveis, 40 dias e retorno à seleção verificados no Chrome; resultado igual à versão anterior |
| Seleção de até duas atividades, diálogo e seleção ao escrever | Concluído | Cliques/inputs no DOM real: abrir/fechar diálogo, segunda seleção automática e bloqueio da terceira verificados |
| Respostas, emoções, notas e assinatura digitada | Concluído | Preenchimento com dados fictícios, inclusão no resumo e restauração após recarga verificados no Chrome |
| Contagem de dias e geração de resumo | Concluído | Atualização visual, texto e estado comparados com a versão anterior nos três níveis |
| Cópia do resumo e alternativa manual | Necessita revisão | Clique e mensagem de resultado verificados no Chrome; conteúdo da área de transferência não lido para confirmar cópia efetiva |
| Salvamento e restauração locais no fluxo normal | Concluído | Persistência real, recarga e isolamento entre níveis verificados com perfil temporário; falhas de quota e dados malformados permanecem em B05 |
| Cadastro, reconexão, sincronização e pontos online | Necessita revisão | Cliente e script recebido analisados; cadastro/PIN, pontos e respostas testados em memória; sem validação da integração real; problemas B01–B03 e B08 |
| Apagar progresso neste aparelho, sem conexão online | Concluído | Primeiro clique preserva dados e segundo limpa o progresso local, verificado no Chrome; cenário conectado permanece em B06 |
| Responsividade e legibilidade, temas claro/escuro | Concluído | Repaginação: 66 cenários Chrome, 11 larguras entre 320 e 1920, três níveis e dois temas; sem overflow horizontal, controles legíveis, diálogo e cards móveis verificados. Oito cenários focados incluem paisagem e contraste textual; capturas inspecionadas |
| Recursos Digitais compactos no celular | Concluído | Na repaginação, 66 cenários confirmaram duas colunas quadradas até 600px, conteúdo sem cortes e controles legíveis; desktop passou a três colunas. JavaScript/URLs/atributos dos links preservados |
| Interruptor de tema e logo no cabeçalho | Concluído | 36 cenários de quatro larguras, três preferências iniciais do sistema e três níveis; clique, arraste de mouse/toque, cancelamento, teclado, movimento reduzido, persistência e abas verificados; fundo da logo transparente e arquivo original preservado |
| Acessibilidade ampliada e compatibilidade entre navegadores | Necessita revisão | Escape fecha o diálogo e zoom não é bloqueado; auditoria de foco/contraste/leitor de tela, aparelhos físicos e Safari ainda pendentes |
| Separação HTML/CSS/JavaScript | Concluído | Extração fiel, sintaxe, HTTP 200 e comparação de DOM/estilos/estado em 12 cenários Chrome; integração real não acessada |
| Governança e documentação inicial | Concluído | Regras, repaginação e instruções de alternância disponíveis no remoto conferido em `5c5157c`; retomada deste computador registrada localmente neste status |
| Capturas comparativas para aprovação | Concluído | 28 PNGs, galeria local e ZIP; desktop 1440 × 1000 e mobile emulado 390 × 844; antes publicado e depois local; pasta ignorada pelo Git |
| Repaginação conforme brand kit | Concluído | HTML/CSS e documentação atualizados; textos comparados com a base, JavaScript e logo intactos; 66 cenários de fluxo/layout e oito focados finais, além de teclado/arraste/movimento reduzido. Sem validação em aparelhos físicos ou integração real |
| Paleta dark e cabeçalho sem base clara da logo | Concluído | 32 cenários de cabeçalho e oito focados de contraste/modal; tokens dark conferidos com o guia, foco/hover/preferência testados e comparação visual do claro sem diferenças no conteúdo |
| Identificação da hospedagem/deploy e ambiente de teste | Necessita revisão | GitHub Pages acessível e conteúdo comparado à main; processo de publicação e ambiente de teste ainda pendentes |

## Decisões tomadas

| Data | Decisão | Justificativa / impacto | Status e origem |
| --- | --- | --- | --- |
| 2026-12-01 | Trabalhar em `desenvolvimento-henrique`, preservar funcionalidades, não fazer push para `main`, nem merge/deploy em produção sem autorização expressa | Proteger a versão oficial; commits e push também dependem de instrução explícita | Confirmada pelo usuário |
| 2026-12-01 | `AGENTS.md` concentra instruções permanentes; este status concentra progresso; código e Git comprovam comportamento e versões | Continuidade entre sessões e computadores; atualização documental obrigatória a cada tarefa | Confirmada pelo usuário |
| 2026-12-01 | Escopo exclusivamente documental; bugs identificados ficam registrados | Evitar mudanças funcionais não solicitadas | Confirmada pelo usuário |
| 2026-12-01 | Criar README e `.gitignore`; não criar `.env.example` ou `CHANGELOG.md` nesta etapa | Não há uso de variáveis de ambiente; histórico operacional neste status e Git é suficiente para o porte atual | Decisão operacional desta tarefa, seguindo os critérios solicitados; reavaliar se a arquitetura crescer |
| 2026-12-01 | Testar lógica do cliente com serviços simulados, sem enviar cadastros/respostas ao endpoint real | Verificar achados sem afetar dados externos | Decisão operacional desta análise; não comprova integração real |
| 2026-12-02 | Sempre fornecer mensagem de commit sugerida ao entregar alterações; não executar commit/push sem instrução explícita | Facilitar registro das mudanças pelo usuário; regra permanente adicionada ao `AGENTS.md` | Confirmada pelo usuário |
| 2026-12-02 | Separar o cliente em `index.html`, `styles.css` e `script.js`, na mesma pasta e sem dependências novas | Organização solicitada pelo usuário; preservar conteúdo extraído, ordem de execução e regras existentes | Separação confirmada pelo usuário; nomes dos arquivos e extração fiel como decisão operacional |
| 2026-12-02 | Melhorar responsividade e legibilidade sem mudar nenhuma informação existente | Pedido expresso do usuário; alterar apenas HTML de estrutura/metadados e CSS, mantendo JavaScript, textos, identidade visual e regras | Confirmada pelo usuário; dimensões e breakpoints como decisão de implementação |
| 2026-12-02 | Recursos Digitais em cards quadrados e duas colunas nas telas menores | Reduzir a extensão da lista no celular, preservando informações e links | Confirmada pelo usuário; limite de 600px segue o breakpoint móvel existente |
| 2026-12-02 | Adicionar controle de tema com padrão do sistema e substituir marca textual pela logo fornecida | Pedido expresso do usuário; três opções explícitas e acessíveis, chave visual independente do progresso, arquivo original sem edição | Confirmada pelo usuário; menu, chave `vb-theme` e base branca como decisões de implementação |
| 2026-12-02 | Substituir menu por interruptor de sol/lua com clique/arraste; retirar opção visual Sistema e base branca da logo | Correção expressa de UI/UX pelo usuário; preferência automática do dispositivo e claro como fallback, preservando preferência manual e progresso | Confirmada pelo usuário; substitui a apresentação da decisão anterior |
| 2026-12-02 | Avaliar `studentId` único/imutável, identificação de entrada única e nome separado; isolar progresso/Answers/armazenamento por aluno | Tratar B08 e impedir mistura no mesmo navegador; nome completo ou teacher como chave não garantem unicidade/estabilidade | Proposta ainda não aprovada para implementação; issue em inglês preparada a pedido do usuário |
| 2026-12-02 | Repaginar conforme brand kit sem adicionar/alterar funcionalidades; usar DM Sans, tokens claros do guia e dark adaptado; preservar PNG, conteúdo e legenda | Integrar visualmente o Vacation Bridge ao ecossistema; estrutura adaptada ao próprio produto, sem copiar a tela ilustrativa | Pedido expresso do usuário; cores escuras, quebras de layout e contraste como decisões de apresentação |
| 2026-12-02 | Substituir dark adaptado pela nova paleta do guia, escurecer cabeçalho e remover área clara atrás da logo | Correções expressas do usuário após revisão dos prints; PNG original, transparência e funcionalidades preservados | Substitui a faixa creme permanente e a proteção temporária da logo; prevalece sobre a sugestão opcional de proteção do guia |

## Histórico de desenvolvimento

Datas dos commits abaixo conferidas no Git; descrições derivadas da leitura dos diffs, não das mensagens genéricas. Todos esses commits afetam `index.html`; sua motivação original e seus testes não estão documentados e não podem ser afirmados.

| Data | Alteração relevante / resultado observado no código | Referência verificável |
| --- | --- | --- |
| 2026-11-27 | Inclusão inicial da aplicação com níveis, calendários e acompanhamento local | `f11750a` |
| 2026-11-30 | Inclusão de URLs de recursos e links nas atividades; remoção da estrutura inicial que continha doctype, charset e viewport | `8b0fdfe` |
| 2026-11-30 | Integração Apps Script, conexão por PIN, sincronização e exibição de pontos | `b771882` |
| 2026-11-30 | Inclusão de sessão e teacher no fluxo online e no resumo | `aa18089` |
| 2026-11-30 | Respostas escritas, extração/envio de respostas, seleção automática ao escrever e ajuste do nome do nível avançado | `08e04b6` |
| 2026-12-01 | Análise inicial e criação de `AGENTS.md`, `PROJECT_STATUS.md`, `README.md` e `.gitignore`, por solicitação de governança e continuidade. Verificações de sintaxe, dados e lógica simulada executadas; dois riscos de sincronização reproduzidos em memória. `index.html` preservado | Sem commit desta tarefa; base `08e04b6` |
| 2026-12-01 | Registro dos quatro arquivos de documentação e governança, observado no Git na sessão seguinte | `2a9faf5` — `docs: project continuity.` |
| 2026-12-02 | Esclarecimento sobre progresso local/online e PIN por inspeção de `index.html`; atualização somente deste status. Destino da persistência e política de criação/validação do PIN no Apps Script continuam sem confirmação | Sem commit desta consulta; HEAD `2a9faf5` |
| 2026-12-02 | Registro da explicação anterior no Git, observado na consulta seguinte | `e651cc4` — `project status updated: understanding.` |
| 2026-12-02 | Tentativa de ler o projeto Apps Script indicado pelo usuário via editor e conector Drive; conteúdo de `codigo.gs` não obtido. Próximo passo: receber o conteúdo do arquivo sem segredos ou dados reais | Sem commit desta tentativa; HEAD `e651cc4` |
| 2026-12-02 | Análise do conteúdo de `codigo.gs` recebido por anexo; confirmação das regras de armazenamento, PIN e pontos; oito cenários aprovados com planilhas simuladas; registro de colisão de identidade. Somente este status alterado; código do cliente/servidor preservado | Sem commit da análise; HEAD `e651cc4` |
| 2026-12-02 | Preparação de mensagem para o usuário consultar o autor sobre homônimos (B08) e registro da regra permanente de sugerir mensagens de commit. `AGENTS.md` e este status atualizados; alterações locais anteriores preservadas; sem mudança funcional | Sem commit desta tarefa; HEAD `e651cc4` |
| 2026-12-02 | Registro das análises e orientações documentais anteriores, observado no Git no início da refatoração | `91ef348` — `docs: documenta regras de cadastro e orientacoes de commit` |
| 2026-12-02 | Separação de `index.html` em HTML, `styles.css` e `script.js`; atualização de `AGENTS.md`, README e deste status. Sintaxe, equivalência da extração e 12 cenários comparativos no Chrome aprovados | Sem commit da tarefa; base `91ef348` |
| 2026-12-02 | Registro da separação dos arquivos, observado no Git ao iniciar a tarefa seguinte | `5e265b9` — `refactor: separa HTML CSS e JavaScript` |
| 2026-12-02 | Ajustes de viewport/estrutura HTML e CSS para leitura e toque no celular; todos os textos e JavaScript preservados. `index.html`, `styles.css`, README e este status atualizados. 36 cenários Chrome aprovados, sem POSTs ou exceções | Sem commit da tarefa; base `5e265b9` |
| 2026-12-02 | Cards de Recursos Digitais em duas colunas quadradas até 600px; somente CSS e documentação ajustados sobre as alterações mobile locais. 42 cenários focados aprovados; captura de 390px inspecionada | Sem commit da tarefa; base `5e265b9` |
| 2026-12-02 | Registro das melhorias mobile e cards de recursos, observado no início da tarefa seguinte | `9457b1b` — `fix: melhora layout mobile e compacta recursos digitais` |
| 2026-12-02 | Botão/menu de tema no cabeçalho, persistência independente e logo original em `assets/`; `index.html`, `styles.css`, `script.js`, AGENTS, README e este status atualizados. 30 cenários e testes de teclado/armazenamento aprovados | Sem commit da tarefa; base `9457b1b` |
| 2026-12-02 | Registro do menu de tema e logo, observado no início da tarefa seguinte | `cdaea1c` — `feat: adiciona seletor de tema e logo no cabecalho` |
| 2026-12-02 | Interruptor deslizante com sol/lua e gestos; detecção automática sem opção Sistema e fallback claro; base branca removida da logo. HTML/CSS/JS e documentação atualizados; 36 cenários e testes de gestos aprovados | Sem commit da tarefa; base `cdaea1c` |
| 2026-12-02 | Registro do interruptor e ajuste de fundo, observado na consulta seguinte | `ff9231d` — `feat: adiciona interruptor de tema e remove fundo da logo` |
| 2026-12-02 | Análise de identidade/nome, proposta de isolamento por aluno e preparação de issue em inglês; somente este status atualizado, sem alterações funcionais ou publicação de issue | Sem commit da consulta; base `ff9231d` |
| 2026-12-02 | Registro da proposta anterior, observado no Git no início da tarefa de prints | `4a3d015` — `docs: registra proposta de identificacao unica de alunos` |
| 2026-12-02 | Capturas de antes/depois em desktop/mobile, galeria e ZIP locais; confirmação da referência publicada no GitHub Pages. Código da aplicação preservado; somente este status alterado no versionamento | Sem commit/push da tarefa; base `4a3d015` |
| 2026-12-02 | Registro documental das capturas, observado no Git no início da repaginação | `b49d842` — `docs: registra capturas comparativas para aprovacao` |
| 2026-12-02 | Repaginação com DM Sans, tokens do brand kit, componentes e layout responsivo; HTML/CSS, AGENTS, README e status atualizados. JavaScript e PNG intactos; 66 cenários gerais e oito focados finais aprovados | Sem commit/push da tarefa; base `b49d842` |
| 2026-12-02 | Nova paleta dark aplicada ao CSS, cabeçalho escuro, foco/hover ajustados e logo sem base clara conforme correção do usuário; documentação atualizada e trabalho anterior preservado | 32 cenários de cabeçalho e oito focados aprovados; sem commit/push, base `b49d842` |
| 2026-12-02 | Repaginação e temas registrados, observado no início da consulta sobre identificação | `79661e2` — `style: alinha interface e temas ao brand kit da Joyful Village` |
| 2026-12-02 | Reconfirmação de que corrigir identidade exige ajustes no Apps Script, cliente e isolamento local; somente este status atualizado | Inspeção do cliente e anexo do servidor; sem implementação, base `79661e2` |
| 2026-12-02 | Registro da consulta sobre identidade observado ao iniciar as novas capturas | `9a8010c` — `docs: esclarece dependencia do Apps Script na identificacao de alunos` |
| 2026-12-02 | 24 novas capturas da interface atual, galeria e ZIP locais; seis telas em desktop/mobile e claro/escuro, com cabeçalho dark e logo sem base clara. Aplicação preservada | Somente status alterado no versionamento; sem commit/push, base `9a8010c` |
| 2026-12-02 | Registro das novas capturas observado ao iniciar a orientação entre computadores | `2a6637a` — `docs: registra novas capturas da interface atual` |
| 2026-12-02 | README ampliado com sincronização segura entre máquinas e prompt de retomada do Codex; status atualizado, sem mudanças funcionais | Branch/fetch conferidos, `0 0` em `2a6637a`; sem commit/push da tarefa |
| 2026-12-03 | Instruções de continuidade anteriores registradas, observado no início da consulta sobre clone | `b127021` — `docs: detalha sincronizacao entre computadores e retomada no Codex` |
| 2026-12-03 | Orientação de diagnóstico para erro remote-https no Windows 11 da outra máquina; somente status atualizado | Sem acesso à instalação afetada; aguardando versão/caminhos do Git, base `b127021` |
| 2026-12-03 | Registro do diagnóstico anterior observado no clone deste computador | `5c5157c` — `docs: registra diagnostico do erro remote-https no Windows` |
| 2026-12-03 | Retomada: leitura integral de AGENTS/status/README, conferência de clone, branch, remoto e fetch; nenhum avanço necessário. Somente este status atualizado | Árvore inicialmente limpa, `HEAD`/remoto em `5c5157c`, comparação `0 0`; sem commit/push, integração ou deploy |

## Bugs e problemas conhecidos

As prioridades são uma avaliação técnica inicial, sujeita à triagem do usuário. As soluções são propostas **ainda não aprovadas para implementação**. As limitações do script anexado foram analisadas e testadas apenas em memória; não houve consulta a dados reais nem comprovação de exposição no serviço publicado.

| ID / prioridade | Descrição e evidência | Impacto | Status / possível solução |
| --- | --- | --- | --- |
| B01 / P1 — Alta | `push()` aplica a resposta usando `S` e `level` globais, sem conferir o nível de origem. Reproduzido com API simulada: iniciar save em Wolf Cubs, mudar estado para Advanced e resolver resposta; o resumo de pontos é persistido na chave Advanced | Resposta de uma operação anterior pode alterar resumo/estado do nível atual. `enter()` também usa estado global e precisa de revisão | Confirmado em simulação para `push()`; ocorrência real não medida. Proposta: associar operação à identidade/nível e ignorar/cancelar respostas obsoletas |
| B02 / P1 — Alta | `save()` persiste e agenda envio sem marcar `S.dirty`; a marca só fica verdadeira no erro de `push()`. Ausência da marca reproduzida antes do envio; `resume()` prefere dias remotos quando a marca é falsa | Ao recarregar/sair antes do envio ou durante uma reconexão, alterações ainda não sincronizadas podem ser sobrescritas. Perda real não reproduzida | Janela de risco confirmada no código e na simulação. Proposta: marcar alterações pendentes imediatamente e confirmar a versão efetivamente salva |
| B03 / P1 — Alta | PIN em texto legível no navegador e na coluna E do script recebido; comparação direta, sem limite explícito de tentativas ou recuperação/troca de PIN no arquivo | Quem tem acesso ao perfil do navegador ou à planilha pode ler o PIN. Código não demonstra proteção contra tentativas repetidas; controles externos e versão publicada não confirmados | Confirmado no cliente e script recebido; sem auditoria do serviço real. Proposta: avaliar sessão/autenticação, minimização de dados e controles do servidor com a organização |
| B04 / P2 — Média | Documento antes sem doctype, charset, viewport padrão ou idioma; em tela móvel de 390px, Chrome reproduziu largura de 980px e escala de 0,398 | Informações e controles reduzidos a aproximadamente 40% do tamanho; layout móvel não era aplicado como esperado | Resolvido nesta tarefa: estrutura HTML, idioma, charset e viewport restaurados; `CSS1Compat`, largura real e ausência de overflow verificados em 36 cenários. Regras/conteúdo preservados |
| B05 / P2 — Média | `rawSave()` ignora exceções do armazenamento; `load()` só faz validação parcial da estrutura | Falhas de quota/permissão podem ficar silenciosas; dados malformados podem afetar a aplicação | Confirmado por inspeção; cenários de navegador pendentes. Proposta: validar estado e comunicar falhas mantendo compatibilidade |
| B06 / P2 — Média | Reset remove cadastro do estado, mas chama apenas `refresh()`; pontos e campos online podem permanecer visualmente antigos; não há cancelamento explícito de operação pendente | Interface pode indicar dados anteriores após apagar progresso local; reconexão pode recuperar dados existentes no servidor | Suspeita fundamentada na leitura; teste de interação pendente. Proposta: definir comportamento e sincronizar interface/operações sem presumir exclusão remota |
| B07 / P2 — Média | Script disponível apenas por anexo; fora do repositório e sem confirmação da versão publicada, planilha real, ambiente de teste ou recuperação de dados | Não permite reproduzir nem verificar o fluxo completo a partir deste clone | Parcialmente esclarecido: lógica do script analisada e cliente antigo acessível no GitHub Pages; implantação do servidor e processo de publicação não verificados. Proposta: documentar/versionar o servidor em tarefa própria e identificar os serviços sem segredos |
| B08 / P1 — Alta | No script recebido, identidade é nível + sessão + primeiro nome normalizado; teacher não distingue alunos. Confirmado em memória: mudar teacher com outro PIN encontra o cadastro anterior e rejeita o acesso | Alunos com mesmo primeiro nome no mesmo nível/sessão colidem; com mesmo PIN podem compartilhar o estado | Confirmado na lógica recebida; não consultados cadastros reais. Proposta: definir identificador de aluno único com a organização e planejar migração compatível |

Outras limitações: datas e listas estão fixas no código; a interpretação dos rótulos `0–3` e `2–3` não foi confirmada com a organização. Não tratá-los automaticamente como idades. Não há service worker nem garantia de funcionamento offline completo; há apenas persistência local. O mesmo navegador/origem/nível compartilha estado entre alunos.

## Testes e validações

### Executados na configuração documental — 2026-12-01

- Inspeção de todos os arquivos versionados, dos cinco commits/diffs disponíveis, branches, remoto e estado inicial: somente `index.html`, árvore limpa e branch correta.
- `git fetch origin`: concluído com sucesso após execução com permissão de escrita em `.git`; não modificou arquivos de trabalho. Comparação `HEAD...origin/desenvolvimento-henrique`: `0 0`.
- Node.js `v26.14.0`, compilação do bloco JavaScript via `vm.Script`: sintaxe válida.
- Avaliação do script em memória com interface, armazenamento e API simulados: três níveis com listas não vazias; 40 chaves únicas e datas consecutivas de 23/12/2026 a 31/01/2027; categorias válidas; todas as referências de recursos com URL HTTPS cadastrada; identificadores HTML literais únicos.
- Round trip de armazenamento simulado e isolamento por nível: aprovados. Contagem, geração de resumo e extração de respostas de emoções em estado fictício: aprovadas. Estes testes não executam o DOM real.
- B01 reproduzido com resposta atrasada de API simulada; B02 reproduzido quanto à ausência de marca de alteração pendente. Não houve chamada de rede para o Apps Script.
- Na primeira tentativa do roteiro em memória, um literal acentuado foi alterado pelo encoding do pipe PowerShell, causando falha na asserção do resumo. Roteiro corrigido para comparação independente desse literal e executado novamente com sucesso; nenhum arquivo da aplicação precisou mudar.
- Revisão dos quatro arquivos novos: UTF-8 sem caracteres de substituição, fim de linha final, ausência de espaços finais, blocos de código balanceados e links locais válidos. As 11 seções e os seis estados exigidos estão presentes neste status. Identificador do endpoint externo não foi copiado para os documentos.
- O trecho Node.js documentado no README foi extraído e executado com sucesso; `git diff --check` passou. Regras do `.gitignore` conferidas com caminhos fictícios por `git check-ignore --no-index`: ambientes, credenciais, chaves, dados locais e artefatos excluídos; exemplos de ambiente, código e documentação permanecem versionáveis. Nenhum arquivo já rastreado foi identificado como ignorado.
- `git diff --exit-code -- index.html` passou; o hash do arquivo de trabalho e o blob em `HEAD` são idênticos (`1436d10b26eb75bc5ff81adc7a23837bf76695e0`). Estado final: somente os quatro arquivos novos não rastreados; sem commit/push desta tarefa.

### Conferência explicativa — 2026-12-02

- Leitura integral das instruções e deste status, consulta de branch/remoto/Git e `git fetch origin`: branch `desenvolvimento-henrique`, inicialmente limpa e alinhada a `origin/desenvolvimento-henrique` em `2a9faf5` (`0 0`). Documentação da tarefa anterior já registrada e disponível na referência remota.
- Inspeção de `load`, `rawSave`, `doneCount`, `push`, `enter`, `resume` e campos de PIN/sessão: persistência local antes do envio; sincronização condicionada a cadastro online; pontuação recebida do serviço; cliente exige apenas quatro dígitos e não define PIN padrão. Não foi consultado nenhum PIN real.
- Confirmação de limite de evidência: o cliente envia dados ao Apps Script, mas não informa ID da planilha/abas nem comprova onde o servidor grava. A interface prevê tanto criação quanto retorno de cadastro, sem permitir confirmar a política de primeiro PIN, validação ou recuperação.
- `git diff --check` e verificação de ausência de alterações em `index.html`: aprovados. Nenhum teste funcional novo, chamada ao Apps Script ou acesso a dados de alunos foi realizado; resposta fundamentada em inspeção de código.

### Pendentes e limites

- Tentativa inicial de acesso ao Apps Script em 2026-12-02: navegação indisponível, metadados Drive sem resultado e URL do editor não suportada pelo conector. Limitação de leitura do código posteriormente resolvida pelo anexo do usuário; acesso ao editor, implantação publicada e planilha real continuam sem verificação. Não foram alteradas permissões.

- Cobertura atual de navegador: diálogos, preenchimento, seleção, resumo, persistência real e reset local passaram na refatoração e nos ajustes responsivos. Agora há testes geométricos em emulação móvel real e em temas claro/escuro; capturas do tema claro foram inspecionadas. Continuam pendentes auditoria completa de teclado/contraste/leitor de tela, aparelhos físicos/Safari, confirmação do conteúdo da Clipboard, falhas de quota/armazenamento e integração online.
- Não verificados no ambiente real: disponibilidade/conteúdo dos vídeos, controles de acesso, fórmulas de pontos e persistência do Apps Script publicado. Fontes antigas carregadas nas capturas comparativas; DM Sans carregada e verificada no redesign em 2026-12-02. Isso não garante disponibilidade futura. A lógica do script recebido foi verificada conforme a seção abaixo.
- O comando de servidor Python documentado no README não foi executado; Python 3 não foi confirmado neste ambiente. A refatoração usou servidor HTTP Node.js temporário apenas para testes, encerrado ao final.
- Não há suíte de testes versionada nem CI identificada. Os roteiros de diagnóstico foram executados pela linha de comando em memória; não foram adicionados ao repositório.
- `npm --version` encontrou bloqueio de execução de `npm.ps1` no PowerShell. npm não é necessário ao projeto; nenhuma política de execução foi alterada.
- Para reproduzir a verificação de sintaxe e planejar testes funcionais, seguir “Verificação e testes” no README.

### Análise do script recebido — 2026-12-02

- Leitura integral do anexo, comparação do contrato `enter`/`save` com o cliente e compilação via `vm.Script`: sintaxe válida. Não foi adicionado código servidor nem dependência ao projeto.
- Oito cenários aprovados com planilhas simuladas em memória: criação com PIN escolhido; retorno com PIN correto e nome normalizado; rejeição de PIN incorreto; teacher diferente sem identidade distinta; cadastros independentes ao mudar sessão ou nível; cálculo de pontos e persistência em colunas/JSON; interrupção da sequência por dia sem atividade; substituição das respostas anteriores em `Answers`.
- Exemplo fictício validado: cinco dias consecutivos com duas atividades e assinatura em cada dia = 10 pontos por atividades + 5 por assinaturas + 5 por sequência = 20 automáticos; com bônus manual 3, total 23. Fórmula gravada para total e estado JSON conferidos na planilha simulada.
- Fetch remoto concluído; branch `desenvolvimento-henrique` com `0 0` na comparação remota. Alterações locais anteriores neste status foram preservadas. Sem teste em navegador, Apps Script real ou dados de alunos; nenhum commit, push, merge ou deploy executado nesta análise.

### Orientação de commits e mensagem ao autor — 2026-12-02

- Mensagem preparada para o usuário encaminhar ao autor do código, fundamentada na análise de B08; nenhuma mensagem enviada por ferramentas ou em nome do usuário.
- Documentação revisada e `git diff --check` aprovado; `index.html` preservado. Nenhum teste funcional adicional necessário para esta alteração exclusivamente documental. Fetch concluído, sem divergência de commits; mudanças documentais anteriores mantidas.

### Separação dos arquivos — 2026-12-02

- Início: branch `desenvolvimento-henrique`, árvore limpa e `HEAD`/remoto em `91ef348` após fetch (`0 0`). As alterações documentais anteriores já estavam registradas; nenhum arquivo local precisou ser sobrescrito.
- Extração: `styles.css` e `script.js` idênticos aos blocos originais; reconstrução do HTML anterior a partir dos três arquivos aprovada (normalização apenas de finais de linha ao comparar com Git). Nenhuma regra de negócio, dado, chave de armazenamento ou endpoint alterado. Atributos de estilo existentes preservados.
- Sintaxe: `node --check script.js` aprovado. HTML aponta para arquivos existentes e mantém o script depois dos elementos da interface.
- HTTP: página, CSS e JavaScript retornaram 200 com tipos de conteúdo adequados em servidor temporário ligado a `127.0.0.1`.
- Chrome headless, perfil novo: 12 cenários (versão anterior e separada × três níveis × larguras 1280/390). DOM inicial, estilos calculados, estado persistido e resumos coincidiram. Passaram abrir/fechar dia, seleção manual, seleção ao responder, limite de duas atividades, notas, assinatura, contagem, recarga, isolamento por nível, mensagem de cópia/alternativa, reset em dois cliques e retorno à seleção de nível.
- Zero exceções JavaScript e zero requisições POST nos cenários. Fontes externas e Apps Script bloqueados; nenhum dado real ou cadastro online usado. Isso não verifica o servidor publicado nem o carregamento das fontes remotas.
- A primeira tentativa de iniciar o Chrome dentro do sandbox expirou; a execução com permissão de processo fora do sandbox concluiu os cenários. Nenhuma mudança funcional foi necessária para testar.
- Servidor e navegador de teste encerrados. Roteiro e relatório locais em `.tmp/` ignorado; nenhuma dependência ou suíte de testes foi adicionada ao repositório.
- Documentação atualizada para a nova estrutura e comando de sintaxe. Revisão documental e `git diff --check` realizados na entrega; sem commit/push desta tarefa.

### Responsividade e leitura no celular — 2026-12-02

- Início: branch `desenvolvimento-henrique`, árvore limpa, fetch concluído e comparação com `origin/desenvolvimento-henrique` em `5e265b9`: `0 0`.
- Reprodução anterior, Chrome em dispositivo móvel emulado com largura 390: `innerWidth=980`, escala visual aproximada `0,398`, modo `BackCompat`, campos/labels 13,6px e datas 11,52px antes da redução visual.
- Depois: `CSS1Compat`, viewport correspondente à largura de cada aparelho, texto-base móvel 17px, campos/labels 16px, notas/datas 15px e controles maiores. Página, landing e diálogo sem overflow horizontal nos cenários verificados.
- Matriz aprovada: três níveis × seis larguras (320, 360, 390, 430, 768 e 1280) × temas claro/escuro = 36 cenários completos, mais leitura da versão anterior para comparação. O roteiro isola cada cenário em documento novo para não comparar mensagens temporárias de testes anteriores.
- Todos os nós de texto comparados com a base foram preservados; `script.js` permanece idêntico. Funcionalidades verificadas: abrir diálogo, selecionar/responder, limitar a duas atividades, notas, assinatura, resumo, fechar por Escape, recarregar, isolar níveis, mensagem de cópia/alternativa, confirmar reset e voltar à seleção de nível. Cabeçalho do diálogo permaneceu visível na rolagem.
- Servidor HTTP local retornou 200 para HTML/CSS/JS. Zero exceções JavaScript e zero POSTs; Apps Script e fontes remotas bloqueados, perfil temporário com dados fictícios. Sem validação do backend ou da planilha real.
- Capturas antes/depois do topo e calendário, além da captura do diálogo móvel no tema claro, inspecionadas. Relatório/capturas/roteiro em `.tmp/` ignorado; servidor e navegador de teste encerrados. Nenhuma dependência adicionada.
- `node --check script.js`, revisão documental e `git diff --check` aprovados na entrega. Sem commit/push desta tarefa; validação em celular físico e Safari permanece pendente.

### Validação dos cards de recursos — 2026-12-02

- Fetch concluído, branch `desenvolvimento-henrique` sem divergência de commits (`0 0`); os quatro arquivos locais modificados da tarefa anterior foram preservados.
- Chrome com perfil temporário e serviços externos bloqueados: 42 cenários (320/360/390/430/600/768/1280 × claro/escuro × três níveis). Conteúdo e atributos de links comparados ao CSS anterior; cards quadrados em duas colunas até 600px, textos sem cortes e página sem overflow horizontal. Acima de 600px, dimensões/estilos da grade iguais aos anteriores.
- Exemplo em 390px/Wolf Cubs: nove cards de 173 × 173px; altura da grade passou de aproximadamente 1037px para 913px. Captura móvel inspecionada; zero exceções JavaScript e zero POSTs. HTML/JavaScript não foram alterados neste complemento.
- Servidor e navegador encerrados; roteiro, comparação CSS e relatório em `.tmp/` ignorado. Revisão documental e `git diff --check` na entrega; sem commit/push.

### Controle de tema e logo — 2026-12-02

- Início: `desenvolvimento-henrique`, árvore limpa, remoto oficial e fetch concluído; `HEAD`/referência remota em `9457b1b`, comparação `0 0`.
- Logo original encontrada localmente e visualmente conferida com a imagem anexada; cópia binária sem mudanças, PNG RGBA de 644 × 387. No Chrome, imagem carregada por HTTP 200, transparência e proporção verificadas. Capturas móveis claras/escuras inspecionadas.
- Matriz aprovada: 320/390/600/768/1280 × dois estados iniciais do sistema × três níveis = 30 cenários. Cabeçalho/menu sem cortes ou overflow horizontal; botão com altura mínima de 44px. Sistema acompanha mudança do dispositivo, Claro/Escuro prevalecem sobre o sistema e persistem após recarga, voltar a Sistema remove a preferência manual.
- Verificados: teclas de direção, Home/End, Enter, Escape com retorno de foco e Tab; fechar por clique externo; atualização entre duas abas com preferências de sistema diferentes; preferência inválida e falhas simuladas de leitura/gravação local sem exceções.
- Trocar tema não alterou o estado dos alunos; apagar progresso não removeu a preferência visual. Seleção de atividade, assinatura e contagem de dias continuaram funcionando. O bloco preexistente da aplicação foi preservado; somente a lógica de aparência foi acrescentada ao JavaScript.
- `node --check script.js`, documentação e `git diff --check` aprovados na entrega. Zero exceções JavaScript e zero POSTs, serviços externos bloqueados, perfil temporário com dados fictícios; sem acesso à planilha ou API real. Roteiro/relatório/capturas em `.tmp/` ignorado; navegador e servidor encerrados. Sem commit/push.

### Interruptor simplificado e logo sem base — 2026-12-02

- Início: `desenvolvimento-henrique`, árvore limpa, remoto oficial/fetch conferidos e comparação em `cdaea1c`: `0 0`.
- Matriz aprovada: 320/390/768/1280 × sistema claro/escuro/sem preferência × três níveis = 36 cenários. Apenas dois ícones, sem menu; controle acessível e página sem overflow horizontal. Ausência de `matchMedia` testada separadamente, com fallback claro mesmo em sistema emulado escuro.
- Clique e arraste reais de mouse/toque verificados: indicador acompanha posição intermediária, completa para ambos os lados, arraste curto volta ao lado original, cancelamento de toque restaura o estado e não há alternância dupla ao soltar. Toque simples, Enter/Espaço e setas também passaram; movimento reduzido remove a transição.
- Preferência manual persiste após recarga e prevalece sobre o dispositivo; ausência de escolha acompanha mudanças do sistema. Sincronização entre abas, falha de armazenamento e independência do progresso verificadas. A lógica de atividades anterior foi preservada.
- Logo original intacta; estilos da marca/imagem/contêiner transparentes, expondo o background do cabeçalho. Capturas móveis clara/escura inspecionadas. Sem edições no bitmap, dependências, chamadas ao Apps Script ou dados reais.
- Zero exceções JavaScript e zero POSTs; servidor/navegador encerrados. Roteiro/relatório/capturas em `.tmp/` ignorado. Sintaxe, revisão documental e `git diff --check` na entrega; sem commit/push.

### Proposta de identidade e issue — 2026-12-02

- Código do cliente e trecho de identificação do Apps Script recebido reconferidos: servidor busca nome normalizado + nível + sessão; teacher não distingue o cadastro. Cliente salva por nível e mescla estado ao conectar, exigindo avaliação conjunta do isolamento local.
- Referência consultada: [OWASP Authentication Cheat Sheet — User IDs](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html#user-ids), que distingue a identidade única do usuário. Código/username de entrada e fluxo de migração são propostas específicas para este projeto, não requisitos já aprovados. ID não substitui autenticação/autorização.
- Título/descrição em inglês preparados com reprodução usando dados fictícios, impacto, proposta para avaliação e critérios de aceitação, incluindo preservação de dados existentes e revisão de casos ambíguos. Nenhuma issue publicada por ferramentas.
- Branch/remoto/fetch conferidos, árvore inicialmente limpa e `0 0` em `ff9231d`. Sem novos testes funcionais: consulta e documentação apenas; fontes da aplicação preservadas, revisão de diff/formatação realizada na entrega. Sem commit/push.

### Capturas comparativas para aprovação — 2026-12-02

- Início: `desenvolvimento-henrique`, árvore limpa, remoto oficial, fetch concluído e comparação `0 0` em `4a3d015`. Nenhuma integração de branches realizada.
- Referência antiga consultada diretamente no GitHub Pages: HTTP 200, título correspondente e HTML idêntico à `origin/main` em `08e04b6`. Não foi usado apenas um checkout antigo como se fosse produção.
- Entrega privada local: `.local/prints-aprovacao-2026-12-02/`, com 28 PNGs, `ABRIR-COMPARATIVO.html` e `LEIA-ME.txt`; ZIP ao lado da pasta. Duas versões × dois dispositivos × sete telas: início, painel, calendário, recursos, atividade, página completa e tema escuro. Exemplo de nível: Wolf Cubs, atividade de 23 de dezembro, campos vazios e nenhum progresso.
- Chrome em perfil temporário: desktop 1440 × 1000 e celular emulado 390 × 844. Fredoka/Nunito carregadas em todas as capturas finais; zero exceções JavaScript e zero POSTs. Apps Script bloqueado; nenhum cadastro ou dado real utilizado.
- Escala móvel antiga preservada: layout de 980px reduzido para 390px; atual em largura real de 390px. PNGs sem retoques; capturas de página completa têm alturas diferentes. Rolagem das seções limitada pelo tamanho real de cada página.
- Dimensões e integridade dos 28 PNGs e links locais conferidos. Galeria aberta por arquivo local no Chrome: 28 imagens carregadas, seletor mobile/desktop funcionando, sem exceções; amostra dos prints e da galeria inspecionada visualmente. ZIP e revisão final de diff/arquivos conferidos na entrega.
- Navegadores e servidores próprios encerrados. Pasta/ZIP cobertos por `.local/` no `.gitignore`; não acompanham clone/commit/push. Código da aplicação preservado; somente este status alterado entre os arquivos versionados. Capturas não substituem validação em aparelho físico/Safari nem testes do serviço online.

### Repaginação pelo brand kit — 2026-12-02

- Início: leitura de instruções/status, branch `desenvolvimento-henrique`, árvore limpa e remoto oficial. Fetch concluído, `HEAD`/remoto em `b49d842`, comparação `0 0`.
- Documento de referência lido pelo conector Google Drive/Docs, sem editar o documento. Aplicados paleta clara, tipografia DM Sans, raios, sombras e espaçamentos ao contexto do Vacation Bridge. Faixa creme mantém logo legível nos dois temas. Sem bibliotecas, framework, build ou funcionalidades novas.
- `script.js` e PNG original binariamente idênticos à base, verificados por SHA-256 e diff. Conteúdo inicial comparado entre antes/depois em todos os cenários; IDs, controles e funções preservados. Sem migração ou mudanças nas chaves de armazenamento, PIN, sincronização, pontuação ou listas/calendários.
- Matriz geral: 320/360/390/430/600/768/900/1024/1280/1440/1920 × claro/escuro × três níveis = 66 cenários. Textos preservados, DM Sans carregada, imagem original carregada, sem overflow horizontal, ações com pelo menos 48px, tabs dentro da tela, recursos sem cortes e quadrados em duas colunas até 600px.
- Fluxo local exercitado na matriz: dados fictícios, abrir dia, marcar atividade, resposta com seleção automática, limite de duas escolhas, notas/assinatura, contagem e resumo, Escape, recarga, isolamento por nível, feedback de cópia, confirmação/reset e retorno à seleção de níveis. Clipboard teve feedback verificado, sem leitura do conteúdo copiado. Nenhum cadastro online utilizado.
- Checagem focada final: 320 × 844, 768 × 1024, 1440 × 900 e 844 × 390, nos dois temas. Contraste dos textos avaliados em estados inicial/concluído e diálogo aprovado após ajustar apresentação dos números sobre verde/laranja; não equivale a auditoria completa de acessibilidade. Modal cabe em paisagem e retrato, sem overflow horizontal. Enter/setas, arraste real de mouse, preferência após recarga e movimento reduzido aprovados.
- Zero exceções JavaScript e zero POSTs nos testes e capturas; Apps Script bloqueado, Chrome em perfis temporários sem dados reais. Nenhuma validação do servidor publicado, aparelho físico ou Safari. Servidores e navegadores próprios encerrados.
- 14 capturas finais limpas em `.local/redesign-brand-kit-2026-12-02/redesign/`, desktop/mobile, claro/escuro, início/painel/calendário/recursos/diálogo/página completa. Prints anteriores preservados. Amostra final e capturas de tablet inspecionadas; artefatos/roteiros/relatórios ignorados pelo Git. Um comando auxiliar de captura falhou por aspas no PowerShell; corrigido usando arquivo Node local, sem impacto no cliente.
- Sintaxe JavaScript, revisão dos diffs, documentação, links locais, exclusões e `git diff --check` conferidos na entrega. Sem commit, push, merge ou deploy.

### Paleta dark atualizada e correção da logo — 2026-12-02

- Início: cinco arquivos modificados da repaginação anterior preservados; branch autorizada, remoto oficial, fetch concluído e comparação `0 0` em `b49d842`. Estado local anterior copiado para `.tmp/` para comparar as alterações incrementais.
- Documento do brand kit relido integralmente pelo Google Drive/Docs. A nova seção inclui paleta, tokens, estados, sombras e diretrizes de logo para Dark Mode. Nenhuma edição no documento ou chamada a dados de alunos.
- Somente CSS e documentação ajustados nesta continuação. Tokens dark conforme o guia; cabeçalho elevado `#30233D`, interruptor escuro, foco amarelo e hover `#D2B1EF`. A área creme temporária da logo foi removida após pedido expresso do usuário; sem filtros ou recoloração do PNG.
- 32 cenários: larguras 320/390/768/1440 × dois temas × início/três níveis. Cabeçalho e controle sem overflow/sobreposição, dimensões preservadas, logo original carregada, sem fundo em imagem/contêiner/pseudo-elemento. Tokens reais conferidos no Chrome; preferência inicial do sistema, escolha manual, recarga, foco, hover e independência do progresso verificados.
- Comparação de pixels do conteúdo claro antes/depois em 390 e 1440px sem diferenças, excluindo apenas a faixa de scrollbar nativa. A comparação inicial de PNGs integrais detectou o desvanecimento dessa scrollbar; delimitada a área útil para evitar falso positivo. Um comando auxiliar com aspas no PowerShell também foi corrigido sem impacto na aplicação.
- Oito cenários focados de contraste textual e modal nos dois temas (incluindo paisagem), Enter/setas, arraste real de mouse, persistência e movimento reduzido aprovados. Não representa auditoria completa de acessibilidade nem avaliação de cada cor do bitmap da logo. Zero exceções JavaScript e zero POSTs; Apps Script bloqueado e perfil limpo.
- Quatro prints finais em `.local/dark-kit-2026-12-02/`: 390/1440, claro/escuro; capturas escuras inspecionadas e confirmadas sem a base clara. Artefatos ignorados pelo Git, servidores e navegadores próprios encerrados. HTML, JavaScript e PNG preservados nesta continuação; sintaxe/diff/documentação conferidos na entrega. Sem commit, push, merge ou deploy.

### Dependência do Apps Script para corrigir nomes — 2026-12-02

- Reinspecionados o cliente e o `codigo.gs` recebido por anexo: servidor encontra cadastro por nível + sessão + nome normalizado; PIN é validado depois de encontrar a linha. A aba Answers usa a mesma composição como chave. Portanto, PIN diferente não cria identidade independente para homônimos.
- Solução por identificador único exige mudar busca/gravação/Answers no Apps Script e o contrato do cliente, além de isolar armazenamento local por aluno. Trocar apenas rótulo/campo do site não resolve a identificação no servidor. Nome completo pode reduzir coincidências, mas não garante unicidade. Registros existentes exigem migração planejada para preservar progresso.
- Consulta apenas; nenhuma mudança funcional, na planilha ou na implantação. Sem testes novos de execução; evidência por inspeção, mantendo o limite de que o anexo não comprova a versão efetivamente publicada. Branch/remoto/fetch conferidos, árvore inicialmente limpa e `0 0` em `79661e2`; revisão de diff/formatação na entrega. Somente este status modificado; sem commit/push.

### Novas capturas da interface atual — 2026-12-02

- Branch autorizada, árvore inicialmente limpa, remoto oficial e fetch concluído; `HEAD`/remoto em `9a8010c`, comparação `0 0`. Código e capturas anteriores preservados.
- Entrega em `.local/capturas-interface-atual-2026-12-02/`: 24 PNGs, `ABRIR-GALERIA.html` e `LEIA-ME.txt`; ZIP ao lado da pasta. Desktop 1440 × 1000 e mobile emulado 390 × 844, cada um com claro/escuro e seis telas: início, painel, calendário, recursos, atividade e página completa. Exemplo Wolf Cubs, atividade de 23 de dezembro; campos vazios e nenhum progresso.
- Chrome em perfil temporário, fontes DM Sans carregadas. Tema/cor do cabeçalho, transparência da logo e ausência de pseudo-elemento de proteção conferidos em todas as capturas; PNGs íntegros e dimensões verificadas. Zero exceções JavaScript e zero POSTs; Apps Script bloqueado e sem dados reais.
- Galeria aberta por arquivo local: 24 imagens carregadas, seleção mobile/desktop funcionando e links válidos; galeria e amostra do dark inspecionadas visualmente. ZIP com 26 arquivos conferidos por hash contra os originais. Pasta/ZIP ignorados pelo Git. Navegador e servidor próprios encerrados.
- Apenas documentação alterada no versionamento; revisão de diff/formatação e ausência de mudanças funcionais conferidas na entrega. Capturas são emulações, não validação de aparelhos físicos/Safari ou integração online. Sem commit, push, merge ou deploy.

### Alternância entre computadores e retomada no Codex — 2026-12-02

- Branch autorizada, árvore inicialmente limpa, remoto oficial e fetch concluído; `HEAD`/remoto em `2a6637a`, comparação `0 0`. Código e documentação anteriores já disponíveis no remoto; prints e ZIPs continuam locais/ignorados.
- README ampliado com clonagem inicial por referência à seção existente, consulta de estado/remoto, fast-forward somente com árvore limpa e sem commits locais exclusivos, parada em divergência e rotina de commit/push autorizado antes de trocar de máquina. Nenhum desses comandos de integração/escrita no Git foi executado nesta tarefa.
- Prompt de retomada preparado: ler AGENTS/status/README, diagnosticar branch e sincronização, preservar arquivos, seguir regras/identidade visual, testar mudanças e manter documentação. Pendências não viram tarefas automaticamente. Documento oficial de AGENTS.md consultado; contextos de ferramentas/contas devem ser conferidos no novo ambiente.
- Apenas README e este status alterados. Revisão de comandos, links locais, UTF-8, diff e `git diff --check` na entrega; sem testes funcionais novos, clone em outra máquina, commit/push, merge ou deploy. Anexos, `codigo.gs`, `.local/`, `.tmp/` e progresso de alunos não acompanham o clone.

### Erro remote-https na outra máquina — 2026-12-03

- Usuário relatou que o clone pela URL HTTPS falhou com `git: 'remote-https' is not a git command` e confirmou Windows 11. O comando de clone fornecido continua correto. Instalação incompleta, execução de outra distribuição do Git ou configuração do caminho dos auxiliares são hipóteses; nenhuma causa confirmada.
- Documentação oficial consultada: [git --exec-path e GIT_EXEC_PATH](https://git-scm.com/docs/git) e [instalador do Git para Windows](https://git-scm.com/install/windows). Orientados `git --version`, `where.exe git` e `git --exec-path` no PowerShell da máquina afetada para identificar a instalação em uso. Não instruída remoção de arquivos, modificação de autenticação ou desativação de TLS.
- Retorno do usuário: Git `2.43.0.windows.1`, executável em `C:\Program Files\Git\cmd\git.exe` e auxiliares em `C:/Program Files/Git/mingw64/libexec/git-core`. São caminhos padrão compatíveis entre si; isso não confirma integridade/execução do helper ou de suas dependências. Recomendado atualizar/reinstalar o pacote completo pelo instalador oficial, reabrir editor/terminais e testar acesso por `git ls-remote --heads` na branch autorizada antes de repetir o clone. Reparo ainda não executado/confirmado na máquina afetada; a idade da versão não comprova a causa.
- Nenhum comando de diagnóstico/reparo foi executado na outra máquina por ferramentas; dependemos das saídas do usuário. Neste computador: branch autorizada, árvore inicialmente limpa, remoto oficial, fetch concluído e comparação `0 0` em `b127021`. Somente este status alterado; aplicação/configurações preservadas. Revisão documental/diff na entrega, sem testes funcionais, commit/push, merge ou deploy.

### Retomada neste computador — 2026-12-03

- Repositório localizado em `C:\Users\gotoh\Desktop\joyful-village-vacation-bridge\joyful-village-vacation-bridge`; a pasta aberta é sua pasta pai. Comandos Git executados na raiz do clone após identificar essa estrutura. Leitura integral de `AGENTS.md`, deste status e README, além de conferência do `.gitignore` e referências do cliente.
- Git `2.56.1.windows.2`; branch `desenvolvimento-henrique`, remoto de leitura/escrita oficial e árvore inicialmente limpa, sem arquivos modificados/não rastreados ou entradas de conflito. O primeiro fetch falhou por indisponibilidade de rede no sandbox; repetido com acesso à rede permitido, concluiu com sucesso.
- Após `git fetch origin`, `HEAD` e `origin/desenvolvimento-henrique` em `5c5157c55d531077a5988010b20e2444c2f04f19`; `git rev-list --left-right --count HEAD...origin/desenvolvimento-henrique` retornou `0 0`. Diagnóstico apresentado antes de qualquer integração; fast-forward desnecessário. Nenhum checkout, stash, descarte, rebase ou merge executado.
- `node --check script.js` aprovado com Node.js `v26.13.1`. Conferência estática de referências HTML/CSS/JavaScript, tokens dark, DM Sans e chaves de armazenamento compatível com os documentos. Revisão documental, links locais, UTF-8, formatação, `git diff --check` e preservação dos arquivos da aplicação conferidos no encerramento.
- Tarefa exclusivamente de retomada/documentação: sem novos testes de navegador, integração online ou dados de alunos. Acesso HTTPS ao GitHub funcional neste clone; causa e procedimento de reparo da falha anterior continuam sem confirmação. Capturas, ZIPs, roteiros locais e anexo do servidor não estão presentes neste clone.
- Somente este status alterado, sem commit, push ou deploy. B01–B03, B05–B06 e B08 permanecem propostas sem autorização de implementação; aguardar a próxima tarefa do usuário.

## Próximas tarefas



As correções abaixo são **propostas para priorização, ainda sem autorização de implementação**; não constituem novos requisitos de negócio.

| Prioridade | Próxima ação proposta | Dependência |
| --- | --- | --- |
| P0 — Crítica | Nenhuma ocorrência crítica comprovada nesta análise | Reclassificar se houver evidência de exposição ou perda de dados real |
| P1 — Alta | Definir e corrigir associação de respostas online ao nível/identidade (B01) e controle de alterações pendentes (B02) | Escolha da próxima tarefa; testes isolados e posterior validação de integração |
| P1 — Alta | Revisar armazenamento/tentativas/recuperação de PIN (B03) e colisão de primeiro nome (B08) | Escolha da próxima tarefa, definição de identidade com a organização e ambiente de teste isolado |
| P2 — Média | Confirmar responsáveis, processo de deploy e ambiente de teste; documentar contrato/regras online (B07). GitHub Pages acessível identificado nesta tarefa | Informações da organização |
| P2 — Média | Avaliar falhas de armazenamento e reset conectado (B05–B06); validar em aparelho físico/Safari e ampliar acessibilidade | Tarefa correspondente e dados fictícios; B04 resolvido no ajuste responsivo |
| P3 — Baixa | Avaliar verificações automatizadas proporcionais | Proposta futura; nenhuma dependência nova aprovada. Separação do arquivo único atendida nesta tarefa |

## Configuração de ambiente

- Git e navegador moderno bastam para obter o código e abrir a aplicação. Servidor estático é opcional; Python 3 serve como exemplo no README. Node.js é opcional para análise de sintaxe e lógica.
- Não executar `npm install`: não há manifesto de pacotes. Não há instalação de dependências do projeto. Manter `index.html`, `styles.css` e `script.js` juntos; usar `node --check script.js` para verificar sintaxe sem chamar a API.
- Não há variáveis de ambiente obrigatórias, `.env.example`, configuração por ambiente ou backend local. O endpoint é constante no cliente; não incluir segredos em HTML/JavaScript.
- Para testar localmente, usar dados fictícios, perfil limpo e bloqueio das requisições ao Apps Script quando for necessário isolamento. Não reutilizar cadastros reais; abrir um nível com cadastro local já salvo pode reconectar automaticamente.
- Progresso depende da origem e do perfil do navegador; clone, commit e push não transferem `localStorage`. Não colocar exports de alunos no Git. Não há procedimento de migração de dados validado.
- Google Fonts, YouTube e Apps Script dependem de rede e de serviços externos. Apenas o cliente é reproduzível a partir deste clone. A cópia do Apps Script analisada foi recebida por anexo e não está versionada; requer planilha vinculada, serviços `SpreadsheetApp`, `LockService` e `ContentService`. Os comentários do arquivo descrevem publicação de web app executando como proprietário com acesso “Anyone”, mas a configuração efetivamente publicada não foi verificada e nenhum deploy está autorizado.
- Referência publicada acessível no GitHub Pages, conforme a seção de arquitetura; configuração/processo de deploy ainda não confirmados. Não executar publicação sem autorização expressa.
- `.gitignore` cobre ambientes locais, chaves/credenciais em padrões comuns, dados e backups em pastas locais e artefatos. Não elimina a necessidade de revisar cada arquivo antes de commit.
- Não foram criados `.env.example` (sem suporte a variáveis) ou `CHANGELOG.md` (histórico operacional neste arquivo e no Git é suficiente nesta fase).

## Ponto de retomada

- **Última tarefa:** retomar neste computador, recuperar integralmente o contexto e conferir branch, remoto, estado local e sincronização após fetch.
- **Estado da entrega:** clone encontrado na subpasta de mesmo nome, branch autorizada e remoto oficial confirmados; árvore inicialmente limpa e `0 0` após fetch em `5c5157c`. Nenhuma atualização a integrar. Somente este status atualizado; aplicação preservada, sem commit/push, merge ou deploy.
- **Concluído:** governança, análises e testes anteriores; leitura do brand kit e repaginação visual com validação local, conforme os resultados e limites registrados acima.
- **Ainda precisa ser feito:** validar em celular físico/Safari e ampliar auditoria de acessibilidade; confirmar implantação/planilha e ambiente de teste para o fluxo online. PIN, abas e fórmula estão esclarecidos para a cópia recebida. B04 resolvido; B01–B03, B05–B06 e B08 permanecem propostas sem implementação.
- **Bloqueios:** nenhum para continuar o trabalho local solicitado. Falta de identificação do Apps Script/planilha/ambiente de teste continua limitando validação online. Fetch HTTPS funciona neste clone; a causa do erro remote-https anterior e o reparo realizado não foram confirmados.
- **Próxima ação recomendada:** aguardar a próxima tarefa do usuário, sem implementar pendências automaticamente. Identidade/migração continuam propostas sem implementação. Commit sugerido para este registro: `docs: registra retomada e sincronizacao neste computador`.
- **Git no momento desta atualização:** HEAD `5c5157c55d531077a5988010b20e2444c2f04f19`; branch `desenvolvimento-henrique` alinhada à referência remota após fetch (`0 0`); somente este status modificado, sem commit/push. Revalidar no início da próxima sessão.
- **Continuidade em outro computador:** código e instruções disponíveis no remoto em `5c5157c`; este registro de retomada permanece local até commit/push autorizados. Prints/ZIP/roteiros de sessões anteriores e anexo do servidor não estão neste clone e exigem transferência separada. Manter HTML/CSS/JavaScript e `assets/`; progresso do navegador não acompanha o Git.
- **Para a próxima sessão:** ler integralmente `AGENTS.md` e este arquivo; conferir branch/estado/remoto, fazer fetch quando possível, revisar diferenças e só então retomar. Não repetir testes como se comprovassem o servidor real.
