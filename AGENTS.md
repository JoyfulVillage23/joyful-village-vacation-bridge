# Instruções permanentes para agentes — Joyful Village Vacation Bridge

## Projeto e referências

- Organização: Joyful Village.
- Objetivo: apoiar a prática de inglês nas férias, com atividades por nível, acompanhamento e resumo para o Village.
- Repositório oficial: https://github.com/JoyfulVillage23/joyful-village-vacation-bridge.
- Branch de desenvolvimento autorizada: `desenvolvimento-henrique`.
- Tecnologias atuais: HTML, CSS e JavaScript sem framework; APIs de navegador, `localStorage`, `fetch` e Clipboard; SVG inline; Google Fonts; links do YouTube; integração com Google Apps Script.
- Não há gerenciador de dependências, build ou servidor versionado. Node.js é opcional para verificações locais; não é dependência da aplicação.

Estrutura atual:

```text
/
├── index.html          # Estrutura da interface e referências aos arquivos do cliente
├── joyful_village_vacation_bridge.html  # HTML adicional recebido da main; cópia da entrada na importação
├── styles.css          # Estilos, temas e regras de layout responsivo
├── script.js           # Dados, regras, interface dinâmica, armazenamento e integração
├── assets/
│   ├── joyful-village-logo.png       # Logo original transparente do modo claro
│   └── joyful-village-logo-dark.png  # Logo branca/amarela transparente do modo escuro
├── AGENTS.md           # Instruções e padrões permanentes
├── PROJECT_STATUS.md   # Estado, decisões, pendências e ponto de retomada
├── README.md           # Configuração, execução e contribuição
└── .gitignore          # Exclusões locais e proteção contra inclusão acidental
```

Fontes de referência: este arquivo para instruções e padrões permanentes; `PROJECT_STATUS.md` para progresso e continuidade; código-fonte para comportamento implementado; Git para versões e alterações. Corrigir divergências documentais com evidências, sem inventar fatos. Instruções expressas do usuário prevalecem sobre este manual.

## Regras de desenvolvimento

- Ler o contexto e avaliar impactos antes de modificar qualquer arquivo.
- Preservar funcionalidades existentes, salvo alteração explicitamente solicitada. Não modificar regras de negócio sem autorização.
- Limitar alterações à tarefa; preservar trabalho local do usuário e de outros desenvolvedores.
- Priorizar código organizado, legível, seguro e de fácil manutenção; evitar duplicação e dependências desnecessárias.
- Respeitar a identidade visual da Joyful Village e os padrões existentes de interface. Considerar responsividade, acessibilidade, desempenho e experiência do usuário.
- Referência visual atual: [Brand Kit do Ecossistema](https://docs.google.com/document/d/1qfOejghAovgmW0VAnWj9AlHZBt6zUWSTf6NGMNVcDoI/edit). Usar DM Sans, tokens `--jv-*` centralizados em `styles.css`, paletas light/dark do guia, ações roxas, acentos amarelos e componentes/raios adaptados ao Vacation Bridge. A captura PTSC é ilustrativa, não um template a copiar; o guia é referência, não manual institucional definitivo. No dark, usar fundo `#17121F`, cards `#231A30`, superfície elevada/cabeçalho `#30233D`, ação `#C39BE8`, hover `#D2B1EF` e foco `#FCBB0B`. Manter as cores das categorias ligadas à legenda e os tokens institucionais fixos separados dos funcionais.
- Não apresentar uma funcionalidade como concluída por existir uma interface. Registrar o que foi implementado, o que foi efetivamente verificado e os limites da verificação.
- Não presumir que a integração Apps Script ou suas regras de pontuação estejam corretas: o servidor não está neste repositório.
- Preservar dados locais e compatibilidade de armazenamento ao alterar o cliente. As chaves atuais são `vb2026-<nível>`; o estado é separado por nível, não por aluno.
- Estado recebido da main até `7900229` na integração autorizada de 11/12/2026: seis níveis (`cubbies`, `wolf-cubs-0`, `wolf-cubs-1`, `wolf-cubs-2`, `wolves`, `advanced`), com 40 atividades diárias por nível em `WIZER_BY_LEVEL`. Essa versão amplia o registro de cinco níveis de 04/12. O índice 30 em `acts` registra a conclusão autodeclarada da obrigatória (3 pontos); só então são liberados até dois extras (1 ponto cada). Um dia só está concluído com índice 30. Assinatura continua salva, com zero pontos. Preservar bônus de sequência (5 por bloco de cinco dias consecutivos) e bônus manual da teacher, separados dos até 5 pontos de atividades por dia.
- As obrigatórias recebidas da main usam YouTube para Cubbies e Wordwall/Wizer.me para os demais níveis. As três trilhas Cubs compartilham listas extras, recursos e calendário. Na main `7900229`, Cubbies tem extras e recursos próprios, uma história por par de dias consecutivos e jogo opcional de phonics (`p`). Links abrem externamente, sem consulta automática de conclusão/notas às plataformas. Não usar o guia como substituto do redesign: adaptar seus trechos aos IDs/estado existentes.
- A mesma integração inclui `S.bhc` (contador de Brain Heart Coherence de 0 a 10, por nível; +5 pontos ao atingir 10) e solicitação de feedback escrito via `action: "ai_feedback"` no Apps Script. São recursos importados, sem validação do servidor publicado. Preservar o padrão `vb2026-<nível>`; estado antigo sem `bhc` carrega com zero. A existência da interface não comprova suporte online a Cubbies, BHC ou IA. Qualquer mudança adicional dessas regras continua exigindo autorização própria.
- Em Cubbies e Cubs 0, o guia/contador de respiração usa 5-Finger Breathing; os demais níveis usam Brain Heart Coherence, mantendo `S.bhc`. A main também acrescentou o botão Níveis e `joyful_village_vacation_bridge.html`, cópia de `index.html` na versão importada; preservar os arquivos recebidos e manter `index.html` como entrada documentada.
- Compatibilidade: manter `vb2026-wolves` e `vb2026-advanced`; extras antigos sem índice 30 permanecem salvos e não pontuam até a obrigatória. A antiga chave `vb2026-wolf-cubs` fica intacta e somente é copiada por ação explícita para uma trilha Cubs vazia escolhida pelo usuário. Não copiar conexão/PIN/pontos antigos; pedir nova entrada online. `legacySource` registra a recuperação para impedir cópia simultânea para as outras trilhas. Não migrar abas antigas da planilha automaticamente.
- Identificação online aprovada em 2026-12-03: nível + sessão + teacher + nome, com normalização de acentos, maiúsculas/minúsculas e espaços no `Code.gs` recebido. O campo orienta primeiro nome + inicial do sobrenome; a conexão guarda a teacher em `S.online.teacher`. Manter essa regra; a proposta de ID único foi adiada pelo usuário. Alterações futuras de identificação ou pontos exigem conversa/autorização própria. O Apps Script continua fora do Git; antes de qualquer alteração publicada nele ou migração de dados, combinar com o usuário/autora e fazer backup da planilha. Não executar as instruções de exclusão de abas presentes no comentário do arquivo recebido.
- Não alterar calendários, listas de atividades, limites de seleção, sessões ou pontuação como parte de uma tarefa de organização/documentação.
- Prioridades registradas para problemas técnicos são recomendações de triagem, não autorização para implementar correções fora do escopo solicitado.
- Manter a separação entre `index.html`, `styles.css` e `script.js`, com referências relativas. O script é carregado ao final do HTML, após os elementos usados pela aplicação. Os três arquivos devem ser mantidos juntos na execução e em eventual publicação autorizada; não há build ou módulos necessários.
- Preservar também a pasta `assets/` nas cópias/publicações. Usar as duas logos originais sem alterar cores ou proporção: `joyful-village-logo.png` somente no claro e `joyful-village-logo-dark.png` (branca/amarela, fornecida em 06/12) somente no dark. A escolha acompanha o tema efetivo por CSS, inclusive preferência manual/sistema; só uma imagem fica visível/acessível por vez. Manter texto alternativo e transparência real, mostrando o background do cabeçalho, sem base branca ou preta.
- A faixa da marca (`.masthead`) acompanha o tema: creme no claro e superfície elevada escura no dark. Por instrução expressa do usuário, imagem e contêiner permanecem transparentes, sem área clara atrás da logo, filtros ou recoloração. Isso substitui a decisão anterior de manter toda a faixa creme; a opção de área de proteção prevista no guia não deve ser aplicada contra essa preferência.
- Aparência: usar interruptor apenas com sol/lua, acionável por clique, arraste e teclado, sem menu ou opção “Sistema”. Na ausência de escolha manual, seguir o dispositivo; sem preferência detectável, usar claro. Manter a escolha manual separada em `vb-theme`, sem misturar com `vb2026-<nível>` nem removê-la ao limpar progresso. Respeitar preferência de movimento reduzido.
- Cards iniciais: verde suave para Cubs 0, amarelo para Cubs 1, laranja para Cubs 2, vermelho para Wolves e roxo para Advanced, derivados da paleta existente e adaptados ao tema. O ensaio de 06/12 alterou somente cores. Por solicitação expressa de 07/12, retirar as tags acima dos títulos da página inicial e exibir “Wolves 2 & 3” no card vermelho; essa instrução substitui a anterior de preservar essas tags/título. A mudança de texto fica em `renderLanding()`, mantendo metadados de idade/nomes usados nas outras áreas, ordem, descrições, cores, destinos e regras. Não acrescentar “9y+” nem unir trilhas.
- A main recebida em 11/12 acrescenta Cubbies antes dos cinco cards, com azul suave (`#4DA6E8` como base), e deixa vazias as idades das três trilhas Cubs. Preservar essa inclusão e as cores existentes; o merge não autoriza novo redesign.

## Segurança e privacidade

- Nunca adicionar credenciais, tokens, senhas, chaves de API ou informações sensíveis ao GitHub. Considerar o repositório potencialmente público.
- Proteger informações pessoais de alunos, responsáveis e colaboradores. Usar apenas dados fictícios em exemplos, documentação e testes.
- Verificar e manter o `.gitignore`; revisar arquivos novos e o conteúdo preparado para commit. O `.gitignore` não protege arquivos já rastreados e não substitui revisão.
- Se futuramente forem necessárias variáveis de ambiente, registrar apenas seus nomes em `.env.example`, sem valores sensíveis. Segredos exigem um ambiente servidor; variáveis inseridas em HTML/JavaScript entregue ao navegador são públicas.
- Atualmente não há leitura de `.env` nem suporte a configuração por ambiente. Não criar instruções que presumam esse suporte.
- Não copiar para documentação o endereço completo do endpoint existente nem dados de contas. Sua presença no cliente não comprova controles de acesso no servidor.
- Informar imediatamente ao usuário vulnerabilidades ou exposição identificadas, sem reproduzir dados sensíveis. Registrar impacto, evidência e pendências de confirmação; não corrigir regras de autenticação por iniciativa própria.
- Em testes locais, usar perfil de navegador sem dados reais. O cliente aponta para um serviço externo e pode retomar sincronização automaticamente quando há cadastro salvo. Para isolamento, bloquear as requisições ao Apps Script nas ferramentas do navegador; não criar registros de teste no serviço real.
- Usar ambiente de teste designado para verificar a integração online. Não exportar armazenamento do navegador, PINs ou respostas reais para arquivos versionados.

## Git e GitHub

- Conferir branch antes de qualquer alteração. Trabalhar somente em `desenvolvimento-henrique`, ou em outra branch de desenvolvimento explicitamente autorizada.
- Nunca realizar push diretamente para `main`; nunca integrar alterações na `main` nem executar deploy em produção sem autorização expressa.
- Não criar commits nem realizar push automaticamente, salvo instrução explícita do usuário. Usar mensagens claras e descritivas quando autorizado.
- Não executar comandos destrutivos, como `git reset --hard`, `git clean -fd` ou `git push --force`, sem autorização.
- Preservar alterações locais e verificar conflitos antes de integrar trabalho externo. Não fazer checkout, stash, descarte, rebase ou resolução de conflitos que esconda/sobrescreva trabalho sem avaliar o contexto.
- Verificar sincronização com o remoto no início de cada sessão. Uma referência `origin/...` sem fetch recente não comprova o estado do GitHub.
- Se acesso à rede ou escrita em `.git` impedir o fetch, registrar a limitação; não afirmar sincronização remota verificada.

## Protocolo obrigatório de início de sessão

1. Ler integralmente `AGENTS.md` e `PROJECT_STATUS.md`.
2. Conferir branch, estado local e remoto:

   ```sh
   git branch --show-current
   git status --short --branch
   git remote -v
   git fetch origin
   git rev-list --left-right --count HEAD...origin/desenvolvimento-henrique
   ```

   Os números indicam commits locais exclusivos e commits remotos exclusivos, respectivamente. Executar a comparação apenas após conferir a branch e a referência remota.
3. Identificar arquivos modificados/não rastreados, divergências e possíveis conflitos. Confirmar que `origin` corresponde ao repositório oficial.
4. Se houver alterações externas, divergências ou conflitos, informar o usuário e apresentar o procedimento adequado; não sobrescrever nem integrar arquivos automaticamente.
5. Comparar a documentação com o código existente, recuperar o contexto da tarefa e ler os arquivos afetados antes de editar.

## Protocolo obrigatório de encerramento de tarefa

1. Revisar todas as alterações e executar os testes aplicáveis; verificar regressões conforme o escopo. Para documentação, verificar links locais, coerência dos comandos, formatação e ausência de mudanças funcionais.
2. Conferir `git diff`, `git diff --check` e `git status`; arquivos novos também precisam ser lidos, pois não aparecem no diff normal antes de serem adicionados.
3. Atualizar obrigatoriamente `PROJECT_STATUS.md`: data e horário em `America/Sao_Paulo`, tarefa, decisões relevantes, testes efetivamente executados, resultados, limitações, pendências e ponto de retomada.
4. Atualizar este `AGENTS.md` somente se mudarem regras, arquitetura, padrões ou processos permanentes. Atualizar o README quando mudarem instruções de configuração ou execução.
5. Corrigir informações desatualizadas, marcar pendências resolvidas e registrar novas pendências. Não remover decisões anteriores sem justificativa. Evitar informações duplicadas ou contraditórias; manter documentação objetiva e proporcional ao projeto.
6. Apresentar resumo de alterações, testes e riscos/limitações, informando explicitamente o que permanece sem commit ou sem push. Não afirmar que o GitHub foi atualizado sem verificar um push efetivamente concluído.
7. Sempre que alterar arquivos, incluir na entrega uma mensagem de commit sugerida, clara e coerente com as alterações realizadas. Isso não autoriza criar commits ou realizar push automaticamente; a execução continua dependendo de instrução explícita do usuário.

A atualização documental é parte obrigatória da conclusão de cada tarefa.

## Continuidade entre computadores

### Iniciar em outro computador

1. Se necessário, clonar a branch autorizada conforme o README. Em clone existente, verificar alterações locais antes de trocar de branch.
2. Ler integralmente este manual e `PROJECT_STATUS.md` e executar o protocolo de início de sessão.
3. Sincronizar apenas quando seguro e com orientação/autorização aplicável. Se a árvore estiver limpa e houver somente avanço linear remoto, o procedimento sugerido é `git merge --ff-only origin/desenvolvimento-henrique`; apresentar antes o diagnóstico de alterações externas. Em divergência, parar a integração e definir o procedimento com o usuário.
4. Configurar o ambiente conforme o README e retomar pela seção “Ponto de retomada” do status.

### Antes de trocar de computador

1. Salvar arquivos, revisar alterações e atualizar a documentação, inclusive arquivos não rastreados relevantes.
2. Revisar informações sensíveis e exclusões do `.gitignore`.
3. Preparar a relação de arquivos e os comandos de commit/push. Executá-los somente quando autorizados; enviar exclusivamente para a branch de desenvolvimento autorizada.
4. Após eventual push autorizado, confirmar sucesso e comparar `HEAD` com a referência remota atualizada. Registrar a situação real de sincronização.
5. Se não houver autorização ou acesso para envio, deixar explícito que o trabalho está somente neste computador. Arquivos locais e commits sem push não ficam disponíveis automaticamente em outro computador.

O progresso de alunos em `localStorage` é separado do código e não acompanha clone, commit ou push. Não transferir dados pessoais pelo Git. O comportamento de recuperação online depende da integração externa e requer validação própria.
