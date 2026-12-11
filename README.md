# Joyful Village Vacation Bridge

Aplicação da Joyful Village para praticar inglês nas férias, organizada por nível e por atividades diárias. O calendário atual cobre **23/12/2026 a 31/01/2027**, com 40 dias de atividades.

Repositório oficial: https://github.com/JoyfulVillage23/joyful-village-vacation-bridge.

## Antes de contribuir

Leia integralmente [AGENTS.md](AGENTS.md) e [PROJECT_STATUS.md](PROJECT_STATUS.md). Trabalhe na branch `desenvolvimento-henrique`, preserve funcionalidades e alterações locais. Commits e push exigem instrução do usuário. Push direto para `main`, merge na `main` e deploy em produção não fazem parte do fluxo autorizado.

## Estrutura e tecnologias

| Arquivo | Responsabilidade |
| --- | --- |
| `index.html` | Estrutura da interface e carregamento dos arquivos CSS/JavaScript |
| `joyful_village_vacation_bridge.html` | Cópia adicional do HTML recebida da main em 11/12; entrada principal continua sendo `index.html` |
| `styles.css` | Estilos, temas e layout responsivo |
| `script.js` | Dados de atividades, regras, interface dinâmica, armazenamento e integração |
| `assets/joyful-village-logo.png` | Logo original transparente do cabeçalho no modo claro |
| `assets/joyful-village-logo-dark.png` | Logo branca/amarela transparente do cabeçalho no modo escuro |
| `AGENTS.md` | Instruções permanentes para agentes e desenvolvedores |
| `PROJECT_STATUS.md` | Progresso, decisões, testes, pendências e retomada |
| `README.md` | Configuração e execução local |
| `.gitignore` | Exclusões de arquivos locais e sensíveis |

O cliente usa JavaScript sem framework, `localStorage`, `fetch`, Clipboard e SVG inline. A fonte DM Sans vem do Google Fonts; atividades e recursos abrem no YouTube, Wordwall ou Wizer.me. O cliente calcula os pontos de atividades, sequência e Brain Heart Coherence (BHC); sincronização, bônus manual da teacher e feedback por IA dependem de um Google Apps Script cujo código não está versionado aqui.

Não há `package.json`, instalação de dependências ou etapa de build. Não há leitura de variáveis de ambiente. O [GitHub Pages do repositório](https://joyfulvillage23.github.io/joyful-village-vacation-bridge/) foi consultado em 02/12/2026 e correspondeu à versão antiga da `main`; configuração, responsáveis pelo deploy e ambiente de teste continuam pendentes de confirmação.

O HTML carrega `styles.css` por um link relativo e `script.js` ao final da página, após os elementos da interface. Mantenha os três arquivos na mesma pasta e preserve `assets/` ao copiar o projeto ou preparar uma publicação autorizada.

## Identidade visual

A apresentação segue o [Brand Kit do Ecossistema Joyful Village](https://docs.google.com/document/d/1qfOejghAovgmW0VAnWj9AlHZBt6zUWSTf6NGMNVcDoI/edit), consultado em 02/12/2026: DM Sans 400/500/600/700, fundo creme, ações roxas, amarelo nos acentos, cards de 28px e botões de 14px de raio. Cores, raios e sombras estão centralizados em `styles.css`; a disposição dos componentes atende ao conteúdo do Vacation Bridge. O guia e sua captura ilustrativa são referências, não um template obrigatório ou manual institucional definitivo.

O tema escuro segue a seção Dark Mode do guia: fundo `#17121F`, cards `#231A30`, superfícies elevadas e cabeçalho `#30233D`, ação `#C39BE8`, hover `#D2B1EF` e foco amarelo `#FCBB0B`. A faixa da marca acompanha o tema. A logo original fica no claro; no dark aparece a versão branca/amarela fornecida em 06/12/2026. Ambos os PNGs permanecem originais, com transparência real e sem base própria ou filtros; apenas uma logo fica visível conforme o tema efetivo. Categorias mantêm a relação com a legenda; os estados concluídos têm ajustes de contraste para os números.

Nos cards da tela inicial, fundos e bordas recebem tons suaves das camisetas: verde em Cubs 0, amarelo em Cubs 1, laranja em Cubs 2, vermelho em Wolves e roxo em Advanced. São misturas das cores institucionais com as superfícies existentes, com intensidade própria para claro/escuro. Em 07/12, por solicitação do usuário, as tags acima dos títulos foram retiradas e o card vermelho passou a exibir “Wolves 2 & 3”. A main integrada em 11/12 acrescenta Cubbies como primeiro card, em azul suave, e deixa vazios os metadados de idade das três trilhas Cubs. Esses arquivos foram importados sem ajustes adicionais de design.

## Clonar e configurar

Pré-requisitos: Git e navegador moderno. Python 3 é opcional para servir os arquivos por HTTP; Node.js é opcional para a verificação de sintaxe abaixo.

```sh
git clone --branch desenvolvimento-henrique https://github.com/JoyfulVillage23/joyful-village-vacation-bridge.git
cd joyful-village-vacation-bridge
git branch --show-current
git status --short --branch
git remote -v
git fetch origin
git rev-list --left-right --count HEAD...origin/desenvolvimento-henrique
```

Em cópia existente, execute o protocolo do `AGENTS.md` e preserve alterações locais antes de trocar de branch ou sincronizar. Não use `git pull` automaticamente diante de divergências.

Nesta branch, `git pull` consulta `origin/desenvolvimento-henrique`. Atualizações feitas somente na `main` exigem integração separada de `origin/main` na branch de desenvolvimento, após fetch, diagnóstico e autorização aplicável. Um push do desenvolvimento não abre PR nem integra alterações na `main`.

## Executar localmente

Na raiz, com Python 3 instalado:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Abra http://127.0.0.1:8000/ no navegador e encerre com `Ctrl+C`. Se o Windows disponibilizar Python pelo launcher `py`, use `py -m http.server 8000 --bind 127.0.0.1`.

Também é possível abrir `index.html` diretamente no navegador. Armazenamento e área de transferência podem se comportar de forma diferente em `file://`; prefira HTTP local para validar esses fluxos. Mantenha a mesma origem (protocolo, host e porta) para reutilizar o armazenamento do navegador. Não é necessário configurar `.env` ou instalar pacotes npm.

Use perfil de teste sem dados reais e bloqueie requisições ao Apps Script nas ferramentas do navegador quando quiser testar exclusivamente o cliente. O endpoint já configurado é externo; um cadastro salvo no navegador pode disparar reconexão e gravação automaticamente. Não use dados de alunos nem crie registros fictícios no serviço real. Os links de recursos e as fontes também dependem de acesso à internet.

O comando Python é uma instrução de execução; sua execução nesta tarefa não foi validada. Consulte no status os testes que foram efetivamente realizados.

## Comportamento atual

- Níveis: Cubbies, Wolf Cubs 0, Wolf Cubs 1, Wolf Cubs 2, Wolves e Wolves 4 & Advanced, acessíveis por `#cubbies`, `#wolf-cubs-0`, `#wolf-cubs-1`, `#wolf-cubs-2`, `#wolves` e `#advanced`.
- Cada nível tem 40 atividades obrigatórias em `WIZER_BY_LEVEL` (240 no total). Na versão da main `7900229`, são 40 links YouTube para Cubbies, 178 Wordwall e 22 Wizer.me. O aluno marca sua conclusão na caixinha, sem verificação automática com as plataformas. O índice 30 em `acts` registra essa conclusão, valendo 3 pontos e desbloqueando os extras.
- Cubbies tem extras próprios, uma história Mabi Tales repetida em cada par de dias, jogo opcional de phonics sem tela e instruções de materiais específicas. O botão Níveis permite voltar à seleção inicial.
- Extras mantêm as categorias Songs, Relationships, Mindfulness, Video e Goals; até dois por dia, 1 ponto cada. As três trilhas Cubs compartilham as listas antigas e recursos, com folhas obrigatórias e instruções curtas próprias.
- Respostas escritas e emoções em atividades aplicáveis, notas e assinatura digitada do responsável.
- Dia concluído exige a marcação da obrigatória; barra e resumo usam essa regra. São até 5 pontos de atividades por dia; assinatura salva vale 0. O total também inclui o bônus de sequência (5 por bloco de cinco dias consecutivos), BHC e o bônus manual da teacher recebido do servidor. A interface discrimina essas parcelas; “Day Streak!” representa a quantidade de dias concluídos.
- Tracker Brain Heart Coherence: contador `S.bhc` por nível, de 0 a 10; completar 10 acrescenta 5 pontos. Estado local antigo sem o campo carrega com zero; o salvamento online envia `state.bhc`.
- Para Cubbies e Cubs 0, o guia e os rótulos do tracker usam 5-Finger Breathing (MindUP Brain Break), conservando o mesmo contador e bônus.
- Botões de feedback de escrita por IA enviam `action: "ai_feedback"`, nível, enunciado e texto ao Apps Script. A interface foi recebida da main; funcionamento e contrato do servidor publicado ainda não foram verificados.
- Salvamento no navegador separado por nível, sob chaves `vb2026-<nível>`. Não há separação local por aluno.
- Cadastro/conexão por primeiro nome + inicial do sobrenome, teacher, sessão e PIN de quatro dígitos; sincronização automática após conexão, preservando essa identidade e o contrato recebido do Apps Script.
- Apagamento do progresso local mediante segundo clique de confirmação. Não equivale a apagar dados no servidor.
- Layout ajustado à largura do aparelho, com textos e campos maiores, botões com altura mínima de 48px e meses empilhados em telas menores. Diálogos aproveitam a largura do celular e mantêm o cabeçalho/fechar visíveis durante a rolagem. As seis abas usam duas colunas no celular.
- Recursos Digitais em duas colunas com cards quadrados até 600px e três colunas acima disso, preservando títulos, tipos e links.
- Logo original transparente no cabeçalho claro; versão branca/amarela transparente exclusivamente no dark, sem base própria atrás das imagens.
- Interruptor de sol/lua, sem menu, alterna entre claro/escuro por clique, toque ou arraste horizontal. Sem escolha manual salva, acompanha o dispositivo; sem preferência detectável, usa claro. Enter/Espaço alternam e as setas esquerda/direita escolhem claro/escuro; a animação respeita movimento reduzido.
- A escolha manual fica em `vb-theme`, é independente do progresso e se sincroniza entre abas da mesma origem. Se o armazenamento estiver indisponível, a troca funciona na página atual. Não há opção visual “Sistema”; o comportamento automático é usado quando não existe preferência manual válida.
- Temas claro/escuro e layouts das versões anteriores verificados em Chrome com larguras de 320 a 1920px. A integração de 11/12 teve verificações estáticas e de estado local em Node.js, sem nova rodada no navegador. Validação em aparelhos físicos, Safari e auditoria completa de acessibilidade permanecem pendentes.

Consulte o status para a classificação de verificação de cada funcionalidade e os riscos conhecidos. A existência desses fluxos no código não comprova funcionamento integral da integração online.

O `Code.gs` recebido em 03/12/2026 identifica o cadastro por nível + sessão + teacher + nome, ignorando acentos, maiúsculas/minúsculas e espaços excedentes em teacher/nome. O cliente guarda a teacher usada na conexão para salvar e reconectar com a mesma identidade. Conexões antigas sem essa informação pedem entrada novamente, preservando dias e respostas locais. O campo orienta a inicial do sobrenome, mas não exige um formato específico. Homônimos com a mesma combinação ainda podem colidir; o ID único foi adiado pelo usuário. O armazenamento local continua separado apenas por nível.

O guia e o servidor recebidos em 04/12/2026 cobrem os cinco níveis anteriores e mantêm essa identificação. A main integrada em 11/12 acrescenta Cubbies, BHC e feedback por IA no cliente; não foi recebido nem validado um servidor correspondente nesta tarefa. Esse Apps Script está fora do Git e não foi publicado pelo agente. A autora coordenará sua atualização com a do cliente; a versão recebida não comprova o código em produção. Antes de publicar, confirmar suporte aos seis níveis, índice 30, `state.bhc` e `ai_feedback`, fazer backup da planilha e combinar qualquer atualização/migração.

O documento do servidor contém uma linha literal `|---|` entre `clean_` e `norm_`, inválida em JavaScript. A autora deve conferir e remover esse separador se estiver no editor antes do deploy. Nos testes locais ele foi retirado apenas da cópia temporária de teste; documento, Apps Script e planilha reais não foram modificados.

Dados anteriores: Wolves/Advanced mantêm as mesmas chaves locais; extras sem Wizer.me ficam preservados, bloqueados e sem pontos até marcar a obrigatória. O antigo `#wolf-cubs` abre a seleção: a chave `vb2026-wolf-cubs` é preservada e um aviso permite copiar seu progresso para uma única trilha Cubs vazia, escolhida explicitamente. A recuperação conserva dias/respostas/notas/assinaturas e campos de cadastro, mas exige nova entrada online; não transporta PIN, conexão ou pontos antigos. Não há migração automática das abas antigas da planilha. Desmarcar a obrigatória desmarca os extras desse dia, mantendo respostas, notas e assinatura.

Fontes lidas integralmente em 04/12/2026: [guia do cliente](https://docs.google.com/document/d/1hEC0E4L08zw_7hA6HfkU4-zB2tLyRTqViWe6WQzCLJ8/edit), [servidor Code.gs](https://docs.google.com/document/d/1U_gvMbgV9egeILdNRrrEnVwegZwet-tGVy5PqtZnpeQ/edit) e documentos vinculados de [Cubs 0](https://docs.google.com/document/d/1DlaROr5DHf0luRae59GjdwaqEs-wdXfMzM3-6ATgnFE/edit), [Cubs 1](https://docs.google.com/document/d/100eqCaTbiZtWzLbrN0LKYJGgn75Quwho4avcHxttpYs/edit) e [Cubs 2](https://docs.google.com/document/d/13ImtLy8drHPuNEIt54lClmMcVP3FxBsn7ABEHEaSxc4/edit). O guia contém os 80 registros de Wolves/Advanced; os 120 de Cubs vieram das tabelas vinculadas. O link de Advanced em 21/01 termina em `...` no original; o usuário confirmou que faz parte do título, e o endereço foi mantido. Disponibilidade e conteúdo das folhas no Wizer.me não foram validados.

## Domínio e hospedagem

O projeto estático pode continuar no GitHub Pages com o domínio `vacationbridge.joyful.com.br`, configurando o subdomínio nas opções de Pages e no provedor DNS, ou ter seus arquivos hospedados na Hostinger. Domínio/DNS e hospedagem são escolhas separadas; nenhuma configuração foi alterada. Referências: [domínio personalizado no GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) e [upload de arquivos na Hostinger](https://www.hostinger.com/support/1583289-how-to-manually-transfer-a-website-to-hostinger/).

O progresso usa `localStorage`, separado por origem (protocolo + domínio + porta) e perfil do navegador. Mudar de `github.io` para o domínio Joyful cria outra área de armazenamento, independentemente da hospedagem escolhida; trocar apenas o provedor mantendo a mesma origem HTTPS não muda essa área. Não há migração automática de dados locais. A recuperação online depende de progresso já sincronizado, mesma identidade completa e PIN, além da versão correta do Apps Script. Alterar nome/teacher/sessão pode encontrar outro cadastro ou criar um novo. Definir o endereço final antes da divulgação continua recomendado. Referência: [localStorage e origem — MDN](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage).

## Verificação e testes

Com Node.js instalado, execute esta verificação de sintaxe na raiz (não acessa a API):

```sh
node --check script.js
git diff --check
git status --short --branch
```

Não há suíte automatizada versionada. Para uma alteração funcional, verificar localmente os fluxos afetados e eventuais regressões: navegação nos seis níveis; atividade correta por data; bloqueio dos extras antes da obrigatória; 3 + até 2 pontos e assinatura zero; BHC e seu bônus; abertura/fechamento de dias; respostas, notas e assinatura; recarga e isolamento de armazenamento; recuperação do Cubs antigo sem sobrescrever dados; resumo e cópia; confirmação de apagamento; responsividade, tema e teclado. Usar exclusivamente dados fictícios. Testes online de cadastro, sincronização e IA exigem ambiente de teste designado e conferência do estado no servidor; esse ambiente ainda precisa ser identificado.

Antes de encerrar uma tarefa, registrar resultados e limites no `PROJECT_STATUS.md`, inclusive quando só houver análise estática ou simulação.

## Continuidade e publicação de alterações

O fluxo completo entre computadores está no `AGENTS.md`. Atualize a documentação e revise todos os arquivos antes de preparar commits. Alterações ficam disponíveis em outro computador somente após commit e push autorizados e concluídos; progresso de alunos no navegador não é transportado pelo Git.

Na primeira vez em outro computador, use os comandos da seção “Clonar e configurar”, com Git instalado e uma conta que tenha acesso ao repositório. Abra a pasta clonada no editor/Codex. O caminho local pode ser diferente entre as máquinas.

Em um clone existente, confira primeiro:

```sh
git status --short --branch
git branch --show-current
```

Se houver arquivos modificados/não rastreados, preserve-os e avalie antes de trocar de branch ou integrar atualizações. Com a árvore limpa, selecione a branch autorizada e consulte o remoto:

```sh
git switch desenvolvimento-henrique
git remote -v
git fetch origin
git rev-list --left-right --count HEAD...origin/desenvolvimento-henrique
```

Confirme `origin` como repositório oficial. O primeiro número indica commits exclusivos locais; o segundo, exclusivos remotos. Com `0 0`, o clone já está atualizado. Com `0 N` (somente avanço remoto), apresente o diagnóstico e atualize a branch de desenvolvimento por fast-forward:

```sh
git merge --ff-only origin/desenvolvimento-henrique
git status --short --branch
git log -1 --oneline
```

Esse comando atualiza somente a branch de desenvolvimento selecionada. Se houver commits locais exclusivos ou divergência, pare a integração e defina o procedimento com o usuário; não use reset, descarte ou force push. Evite editar a mesma branch nas duas máquinas sem terminar a sincronização.

Antes de sair de uma máquina, salve os arquivos, atualize `PROJECT_STATUS.md`, revise o diff e faça commit/push somente após autorização expressa. O destino do push é exclusivamente `origin desenvolvimento-henrique`; confirme o resultado e o alinhamento remoto antes de retomar na outra máquina. Nada disso autoriza merge na `main` ou deploy.

`AGENTS.md` leva as regras do projeto; `PROJECT_STATUS.md` leva decisões, resultados e ponto de retomada; o README leva execução e sincronização. A descoberta de instruções pelo Codex é descrita na [documentação oficial de AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md). Sessões devem recuperar o contexto desses arquivos. Acesso às contas, ferramentas e permissões deve ser conferido no novo ambiente.

Prompt para iniciar o Codex na outra máquina:

```text
Estou retomando o Joyful Village Vacation Bridge neste computador.
Leia integralmente AGENTS.md, PROJECT_STATUS.md e README.md.
Confira o remoto oficial, a branch desenvolvimento-henrique, o estado local
e a sincronização após git fetch origin. Preserve qualquer trabalho local.
Apresente o diagnóstico antes de integrar atualizações.
Pode atualizar esta branch por fast-forward se a árvore estiver limpa e
não houver commits locais exclusivos. Em divergência ou conflito, pare
e explique a situação sem descartar arquivos.
Siga as regras, a identidade visual e o ponto de retomada documentados.
Não implemente pendências sem eu solicitar. Preserve funcionalidades.
Teste localmente as alterações, atualize PROJECT_STATUS.md e sugira
uma mensagem de commit ao concluir cada tarefa.
Não faça commit, push, merge na main ou deploy sem minha autorização expressa.
Informe o commit atual e o estado do projeto; depois aguarde a próxima tarefa.
```

As pastas `.local/` e `.tmp/` são ignoradas: prints, ZIPs e roteiros locais de teste precisam de transferência separada se forem necessários. Anexos desta conversa e o `codigo.gs` externo não são incluídos pelo clone. O `localStorage` do aluno também não acompanha o código; não transferir dados pessoais pelo Git. A recuperação online depende da integração externa e requer validação própria.
