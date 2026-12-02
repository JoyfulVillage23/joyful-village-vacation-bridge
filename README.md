# Joyful Village Vacation Bridge

Aplicação da Joyful Village para praticar inglês nas férias, organizada por nível e por atividades diárias. O calendário atual cobre **23/12/2026 a 31/01/2027**, com 40 dias de atividades.

Repositório oficial: https://github.com/JoyfulVillage23/joyful-village-vacation-bridge.

## Antes de contribuir

Leia integralmente [AGENTS.md](AGENTS.md) e [PROJECT_STATUS.md](PROJECT_STATUS.md). Trabalhe na branch `desenvolvimento-henrique`, preserve funcionalidades e alterações locais. Commits e push exigem instrução do usuário. Push direto para `main`, merge na `main` e deploy em produção não fazem parte do fluxo autorizado.

## Estrutura e tecnologias

| Arquivo | Responsabilidade |
| --- | --- |
| `index.html` | Estrutura da interface e carregamento dos arquivos CSS/JavaScript |
| `styles.css` | Estilos, temas e layout responsivo |
| `script.js` | Dados de atividades, regras, interface dinâmica, armazenamento e integração |
| `assets/joyful-village-logo.png` | Logo original transparente usada no cabeçalho |
| `AGENTS.md` | Instruções permanentes para agentes e desenvolvedores |
| `PROJECT_STATUS.md` | Progresso, decisões, testes, pendências e retomada |
| `README.md` | Configuração e execução local |
| `.gitignore` | Exclusões de arquivos locais e sensíveis |

O cliente usa JavaScript sem framework, `localStorage`, `fetch`, Clipboard e SVG inline. As fontes Fredoka e Nunito vêm do Google Fonts; músicas, vídeos e playlists abrem no YouTube. A sincronização e a pontuação dependem de um Google Apps Script cujo código não está versionado aqui.

Não há `package.json`, instalação de dependências ou etapa de build. Não há leitura de variáveis de ambiente. A hospedagem oficial, a URL pública e o processo de deploy estão **pendentes de confirmação**; não presumir GitHub Pages ou outro provedor pelo nome do repositório.

O HTML carrega `styles.css` por um link relativo e `script.js` ao final da página, após os elementos da interface. Mantenha os três arquivos na mesma pasta e preserve `assets/` ao copiar o projeto ou preparar uma publicação autorizada.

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

- Níveis: Wolf Cubs, Wolves e Wolves 4 & Advanced, acessíveis pelos hashes `#wolf-cubs`, `#wolves` e `#advanced`.
- Categorias: Songs, Relationships, Mindfulness, Video e Goals; até duas atividades selecionadas por dia.
- Respostas escritas e emoções em atividades aplicáveis, notas e assinatura digitada do responsável.
- Contagem de dias com alguma atividade selecionada, barra de progresso e resumo copiável. O rótulo “Day Streak!” representa essa contagem; o bônus de sequência exibido em pontos vem do servidor.
- Salvamento no navegador separado por nível, sob chaves `vb2026-<nível>`. Não há separação local por aluno.
- Cadastro/conexão por primeiro nome, teacher, sessão e PIN de quatro dígitos; sincronização automática após conexão e exibição dos totais retornados pelo Apps Script.
- Apagamento do progresso local mediante segundo clique de confirmação. Não equivale a apagar dados no servidor.
- Layout ajustado à largura do aparelho, com textos e campos maiores, botões com altura mínima de 48px e meses empilhados em telas menores. Diálogos aproveitam a largura do celular e mantêm o cabeçalho/fechar visíveis durante a rolagem. Os textos e as regras existentes foram preservados.
- Recursos Digitais em duas colunas com cards quadrados até 600px, preservando títulos, tipos e links; em telas maiores, mantém-se a grade adaptativa.
- Logo original transparente no cabeçalho, sem base branca; o fundo visível é o próprio cabeçalho nos dois temas.
- Interruptor de sol/lua, sem menu, alterna entre claro/escuro por clique, toque ou arraste horizontal. Sem escolha manual salva, acompanha o dispositivo; sem preferência detectável, usa claro. Enter/Espaço alternam e as setas esquerda/direita escolhem claro/escuro; a animação respeita movimento reduzido.
- A escolha manual fica em `vb-theme`, é independente do progresso e se sincroniza entre abas da mesma origem. Se o armazenamento estiver indisponível, a troca funciona na página atual. Não há opção visual “Sistema”; o comportamento automático é usado quando não existe preferência manual válida.
- Temas claro/escuro e layouts verificados em Chrome com larguras de 320 a 1280px. Validação em aparelhos físicos, Safari e auditoria completa de acessibilidade permanecem pendentes.

Consulte o status para a classificação de verificação de cada funcionalidade e os riscos conhecidos. A existência desses fluxos no código não comprova funcionamento integral da integração online.

## Verificação e testes

Com Node.js instalado, execute esta verificação de sintaxe na raiz (não acessa a API):

```sh
node --check script.js
git diff --check
git status --short --branch
```

Não há suíte automatizada versionada. Para uma alteração funcional, verificar localmente os fluxos afetados e eventuais regressões: navegação nos três níveis; abertura e fechamento de dias; limite de duas atividades; respostas, notas e assinatura; recarga e isolamento de armazenamento; resumo e cópia; confirmação de apagamento; responsividade, tema e teclado. Usar exclusivamente dados fictícios. Testes online exigem ambiente de teste designado e conferência do estado no servidor; esse ambiente ainda precisa ser identificado.

Antes de encerrar uma tarefa, registrar resultados e limites no `PROJECT_STATUS.md`, inclusive quando só houver análise estática ou simulação.

## Continuidade e publicação de alterações

O fluxo completo entre computadores está no `AGENTS.md`. Atualize a documentação e revise todos os arquivos antes de preparar commits. Alterações ficam disponíveis em outro computador somente após commit e push autorizados e concluídos; progresso de alunos no navegador não é transportado pelo Git.

Para registrar o controle de tema, a logo e a documentação correspondente, os comandos sugeridos, **somente após autorização**, são:

```sh
git add index.html styles.css script.js AGENTS.md PROJECT_STATUS.md README.md
git diff --cached --check
git diff --cached
git commit -m "feat: adiciona interruptor de tema e remove fundo da logo"
git push origin desenvolvimento-henrique
```

Antes do envio, refaça as verificações de branch, estado e sincronização. Não execute push se surgir divergência não resolvida. Não há instrução de deploy enquanto hospedagem e processo oficial não forem confirmados.
