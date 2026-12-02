# Estado do projeto — Joyful Village Vacation Bridge

## Informações gerais

| Campo | Registro |
| --- | --- |
| Projeto / organização | Joyful Village Vacation Bridge / Joyful Village |
| Objetivo | Apoiar a prática de inglês nas férias por meio de atividades diárias por nível, acompanhamento e resumo para o Village |
| Repositório oficial | https://github.com/JoyfulVillage23/joyful-village-vacation-bridge |
| Última atualização | 2026-12-02 14:19:40 -03:00 — America/Sao_Paulo |
| Branch de trabalho registrada | `desenvolvimento-henrique` |
| Base analisada | `08e04b65b26b60c05d96a02bbe3bffbbebceed8a` |
| HEAD no início da tarefa atual | `91ef348` — documentação de cadastro e orientação de commits; base da separação dos arquivos |
| Fase atual | Separação local do cliente em HTML, CSS e JavaScript concluída e verificada; regras e comportamento preservados |

## Resumo executivo

O repositório continha somente `index.html` e cinco commits disponíveis, com mensagens genéricas “Add files via upload”. O cliente reúne interface, estilos, dados e integração externa em um único arquivo. Há três níveis, cinco categorias e 40 dias de atividades entre 23/12/2026 e 31/01/2027, com progresso local e código de sincronização online.

Na tarefa de 2026-12-01 foram preparados `AGENTS.md`, `PROJECT_STATUS.md`, `README.md` e `.gitignore`. Os arquivos foram posteriormente registrados no commit `2a9faf5`, disponível na branch local e na referência remota conferida em 2026-12-02. Nenhum comportamento do cliente foi alterado. As verificações de lógica em Node.js usam armazenamento, elementos de interface e API simulados em memória; não equivalem a testes no navegador ou no servidor real.

Na consulta de 2026-12-02, após `git fetch origin` bem-sucedido, `HEAD` e `origin/desenvolvimento-henrique` estavam em `2a9faf5`, com zero commits exclusivos de cada lado e árvore inicialmente limpa. A tarefa atual esclarece armazenamento, medição de progresso e PIN por leitura do cliente; apenas este status foi atualizado. Nenhum commit, push, merge ou deploy foi executado pelo agente nesta consulta.

Em consulta posterior no mesmo dia, o usuário forneceu o link do editor de um projeto Apps Script e informou ter localizado `codigo.gs`. O conteúdo não ficou acessível: navegação indisponível e conector Drive sem suporte à URL do editor, com consulta por identificador também sem resultado. Não foi possível confirmar o código, sua vinculação ao endpoint do cliente ou a planilha. Após fetch, a branch estava limpa e alinhada ao remoto em `e651cc4`, que já registra a explicação anterior; somente este status foi atualizado nesta tentativa.

Em seguida, o usuário forneceu o conteúdo de `codigo.gs` por anexo. A análise confirmou, para esse código, gravação na planilha vinculada, abas por nível e `Answers`, escolha do PIN no primeiro cadastro e fórmula de pontos. Oito cenários de lógica passaram com planilhas simuladas em memória, sem chamadas externas. A versão efetivamente publicada no endpoint e a identidade da planilha real continuam sem confirmação. O script não foi copiado para o repositório; somente este status foi atualizado, preservando alterações documentais locais da tentativa anterior.

Na tarefa atual, o usuário solicitou separar o arquivo único. O bloco CSS foi extraído para `styles.css` e o JavaScript para `script.js`, com conteúdo idêntico ao original; `index.html` passou a carregar ambos por caminhos relativos, mantendo o script ao final do documento. Os atributos de apresentação existentes e os estilos dinâmicos do JavaScript foram preservados. `AGENTS.md` e README refletem a estrutura nova. Doze cenários no Chrome compararam a versão anterior e a separada, nos três níveis e nas larguras 1280/390, com estilos calculados e estado iguais, sem exceções JavaScript nem POSTs. Sem commit, push, merge ou deploy desta tarefa.

## Arquitetura e tecnologias

- **Cliente:** `index.html` contém a estrutura da interface; `styles.css` reúne o antigo bloco de estilos; `script.js` contém dados, regras, integração e funções encapsuladas em uma IIFE. Roteamento pelo hash da URL, SVGs gerados pelo JavaScript e atributos de apresentação preexistentes preservados. CSS carregado por link relativo; script clássico carregado ao final do HTML, após o diálogo. Sem framework, módulos ou build.
- **Dados:** `LEVELS` contém listas e recursos; `DEC`, `JAN` e `DAYS` definem o calendário fixo. Wolf Cubs tem 49 atividades e 9 referências de recursos; Wolves, 46 e 4; Wolves 4 & Advanced, 47 e 3. São 12 URLs distintas no mapa de recursos.
- **Estado local:** `S`, persistido em `localStorage` como `vb2026-<nível>`, reúne nome, teacher, dias, respostas, notas, assinaturas e, após conexão, dados de acesso e resumo de pontos. Isolamento por nível; não por aluno.
- **Conclusão de dia:** pelo menos uma atividade selecionada. A assinatura não é exigida para essa contagem. A interface limita a seleção a duas atividades; escrever uma resposta pode selecionar a atividade automaticamente.
- **Integração:** `fetch` com POST de JSON para um endpoint Google Apps Script já configurado no cliente. Ações `enter` e `save`; respostas esperadas incluem `ok`, `state.days` e `summary`. Cadastro exige primeiro nome, teacher, sessão e PIN de quatro dígitos. O salvamento automático usa atraso de 1,5 segundo.
- **Servidor fornecido por anexo:** código Google Apps Script, ainda fora do repositório. `doPost` recebe JSON e usa `LockService` para serializar operações. `SpreadsheetApp.getActiveSpreadsheet()` aponta para a planilha vinculada; nenhum ID de planilha é informado no código. O conteúdo recebido não comprova a versão publicada no endpoint do cliente.
- **Persistência do servidor no código recebido:** abas `Wolf Cubs`, `Wolves` e `Wolves 4 & Advanced`, criadas quando necessárias. Cada cadastro ocupa uma linha, com identificação, PIN na coluna E, indicadores, bônus do professor na K, total na L e estado completo em JSON na O, oculta pela interface da planilha. `Answers` guarda respostas escritas, substituindo as linhas daquele cadastro a cada salvamento; não é histórico de versões. A constante `SHEET_NAME = 'Progress'` não é utilizada.
- **Identidade e PIN no código recebido:** nível + sessão + nome normalizado sem distinção entre maiúsculas/minúsculas. Teacher não distingue o cadastro. Se a identidade ainda não existe, `enter` grava os quatro dígitos escolhidos pelo usuário; se existe, exige igualdade com o PIN salvo. PIN em texto legível; sem ação de recuperação/troca ou controle explícito de tentativas neste arquivo.
- **Pontos:** o cliente exibe os valores retornados pelo serviço. O script recebido soma 1 por atividade (até duas/dia), 1 por dia com atividade e assinatura não vazia, 5 por bloco completo de cinco dias consecutivos com atividade e o bônus manual da teacher. A fórmula na coluna L é J + K. A sequência considera o calendário fixo, não comprova realização física das atividades ou sua data real. A regra foi testada em memória; integração publicada não verificada.
- **Outros serviços:** Google Fonts (Fredoka/Nunito); links para vídeos e playlists no YouTube; Clipboard para cópia, com alternativa de seleção manual.
- **Estrutura:** três arquivos de aplicação (`index.html`, `styles.css`, `script.js`) e quatro de documentação/configuração local, detalhados no README. Os três arquivos do cliente precisam acompanhar qualquer cópia ou publicação autorizada. Sem `package.json`, lockfile, build ou dependências instaláveis declaradas.
- **Hospedagem e deploy:** pendentes de confirmação. Não há workflows, configuração de provedor, domínio ou script de deploy nos arquivos/histórico disponíveis. A integração Apps Script não identifica onde o cliente está hospedado.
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
| Responsividade, tema escuro e acessibilidade | Necessita revisão | Estilos calculados nas larguras 1280/390 iguais à versão anterior; auditoria visual, tema escuro, teclado/leitor de tela e dispositivos reais pendentes |
| Separação HTML/CSS/JavaScript | Concluído | Extração fiel, sintaxe, HTTP 200 e comparação de DOM/estilos/estado em 12 cenários Chrome; integração real não acessada |
| Governança e documentação inicial | Concluído | Quatro arquivos registrados em `2a9faf5`, disponível na referência remota; atualizações deste status da análise atual ainda locais |
| Identificação da hospedagem/deploy e ambiente de teste | Aguardando definição | Requer informações da organização; nenhuma configuração local comprova o processo |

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

## Bugs e problemas conhecidos

As prioridades são uma avaliação técnica inicial, sujeita à triagem do usuário. As soluções são propostas **ainda não aprovadas para implementação**. As limitações do script anexado foram analisadas e testadas apenas em memória; não houve consulta a dados reais nem comprovação de exposição no serviço publicado.

| ID / prioridade | Descrição e evidência | Impacto | Status / possível solução |
| --- | --- | --- | --- |
| B01 / P1 — Alta | `push()` aplica a resposta usando `S` e `level` globais, sem conferir o nível de origem. Reproduzido com API simulada: iniciar save em Wolf Cubs, mudar estado para Advanced e resolver resposta; o resumo de pontos é persistido na chave Advanced | Resposta de uma operação anterior pode alterar resumo/estado do nível atual. `enter()` também usa estado global e precisa de revisão | Confirmado em simulação para `push()`; ocorrência real não medida. Proposta: associar operação à identidade/nível e ignorar/cancelar respostas obsoletas |
| B02 / P1 — Alta | `save()` persiste e agenda envio sem marcar `S.dirty`; a marca só fica verdadeira no erro de `push()`. Ausência da marca reproduzida antes do envio; `resume()` prefere dias remotos quando a marca é falsa | Ao recarregar/sair antes do envio ou durante uma reconexão, alterações ainda não sincronizadas podem ser sobrescritas. Perda real não reproduzida | Janela de risco confirmada no código e na simulação. Proposta: marcar alterações pendentes imediatamente e confirmar a versão efetivamente salva |
| B03 / P1 — Alta | PIN em texto legível no navegador e na coluna E do script recebido; comparação direta, sem limite explícito de tentativas ou recuperação/troca de PIN no arquivo | Quem tem acesso ao perfil do navegador ou à planilha pode ler o PIN. Código não demonstra proteção contra tentativas repetidas; controles externos e versão publicada não confirmados | Confirmado no cliente e script recebido; sem auditoria do serviço real. Proposta: avaliar sessão/autenticação, minimização de dados e controles do servidor com a organização |
| B04 / P2 — Média | Ausência de `<!doctype html>`, `meta charset`, viewport padrão e atributo de idioma no documento atual; remoção de parte dessa estrutura aparece em `8b0fdfe` | Risco de modo de renderização legado, codificação dependente de contexto, layout móvel e acessibilidade inadequados | Confirmado por inspeção; efeitos visuais não medidos. Proposta: restaurar estrutura HTML e testar sem alterar o design |
| B05 / P2 — Média | `rawSave()` ignora exceções do armazenamento; `load()` só faz validação parcial da estrutura | Falhas de quota/permissão podem ficar silenciosas; dados malformados podem afetar a aplicação | Confirmado por inspeção; cenários de navegador pendentes. Proposta: validar estado e comunicar falhas mantendo compatibilidade |
| B06 / P2 — Média | Reset remove cadastro do estado, mas chama apenas `refresh()`; pontos e campos online podem permanecer visualmente antigos; não há cancelamento explícito de operação pendente | Interface pode indicar dados anteriores após apagar progresso local; reconexão pode recuperar dados existentes no servidor | Suspeita fundamentada na leitura; teste de interação pendente. Proposta: definir comportamento e sincronizar interface/operações sem presumir exclusão remota |
| B07 / P2 — Média | Script agora disponível apenas por anexo; ainda fora do repositório e sem confirmação de versão publicada, planilha real, hospedagem do cliente, ambiente de teste ou recuperação de dados | Não permite reproduzir nem verificar o fluxo completo a partir deste clone | Parcialmente esclarecido: lógica do script analisada, implantação não verificada. Proposta: documentar/versionar o servidor em tarefa própria e identificar os serviços sem segredos |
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

- Cobertura atual de navegador: diálogos, preenchimento, seleção, resumo, persistência real e reset local passaram na refatoração abaixo. Continuam pendentes teclado/leitor de tela, dispositivos móveis reais, auditoria visual/tema escuro, confirmação do conteúdo da Clipboard, falhas de quota/armazenamento e integração online.
- Não verificados no ambiente real: disponibilidade/conteúdo dos vídeos, carregamento de fontes, controles de acesso, fórmulas de pontos e persistência do Apps Script publicado. A lógica do script recebido foi verificada conforme a seção abaixo.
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

## Próximas tarefas

As correções abaixo são **propostas para priorização, ainda sem autorização de implementação**; não constituem novos requisitos de negócio.

| Prioridade | Próxima ação proposta | Dependência |
| --- | --- | --- |
| P0 — Crítica | Nenhuma ocorrência crítica comprovada nesta análise | Reclassificar se houver evidência de exposição ou perda de dados real |
| P1 — Alta | Definir e corrigir associação de respostas online ao nível/identidade (B01) e controle de alterações pendentes (B02) | Escolha da próxima tarefa; testes isolados e posterior validação de integração |
| P1 — Alta | Revisar armazenamento/tentativas/recuperação de PIN (B03) e colisão de primeiro nome (B08) | Escolha da próxima tarefa, definição de identidade com a organização e ambiente de teste isolado |
| P2 — Média | Confirmar hospedagem, URL oficial, responsáveis, processo de deploy e ambiente de teste; documentar contrato/regras online (B07) | Informações da organização |
| P2 — Média | Avaliar estrutura HTML, falhas de armazenamento e reset (B04–B06); executar testes no navegador | Autorização para a tarefa funcional correspondente e dados fictícios |
| P3 — Baixa | Avaliar verificações automatizadas proporcionais | Proposta futura; nenhuma dependência nova aprovada. Separação do arquivo único atendida nesta tarefa |

## Configuração de ambiente

- Git e navegador moderno bastam para obter o código e abrir a aplicação. Servidor estático é opcional; Python 3 serve como exemplo no README. Node.js é opcional para análise de sintaxe e lógica.
- Não executar `npm install`: não há manifesto de pacotes. Não há instalação de dependências do projeto. Manter `index.html`, `styles.css` e `script.js` juntos; usar `node --check script.js` para verificar sintaxe sem chamar a API.
- Não há variáveis de ambiente obrigatórias, `.env.example`, configuração por ambiente ou backend local. O endpoint é constante no cliente; não incluir segredos em HTML/JavaScript.
- Para testar localmente, usar dados fictícios, perfil limpo e bloqueio das requisições ao Apps Script quando for necessário isolamento. Não reutilizar cadastros reais; abrir um nível com cadastro local já salvo pode reconectar automaticamente.
- Progresso depende da origem e do perfil do navegador; clone, commit e push não transferem `localStorage`. Não colocar exports de alunos no Git. Não há procedimento de migração de dados validado.
- Google Fonts, YouTube e Apps Script dependem de rede e de serviços externos. Apenas o cliente é reproduzível a partir deste clone. A cópia do Apps Script analisada foi recebida por anexo e não está versionada; requer planilha vinculada, serviços `SpreadsheetApp`, `LockService` e `ContentService`. Os comentários do arquivo descrevem publicação de web app executando como proprietário com acesso “Anyone”, mas a configuração efetivamente publicada não foi verificada e nenhum deploy está autorizado.
- Sem configuração conhecida de hospedagem/deploy; confirmar antes de documentar ou executar publicação.
- `.gitignore` cobre ambientes locais, chaves/credenciais em padrões comuns, dados e backups em pastas locais e artefatos. Não elimina a necessidade de revisar cada arquivo antes de commit.
- Não foram criados `.env.example` (sem suporte a variáveis) ou `CHANGELOG.md` (histórico operacional neste arquivo e no Git é suficiente nesta fase).

## Ponto de retomada

- **Última tarefa:** separar o cliente em HTML, CSS e JavaScript, preservando comportamento.
- **Estado da entrega:** `index.html` atualizado; `styles.css` e `script.js` criados; `AGENTS.md`, README e este status atualizados. Extração fiel e testes comparativos no Chrome aprovados; sem commit/push da tarefa.
- **Concluído:** análise da estrutura e dos cinco commits, fetch/comparação remota, inventário das tecnologias/funcionalidades, regras permanentes e fluxo entre computadores; verificações estáticas e simulações descritas acima.
- **Ainda precisa ser feito:** confirmar a correspondência entre script recebido, versão publicada e endpoint do cliente; identificar planilha real e ambiente de teste; confirmar hospedagem/deploy do cliente e validar o fluxo completo. PIN escolhido no primeiro cadastro, abas e fórmula estão esclarecidos para a cópia recebida. Correções B01–B06 e B08 permanecem propostas, sem implementação.
- **Bloqueios:** nenhum para explicar a lógica recebida; falta de identificação da implantação, planilha e ambiente de teste limita validação real. O servidor segue fora do repositório.
- **Próxima ação recomendada:** usuário revisar a separação e registrar/enviar somente quando autorizar. Mensagem sugerida: `refactor: separa HTML CSS e JavaScript`. Para futuras tarefas funcionais, obter a orientação do autor sobre B08 e identificar implantação/planilha de teste; os bugs existentes não foram corrigidos nesta organização.
- **Git no momento desta atualização:** HEAD `91ef348`; branch `desenvolvimento-henrique` alinhada à referência remota após fetch (`0 0`); quatro arquivos modificados (`index.html`, `AGENTS.md`, README e este status) e dois novos (`styles.css`, `script.js`), sem commit/push. `.tmp/` de testes permanece ignorado. Revalidar no início da próxima sessão.
- **Continuidade em outro computador:** documentação anterior disponível no remoto em `91ef348`; separação atual permanece local até commit/push autorizados e concluídos. Não copiar somente o HTML: CSS e JavaScript externos precisam acompanhá-lo.
- **Para a próxima sessão:** ler integralmente `AGENTS.md` e este arquivo; conferir branch/estado/remoto, fazer fetch quando possível, revisar diferenças e só então retomar. Não repetir testes como se comprovassem o servidor real.
