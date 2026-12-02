# Estado do projeto — Joyful Village Vacation Bridge

## Informações gerais

| Campo | Registro |
| --- | --- |
| Projeto / organização | Joyful Village Vacation Bridge / Joyful Village |
| Objetivo | Apoiar a prática de inglês nas férias por meio de atividades diárias por nível, acompanhamento e resumo para o Village |
| Repositório oficial | https://github.com/JoyfulVillage23/joyful-village-vacation-bridge |
| Última atualização | 2026-12-02 13:45:16 -03:00 — America/Sao_Paulo |
| Branch de trabalho registrada | `desenvolvimento-henrique` |
| Base analisada | `08e04b65b26b60c05d96a02bbe3bffbbebceed8a` |
| HEAD na consulta mais recente | `2a9faf5` — documentação de continuidade; cliente mantém o mesmo conteúdo da base analisada |
| Fase atual | Aplicação existente; estabelecimento de documentação e continuidade, sem alterações funcionais |

## Resumo executivo

O repositório continha somente `index.html` e cinco commits disponíveis, com mensagens genéricas “Add files via upload”. O cliente reúne interface, estilos, dados e integração externa em um único arquivo. Há três níveis, cinco categorias e 40 dias de atividades entre 23/12/2026 e 31/01/2027, com progresso local e código de sincronização online.

Na tarefa de 2026-12-01 foram preparados `AGENTS.md`, `PROJECT_STATUS.md`, `README.md` e `.gitignore`. Os arquivos foram posteriormente registrados no commit `2a9faf5`, disponível na branch local e na referência remota conferida em 2026-12-02. Nenhum comportamento do cliente foi alterado. As verificações de lógica em Node.js usam armazenamento, elementos de interface e API simulados em memória; não equivalem a testes no navegador ou no servidor real.

Na consulta de 2026-12-02, após `git fetch origin` bem-sucedido, `HEAD` e `origin/desenvolvimento-henrique` estavam em `2a9faf5`, com zero commits exclusivos de cada lado e árvore inicialmente limpa. A tarefa atual esclarece armazenamento, medição de progresso e PIN por leitura do cliente; apenas este status foi atualizado. Nenhum commit, push, merge ou deploy foi executado pelo agente nesta consulta.

## Arquitetura e tecnologias

- **Cliente:** HTML, CSS e JavaScript sem framework, com funções encapsuladas em uma IIFE; roteamento pelo hash da URL. Estilos e SVGs estão inline.
- **Dados:** `LEVELS` contém listas e recursos; `DEC`, `JAN` e `DAYS` definem o calendário fixo. Wolf Cubs tem 49 atividades e 9 referências de recursos; Wolves, 46 e 4; Wolves 4 & Advanced, 47 e 3. São 12 URLs distintas no mapa de recursos.
- **Estado local:** `S`, persistido em `localStorage` como `vb2026-<nível>`, reúne nome, teacher, dias, respostas, notas, assinaturas e, após conexão, dados de acesso e resumo de pontos. Isolamento por nível; não por aluno.
- **Conclusão de dia:** pelo menos uma atividade selecionada. A assinatura não é exigida para essa contagem. A interface limita a seleção a duas atividades; escrever uma resposta pode selecionar a atividade automaticamente.
- **Integração:** `fetch` com POST de JSON para um endpoint Google Apps Script já configurado no cliente. Ações `enter` e `save`; respostas esperadas incluem `ok`, `state.days` e `summary`. Cadastro exige primeiro nome, teacher, sessão e PIN de quatro dígitos. O salvamento automático usa atraso de 1,5 segundo.
- **Pontos:** o cliente exibe `total`, `activities`, `signed`, `streakBonus` e `bonus` retornados pelo serviço. Fórmulas, validação e persistência do servidor não podem ser confirmadas com estes arquivos.
- **Outros serviços:** Google Fonts (Fredoka/Nunito); links para vídeos e playlists no YouTube; Clipboard para cópia, com alternativa de seleção manual.
- **Estrutura:** um arquivo de aplicação e quatro arquivos de documentação/configuração local, detalhados no README. Sem `package.json`, lockfile, build ou dependências instaláveis declaradas.
- **Hospedagem e deploy:** pendentes de confirmação. Não há workflows, configuração de provedor, domínio ou script de deploy nos arquivos/histórico disponíveis. A integração Apps Script não identifica onde o cliente está hospedado.
- **Execução local:** abrir `index.html` ou usar servidor estático conforme o README. Nenhuma variável de ambiente é consumida atualmente.

## Funcionalidades

Estados permitidos: **Concluído**, **Em desenvolvimento**, **Pendente**, **Aguardando definição**, **Bloqueado** e **Necessita revisão**. “Necessita revisão” inclui código existente cuja validação funcional completa ainda não foi realizada. Não há trabalho funcional em desenvolvimento nesta tarefa.

| Funcionalidade / entrega | Estado | Evidência e limite |
| --- | --- | --- |
| Dados dos três níveis, cinco categorias e 40 dias | Concluído | Consistência, datas consecutivas e referências HTTPS verificadas em Node; disponibilidade dos vídeos não testada |
| Navegação por nível e renderização de calendários | Necessita revisão | Código analisado; cliques, hashes e renderização ainda sem teste em navegador |
| Seleção de até duas atividades, diálogo e seleção ao escrever | Necessita revisão | Manipuladores analisados; interações reais pendentes |
| Respostas, emoções, notas e assinatura digitada | Necessita revisão | Extração de emoções/respostas verificada em simulação; preenchimento e persistência no navegador pendentes |
| Contagem de dias e geração de resumo | Necessita revisão | Contagem e texto de resumo verificados com estado fictício em memória; atualização visual pendente |
| Cópia do resumo e alternativa manual | Necessita revisão | Implementação presente; permissões/Clipboard não testados |
| Salvamento e restauração locais por nível | Necessita revisão | Round trip e isolamento por nível verificados com armazenamento simulado; navegador real e falhas de quota pendentes |
| Cadastro, reconexão, sincronização e pontos online | Necessita revisão | Cliente analisado; servidor indisponível no repositório, sem teste real; problemas B01–B03 |
| Apagar progresso neste aparelho | Necessita revisão | Confirmação em dois cliques no código; não apaga servidor; interface e requisições em andamento requerem revisão |
| Responsividade, tema escuro e acessibilidade | Necessita revisão | Media queries, estilos de foco, labels e diálogo presentes; validação visual/teclado pendente |
| Governança e documentação desta tarefa | Concluído | Quatro arquivos preparados; revisão final registrada em “Testes e validações”; publicação não realizada |
| Identificação da hospedagem/deploy e ambiente de teste | Aguardando definição | Requer informações da organização; nenhuma configuração local comprova o processo |

## Decisões tomadas

| Data | Decisão | Justificativa / impacto | Status e origem |
| --- | --- | --- | --- |
| 2026-12-01 | Trabalhar em `desenvolvimento-henrique`, preservar funcionalidades, não fazer push para `main`, nem merge/deploy em produção sem autorização expressa | Proteger a versão oficial; commits e push também dependem de instrução explícita | Confirmada pelo usuário |
| 2026-12-01 | `AGENTS.md` concentra instruções permanentes; este status concentra progresso; código e Git comprovam comportamento e versões | Continuidade entre sessões e computadores; atualização documental obrigatória a cada tarefa | Confirmada pelo usuário |
| 2026-12-01 | Escopo exclusivamente documental; bugs identificados ficam registrados | Evitar mudanças funcionais não solicitadas | Confirmada pelo usuário |
| 2026-12-01 | Criar README e `.gitignore`; não criar `.env.example` ou `CHANGELOG.md` nesta etapa | Não há uso de variáveis de ambiente; histórico operacional neste status e Git é suficiente para o porte atual | Decisão operacional desta tarefa, seguindo os critérios solicitados; reavaliar se a arquitetura crescer |
| 2026-12-01 | Testar lógica do cliente com serviços simulados, sem enviar cadastros/respostas ao endpoint real | Verificar achados sem afetar dados externos | Decisão operacional desta análise; não comprova integração real |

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

## Bugs e problemas conhecidos

As prioridades são uma avaliação técnica inicial, sujeita à triagem do usuário. As soluções são propostas **ainda não aprovadas para implementação**. Nenhuma vulnerabilidade no servidor foi comprovada; não houve consulta a dados reais.

| ID / prioridade | Descrição e evidência | Impacto | Status / possível solução |
| --- | --- | --- | --- |
| B01 / P1 — Alta | `push()` aplica a resposta usando `S` e `level` globais, sem conferir o nível de origem. Reproduzido com API simulada: iniciar save em Wolf Cubs, mudar estado para Advanced e resolver resposta; o resumo de pontos é persistido na chave Advanced | Resposta de uma operação anterior pode alterar resumo/estado do nível atual. `enter()` também usa estado global e precisa de revisão | Confirmado em simulação para `push()`; ocorrência real não medida. Proposta: associar operação à identidade/nível e ignorar/cancelar respostas obsoletas |
| B02 / P1 — Alta | `save()` persiste e agenda envio sem marcar `S.dirty`; a marca só fica verdadeira no erro de `push()`. Ausência da marca reproduzida antes do envio; `resume()` prefere dias remotos quando a marca é falsa | Ao recarregar/sair antes do envio ou durante uma reconexão, alterações ainda não sincronizadas podem ser sobrescritas. Perda real não reproduzida | Janela de risco confirmada no código e na simulação. Proposta: marcar alterações pendentes imediatamente e confirmar a versão efetivamente salva |
| B03 / P1 — Alta | PIN de quatro dígitos, nomes, respostas e assinaturas fazem parte do estado local; PIN é persistido e reenviado pelo cliente. Servidor não está disponível para inspeção | Quem tem acesso ao perfil do navegador pode ler esses dados. Robustez da autenticação e controles contra tentativas no servidor não confirmados | Armazenamento em claro confirmado no código; revisão de segurança pendente. Proposta: avaliar sessão/autenticação, minimização de dados e controles do servidor com a organização |
| B04 / P2 — Média | Ausência de `<!doctype html>`, `meta charset`, viewport padrão e atributo de idioma no documento atual; remoção de parte dessa estrutura aparece em `8b0fdfe` | Risco de modo de renderização legado, codificação dependente de contexto, layout móvel e acessibilidade inadequados | Confirmado por inspeção; efeitos visuais não medidos. Proposta: restaurar estrutura HTML e testar sem alterar o design |
| B05 / P2 — Média | `rawSave()` ignora exceções do armazenamento; `load()` só faz validação parcial da estrutura | Falhas de quota/permissão podem ficar silenciosas; dados malformados podem afetar a aplicação | Confirmado por inspeção; cenários de navegador pendentes. Proposta: validar estado e comunicar falhas mantendo compatibilidade |
| B06 / P2 — Média | Reset remove cadastro do estado, mas chama apenas `refresh()`; pontos e campos online podem permanecer visualmente antigos; não há cancelamento explícito de operação pendente | Interface pode indicar dados anteriores após apagar progresso local; reconexão pode recuperar dados existentes no servidor | Suspeita fundamentada na leitura; teste de interação pendente. Proposta: definir comportamento e sincronizar interface/operações sem presumir exclusão remota |
| B07 / P2 — Média | Sem código/configuração do Apps Script, hospedagem, deploy, ambiente de teste ou documentação de recuperação de dados | Não permite reproduzir nem verificar o fluxo completo a partir deste clone | Lacuna de continuidade confirmada; pedir identificação dos serviços e processos, sem valores secretos |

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

- Não executados: navegador, responsividade, teclado/leitor de tela, Clipboard, preenchimento de diálogos, confirmação de reset, armazenamento real, indisponibilidade/quota e integração online.
- Não verificados: disponibilidade/conteúdo dos vídeos, carregamento de fontes, controles de acesso, fórmulas de pontos e persistência no Apps Script.
- O comando de servidor Python documentado no README não foi executado; Python 3 não foi confirmado neste ambiente. Não houve servidor local iniciado nesta tarefa.
- Não há suíte de testes versionada nem CI identificada. Os roteiros de diagnóstico foram executados pela linha de comando em memória; não foram adicionados ao repositório.
- `npm --version` encontrou bloqueio de execução de `npm.ps1` no PowerShell. npm não é necessário ao projeto; nenhuma política de execução foi alterada.
- Para reproduzir a verificação de sintaxe e planejar testes funcionais, seguir “Verificação e testes” no README.

## Próximas tarefas

As correções abaixo são **propostas para priorização, ainda sem autorização de implementação**; não constituem novos requisitos de negócio.

| Prioridade | Próxima ação proposta | Dependência |
| --- | --- | --- |
| P0 — Crítica | Nenhuma ocorrência crítica comprovada nesta análise | Reclassificar se houver evidência de exposição ou perda de dados real |
| P1 — Alta | Definir e corrigir associação de respostas online ao nível/identidade (B01) e controle de alterações pendentes (B02) | Escolha da próxima tarefa; testes isolados e posterior validação de integração |
| P1 — Alta | Revisar armazenamento do PIN e controles do Apps Script (B03) | Identificação do servidor e ambiente de teste pela organização, sem envio de segredos ao Git |
| P2 — Média | Confirmar hospedagem, URL oficial, responsáveis, processo de deploy e ambiente de teste; documentar contrato/regras online (B07) | Informações da organização |
| P2 — Média | Avaliar estrutura HTML, falhas de armazenamento e reset (B04–B06); executar testes no navegador | Autorização para a tarefa funcional correspondente e dados fictícios |
| P3 — Baixa | Avaliar verificações automatizadas proporcionais e separação do arquivo único se a complexidade crescer | Proposta futura; nenhuma dependência nova aprovada |

## Configuração de ambiente

- Git e navegador moderno bastam para obter o código e abrir a aplicação. Servidor estático é opcional; Python 3 serve como exemplo no README. Node.js é opcional para análise de sintaxe e lógica.
- Não executar `npm install`: não há manifesto de pacotes. Não há instalação de dependências do projeto.
- Não há variáveis de ambiente obrigatórias, `.env.example`, configuração por ambiente ou backend local. O endpoint é constante no cliente; não incluir segredos em HTML/JavaScript.
- Para testar localmente, usar dados fictícios, perfil limpo e bloqueio das requisições ao Apps Script quando for necessário isolamento. Não reutilizar cadastros reais; abrir um nível com cadastro local já salvo pode reconectar automaticamente.
- Progresso depende da origem e do perfil do navegador; clone, commit e push não transferem `localStorage`. Não colocar exports de alunos no Git. Não há procedimento de migração de dados validado.
- Google Fonts, YouTube e Apps Script dependem de rede e de serviços externos. Apenas o cliente é reproduzível a partir deste clone.
- Sem configuração conhecida de hospedagem/deploy; confirmar antes de documentar ou executar publicação.
- `.gitignore` cobre ambientes locais, chaves/credenciais em padrões comuns, dados e backups em pastas locais e artefatos. Não elimina a necessidade de revisar cada arquivo antes de commit.
- Não foram criados `.env.example` (sem suporte a variáveis) ou `CHANGELOG.md` (histórico operacional neste arquivo e no Git é suficiente nesta fase).

## Ponto de retomada

- **Última tarefa:** esclarecer ao usuário onde o progresso é salvo, como é medido e como o cliente usa o PIN.
- **Estado da entrega:** explicação baseada no cliente e atualização deste status; funcionalidades preservadas. Documentação inicial já registrada em `2a9faf5`; a atualização atual deste arquivo ainda está sem commit/push.
- **Concluído:** análise da estrutura e dos cinco commits, fetch/comparação remota, inventário das tecnologias/funcionalidades, regras permanentes e fluxo entre computadores; verificações estáticas e simulações descritas acima.
- **Ainda precisa ser feito:** confirmar no código do Apps Script a planilha/abas usadas, as regras de pontos e se o primeiro PIN é escolhido livremente ou previamente cadastrado, além de sua validação/recuperação. Confirmar hospedagem/deploy e ambiente de teste; validar fluxos em navegador. Correções B01–B06 permanecem propostas, sem implementação.
- **Bloqueios:** nenhum para documentar o cliente; ausência de servidor e de ambiente identificado limita a validação do fluxo online.
- **Próxima ação recomendada:** obter o código do Apps Script sem segredos nem dados reais para confirmar as duas dúvidas do usuário no servidor. Para trabalho funcional posterior, priorizar a triagem B01–B03.
- **Git no momento desta atualização:** HEAD `2a9faf5`; branch `desenvolvimento-henrique` alinhada à referência remota após fetch; somente a atualização atual de `PROJECT_STATUS.md` fica sem commit/push. Revalidar `git status` no início da próxima sessão; esta situação não permanece verdadeira automaticamente.
- **Continuidade em outro computador:** a documentação inicial está no commit remoto `2a9faf5`; a atualização desta consulta permanece local até commit/push autorizados e concluídos. Salvar o trabalho local não o sincroniza.
- **Para a próxima sessão:** ler integralmente `AGENTS.md` e este arquivo; conferir branch/estado/remoto, fazer fetch quando possível, revisar diferenças e só então retomar. Não repetir testes como se comprovassem o servidor real.
