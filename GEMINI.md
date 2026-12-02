# GEMINI.md - Memória do Projeto MEI Manager

Arquivo de contexto persistente para transferências de sessão e recuperação rápida do estado técnico do projeto.

---

## 1. Visão Geral e Stack

* **Propósito**: Aplicação multiplataforma (**Mobile + Web + PWA**) para gestão financeira e fiscal do Microempreendedor Individual (MEI), cobrindo receitas, despesas, guias DAS, notas fiscais, alertas inteligentes de faturamento e suporte a contadores autônomos que gerenciam múltiplos clientes MEI.
* **Frontend**: React Native `0.88.1`, React `19.3.0`, React Native Web `^0.21.4`, Expo SDK `58.0.26`, Expo Router `v6` (com Static Rendering Web + PWA), TypeScript `~6.0.3`.
* **Backend**: API Laravel 12 (`^12.0`) com autenticação via Laravel Sanctum (Tokens Bearer) utilizando ORM padrão Eloquent, compatível com **PostgreSQL (Neon.tech em homologação/produção)** e **MySQL (Laragon local)**. Repositório: [Felipe-Cjesus/mei-api](https://github.com/Felipe-Cjesus/mei-api).
* **Principais Dependências**:
  * Navegação: `expo-router` (baseado em arquivos), `@react-navigation/native`
  * Armazenamento Seguro e Cache: `src/utils/storage.ts` (`expo-secure-store` no nativo e `localStorage` na Web), `@react-native-async-storage/async-storage` (empresa ativa/preferências)
  * Rede e Datas: `axios`, `date-fns`
  * UI, Animações e Feedback: `react-native-toast-message`, `@expo/vector-icons`, `expo-document-picker`, `Animated` (`MeiThermometer`, `AnimatedFilterPanel`, `HoverPressable`, `BottomTabBar`, `Sidebar`)

---

## 2. Regras, Comandos e Padrões do Projeto

* **Estrutura de Rotas**:
  * `app/`: Estrutura de navegação do Expo Router.
  * Grupos de rotas: `(auth)/` para login/cadastro, `(tabs)/` para a navegação principal (Início, Financeiro, Notas, Gráficos), e pastas para fluxos específicos (`das/`, `expense/`, `income/`).
  * `app/+html.tsx`: Root HTML Web/PWA obrigatório no Expo SDK 58+ com `useServerDocumentContext()` (`{headNodes}` e `{bodyNodes}`) e `<ScrollViewStyleReset />`.
* **Contextos Globais**:
  * `contexts/AuthContext.tsx`: Gerencia autenticação, token JWT/Sanctum e estado do usuário logado via `src/utils/storage.ts`.
  * `contexts/EnterpriseContext.tsx`: Gerencia a lista de empresas e a **Empresa Ativa** selecionada no momento, persistida no `AsyncStorage`.
* **Componentes Reutilizáveis**:
  * Localizados em `src/components/` (`Input`, `Button`, `HoverPressable`, `AnimatedFilterPanel`, `DateInput` / `DateInput.web`, `Header`, `HeaderSecundary`, `MeiThermometer`, `CustomToast`, `KeyboardDismissWrapper`, `EnterprisePickerModal`, `BottomTabBar`, Toggles).
* **Temas e Cores**:
  * Centralizados em `src/theme/colors.ts`.
* **Padrão de Feedback & Erros**:
  * **Toast como padrão único** para todas as mensagens de erro, sucesso e aviso (`Toast.show`) tanto no mobile quanto no desktop.
  * Nunca usar `console.error` para erros esperados de API/validação (evita abertura de overlay/LogBox de erro de código na tela do usuário).
  * Usar `confirmAction` (`src/utils/platform.ts`) para confirmações destrutivas (exclusões e logout).
* **Comandos Principais (Windows PowerShell / cmd.exe)**:
  * Verificação TypeScript: `cmd.exe /c "node ./node_modules/typescript/bin/tsc --noEmit"`
  * Verificação ESLint: `cmd.exe /c "node ./node_modules/eslint/bin/eslint.js . --ext .js,.jsx,.ts,.tsx"`
  * Dev Web (Desktop e Navegador Mobile): `cmd.exe /c "npx expo start --web -c"`
  * Dev Mobile + Web (Expo Go / Rede Wi-Fi): `cmd.exe /c "npx expo start -c"`
  * Build Estático Web/PWA: `cmd.exe /c "npx expo export --platform web"` e teste local via `cmd.exe /c "npx serve dist"`
  * Backend Local (Laragon aceitando Wi-Fi): `php artisan serve --host=0.0.0.0 --port=8000`
  * Testes Backend (Laravel): `cmd.exe /c "cd /d C:\laragon\www\mei-app-API\mei-api && php artisan test"`

---

## 3. Estado Atual (Onde paramos)

Concluímos integralmente a **Fase 1** (Correções de Inconsistências Críticas e Bugs), o **Seletor Global de Empresas (Multi-tenant Reativo)**, a **Fase 2** (Telas Faltantes e Recursos Pendentes), a **Fase 3** (Dashboard e Inteligência de Negócio MEI), a **Fase 5** (Web + PWA Nível 1) e o deploy online da **Fase 7** (**Neon.tech** + **Render.com** + **Vercel**).

### Arquivos Criados ou Alterados Recentemente (Web/PWA, Deploy Online & Polimento):
* **Tradução de Erros, Visibilidade de Senha e Favicon Web**:
  * `src/utils/errorMessages.ts`: Criado tradutor centralizado (`getApiErrorMessage`, `translateApiMessage`) convertendo mensagens de validação Laravel/Axios em inglês (ex: e-mail/CNPJ duplicado, tamanho de senha, erro de rede) para pt-BR em `login.tsx`, `register.tsx`, `Enterprise.tsx`, `Invoice.tsx`, `income/create.tsx`, `expense/create.tsx` e `das/create.tsx`.
  * `src/components/Input.tsx`: Adicionado botão com ícone `eye`/`eye-off` (`Feather`) para alternar visibilidade da senha em todos os inputs com `secureTextEntry`.
  * `app.json`, `app/+html.tsx` e `public/favicon.png`: Configurado o favicon do navegador utilizando `assets/images/mei-manager-logo.png` (gerando `favicon.ico` e `<link rel="icon" type="image/png" href="/favicon.png" />`).
* **Animações e Polimento Visual (Mobile + Desktop Web)**:
  * `src/components/MeiThermometer.tsx`: Adicionada animação suave (`Animated.timing`, `Easing.out(Easing.cubic)`, `650ms`) de progressão e regressão na barra de progresso do limite MEI para Mobile e Web.
  * `src/components/HoverPressable.tsx` e `src/components/Button.tsx`: Criado suporte a animação de hover (`translateY`, `scale`, destaque de cor/sombra e `cursor: pointer`) exclusivo para Desktop Web (`Platform.OS === 'web'`, `width > 768` e `(hover: hover)`), preservando comportamento nativo de toque no mobile; aplicado nos botões de ação de `Finance.tsx`, `Invoice.tsx`, `index.tsx`, `income/create.tsx`, `expense/create.tsx`, `das/create.tsx`, listagens, `Header.tsx` e `HeaderSecundary.tsx`.
  * `src/components/AnimatedFilterPanel.tsx`: Painel expansível com medição dinâmica via `onLayout` e animação suave de abertura/fechamento (`maxHeight`, `opacity`, `translateY`) aplicado nas listagens `income/list.tsx`, `expense/list.tsx` e `das/list.tsx`.
* **Padronização de Headers, Rodapé, DateInput e Toast**:
  * `src/components/Header.tsx` e `src/components/HeaderSecundary.tsx`: Compactados e padronizados na mesma altura; `Header.tsx` simplificado para exibir apenas Nome da Empresa (com chevron) e CNPJ, movendo cidade/UF e endereço para os cards de `src/components/EnterprisePickerModal.tsx`.
  * `src/components/BottomTabBar.tsx`: Corrigido badge oval no mobile definindo dimensões quadradas fixas (`38x38`, `borderRadius: 19`) em `TabBarItem` com `useRef` na animação de escala e altura de barra reduzida (`72px`/`80px`).
  * `src/components/DateInput.web.tsx` e `src/components/DateInput.tsx`: Substituído `<input type="date">` por um componente padronizado com ícone de calendário e **Modal de Calendário Customizado** no Design System do app (navegação mensal, seleção rápida de ano e atalho "Hoje"), garantindo consistência entre Desktop Web e navegadores Mobile.
  * **Correções de Nós de Texto Web e Hidratação**: Convertidas expressões `{string && ...}` para `Boolean(...)` em `Header.tsx`, `Input.tsx`, `DateInput.tsx`, `DateInput.web.tsx`, `EnterprisePickerModal.tsx`, `Account.tsx`, `Enterprise.tsx`, `das/list.tsx` e `expense/list.tsx` (eliminando `Unexpected text node` no `react-native-web`). Adicionado `useServerDocumentContext()` (`headNodes` e `bodyNodes`) em `app/+html.tsx` e guarda `mounted` no `ResponsiveWebShell` de `app/_layout.tsx`.
  * **Toast Universal e Limpeza de LogBox**: Removidos `console.error` de erros de API/validação e padronizadas todas as mensagens com `Toast.show` (`login.tsx`, `register.tsx`, `Enterprise.tsx`, `Invoice.tsx`, `Sidebar.tsx`, `expense/list.tsx`, etc.) com `CustomToast.tsx` responsivo via `useWindowDimensions()`.
* **Refactor Visual e Design System do Gerenciador Financeiro**:
  * `app/(tabs)/Finance.tsx`: Redesenhado como Hub Executivo com card de identificação da empresa em gestão, módulos temáticos de Receitas (verde esmeralda `#10b981`), Despesas (laranja coral `#f97316`) e Guia DAS (azul cobalto `#2563eb`), botões de ação com hierarquia visual (primário preenchido + secundário contornado) e card de orientação fiscal do MEI.
  * `app/income/create.tsx`, `app/expense/create.tsx`, `app/das/create.tsx`: Padronizados com container em card flutuante moderno (`#ffffff`, bordas `#e2e8f0` e elevação suave), cabeçalho de categoria com ícone temático e subtítulo explicativo, badge de empresa ativa, campos monetários destacados, suporte completo a anexo de comprovante/NF em despesas e botões de envio com feedback de carregamento (`ActivityIndicator`).
  * `app/income/list.tsx`, `app/expense/list.tsx`, `app/das/list.tsx`: Listagens modernizadas com barra superior de contadores dinâmicos, botão de atalho `+ Nova`, painel recolhível de filtros (busca textual e data), cards de transação elegantes com barra lateral temática, valores com tipografia destacada (`+ R$` verde, `- R$` escuro), badges de status em pílula com cores semânticas (Recebido/Pago, Pendente, Vencido, Isento), atalhos circulares suaves de edição/exclusão, empty states acolhedores e paginação fluida com chevrons.
* **Validação Obrigatória de Empresa (Backend & Frontend)**:
  * `app/Http/Controllers/IncomeController.php`, `ExpenseController.php`, `InvoiceController.php`, `DasPaymentController.php`: Regra de validação alterada de `'nullable'` para `'required'` na criação e `'sometimes', 'required'` na atualização, com garantia de pertencimento ao usuário logado (`Rule::exists('enterprises', 'id')->where(...)`). Tentativas de registrar sem empresa agora retornam HTTP 422 Unprocessable Entity.
  * `tests/Feature/MultiEnterpriseTest.php`: Atualizado teste `test_enterprise_id_is_required_for_financial_and_invoice_records` cobrindo a rejeição (422) de lançamentos de Receita, Despesa, NF e DAS sem empresa. 12 testes passando 100% com 69 asserções.
  * `app/income/create.tsx`, `app/expense/create.tsx`, `app/das/create.tsx`: Adicionada verificação prévia no `handleSubmit` para bloquear submissão se `!activeEnterprise?.id`, Toast de erro explicativo, redirecionamento para `/Enterprise`, banner visual amigável avisando sobre a necessidade de empresa com botão de cadastro rápido e badge contextual indicando a empresa ativa vinculada ao lançamento.
  * `app/(tabs)/Invoice.tsx`: Bloqueio no botão "Emitir / Incluir NF" e no salvamento do modal se não houver empresa selecionada, aviso em banner e badge da empresa ativa.
  * `app/(tabs)/Finance.tsx`: Interceptação dos botões "Incluir" (Receita, Despesa e DAS) com Toast e redirecionamento caso não haja empresa ativa, além de banner de alerta orientando o cadastro.
* `src/components/CustomToast.tsx` e `app/_layout.tsx`: Redesenhado o componente de Toast com card flutuante moderno, barra de destaque colorida (verde, vermelho, azul), ícones contextuais e tipografia refinada.
* `app/expense/create.tsx`: Substituído o legado `Alert.alert` por chamadas a `Toast.show` no salvamento e validação de despesas.
* `src/components/DateInput.tsx`: Corrigido o bug de foco automático indevido ao fechar o seletor de data, garantindo a desativação do teclado e desfoque prévio dos campos de texto antes e depois de abrir o modal.
* `src/components/Input.tsx` e formulários (`income/create.tsx`, `expense/create.tsx`, `das/create.tsx`, `Enterprise.tsx`, `login.tsx`, `register.tsx`): Resolvido problema de fechamento de teclado no iOS com `TouchableWithoutFeedback` no fundo da tela, suporte a arraste para fechar (`keyboardDismissMode="on-drag"`), `keyboardShouldPersistTaps="handled"` e botão "Concluído" no teclado.
* `app/Sidebar.tsx`: Redesenhado completamente como um drawer premium moderno: animações com driver nativo (GPU 60fps) e física de mola (`Animated.spring`), card de perfil com avatar de iniciais e chip de empresa ativa, itens categorizados com ícones estilizados em caixas suaves, atalho direto para notificações, confirmação de encerramento de sessão e rodapé institucional.
* `src/components/HeaderSecundary.tsx`: Atualizado com suporte a `showBackButton` e `onBack`, renderizando uma seta padrão estilizada em círculo translúcido (`Feather name="arrow-left"`) no canto superior esquerdo e mantendo o título perfeitamente centralizado.
* `app/Account.tsx`, `app/Enterprise.tsx`, `app/Notification.tsx`, `app/das/create.tsx`, `app/das/list.tsx`, `app/expense/create.tsx`, `app/expense/list.tsx`, `app/income/create.tsx`, `app/income/list.tsx`: Removidos todos os botões inferiores obsoletos "Voltar" e padronizada a nova seta estilizada no cabeçalho superior esquerdo.
* `app/(auth)/register.tsx`: Adicionada seta estilizada de voltar no topo esquerdo e removido o botão inferior "Voltar para login".
* `app/(tabs)/index.tsx`: Substituído o seletor genérico de data e botão redundante "Filtrar" por um Seletor Anual Dedicado com botões de navegação rápida (`<` e `>`) e modal de escolha direta de ano, com atualização reativa instantânea do resumo e do termômetro.
* `src/components/MeiThermometer.tsx`: Ajustado cabeçalho do termômetro com `flexWrap: 'wrap'`, `gap: 6` e texto conciso (`Limite Seguro`), eliminando o transbordamento horizontal fora do card em telas mobile.
* `src/components/DateInput.tsx`: Integração com `useColorScheme()` para suporte adaptativo ao Modo Escuro (Dark Mode) do iOS (`themeVariant={isDark ? 'dark' : 'light'}` e letras brancas legíveis no tema escuro).
* `app/_layout.tsx`: Silenciado aviso de depreciação de terceiros (`DateTimePicker: onChange is deprecated`) tanto no LogBox quanto na saída de terminal do Metro via interceptador de `console.warn`.
* `app/(tabs)/_layout.tsx`: Migrado de `createBottomTabNavigator` manual (@react-navigation/bottom-tabs v7) para o componente nativo `<Tabs>` do `expo-router`.
* `src/components/BottomTabBar.tsx`: Adaptado para a interface de propriedades de tab bar do Expo Router (`navigateToTab`, `emitter`, `navigation`), garantindo suporte tanto a navegação direta quanto eventos de tab.
* `services/api.ts` e `.env`: Configurado `EXPO_PUBLIC_API_URL` com fallback para `http://192.168.0.13:8000/api` para testes no celular físico via Expo Go apontando para o Laragon local.
* `package.json` / `app.json` / `eslint.config.js`: Atualizados para Expo SDK 58 (`expo@~58.0.26`, `react-native@0.88.1`, `react@19.3.0`), resolvendo incompatibilidade com o Expo Go do iOS.
* `src/components/MeiThermometer.tsx`: Componente visual do teto fiscal MEI (R$ 81.000,00) com barra de progresso proporcional, valores acumulados, margem restante/excedida, badges de status dinâmicos (verde, laranja e vermelho) e orientações tributárias.
* `app/(tabs)/index.tsx`: Integrado o `MeiThermometer`, adicionado `ScrollView` com `RefreshControl` para pull-to-refresh e dependências de hooks corrigidas.
* `app/(tabs)/Chart.tsx`: Dashboard financeiro completo com navegação por anos, KPIs anuais (Receitas, Despesas + DAS, Resultado Líquido, Margem de Lucro e NFs), gráfico de barras mensais interativo de 12 meses e card de detalhamento por mês selecionado.
* `src/utils/masks.ts`: Módulo de máscaras e parsing numérico com suporte a CNPJ (`maskCnpj`), Moeda BRL (`maskCurrency`), Mês/Ano (`maskReference`), Data (`maskDate`) e conversor seguro para float (`currencyToNumber`).
* `app/income/list.tsx`: Ações de edição (Modal com `PUT /incomes/{id}`) e exclusão (`DELETE /incomes/{id}` com confirmação), além de layout modernizado com action buttons nos cards.
* `app/expense/list.tsx`: Ações de edição (Modal com `PUT /expenses/{id}` e seleção de tipo) e exclusão (`DELETE /expenses/{id}` com confirmação) nos cards.
* `app/das/list.tsx`: Ações de edição (Modal com `PUT /das-payments/{id}` e atualização de datas/status) e exclusão (`DELETE /das-payments/{id}` com confirmação).
* `src/components/TogglePaymentStatus.tsx`: Adicionado suporte ao status `'overdue'` (Vencido) alinhado ao backend.
* `app/Enterprise.tsx`: Máscara automática de CNPJ aplicada no formulário.
* `app/income/create.tsx`, `app/expense/create.tsx`, `app/das/create.tsx`: Máscaras de moeda e referência integradas nos inputs e sanitização antes do envio para a API.
* `services/api.ts`: Variável `PRODUCTION_BASE_URL` exportada e suporte a `process.env.EXPO_PUBLIC_API_URL`.
* `contexts/EnterpriseContext.tsx`: `fetchEnterprises` envolvido em `useCallback` eliminando warnings de hooks.
* `app/(tabs)/Invoice.tsx`: Módulo completo de Notas Fiscais com listagem paginada por empresa e ano, métricas de faturamento e quantidade de NFs, exclusão (`DELETE /invoices/{id}`), abertura de anexo PDF/XML e modal de cadastro com upload multipart (`POST /invoices`).
* `app/Notification.tsx`: Central de Notificações com filtros dinâmicos (Todas, Não lidas, Guia DAS, Limite MEI), marcação individual de leitura (`PUT /alerts/{id}/read`), marcação em lote, pull-to-refresh e badges temáticos.
* `app/Account.tsx`: Perfil do usuário com avatar de iniciais, exibição da empresa ativa com link de troca rápida, atalhos do sistema, metadados de versão e fluxo de encerramento de sessão (Logout).
* `contexts/EnterpriseContext.tsx`: Contexto global para armazenar a lista de empresas e a empresa ativa (`activeEnterprise`), com persistência local em `@active_enterprise_id`.
* `src/components/EnterprisePickerModal.tsx`: Modal interativo para seleção de cliente/empresa, indicação da empresa ativa e botão para novo cadastro.
* `app/_layout.tsx`: `EnterpriseProvider` adicionado no topo da árvore de componentes.
* `src/components/Header.tsx`: Seletor interativo no topo exibindo nome da empresa ativa, CNPJ e ícone chevron para troca rápida de contexto.
* `app/(tabs)/index.tsx`: Home reativa à troca de empresa (`activeEnterprise.id`), requisição de relatório enviando `enterprise_id` e ano, com proteção contra envio de ano `1970` quando nulo.
* `app/Enterprise.tsx`: Redesenhada com suporte a carregar empresas (`GET /enterprises`), alternar empresa ativa, atualizar empresa (`PUT /enterprises/{id}`) e cadastrar novos clientes (`POST /enterprises`).
* `app/das/create.tsx`: Rota corrigida de `/das` para `/das-payments` (fim do erro 404), valor monetário tratado e anexo automático de `enterprise_id`.
* `app/das/list.tsx`: Títulos corrigidos de "Receitas" para "Guias DAS", filtros ajustados para `reference` e `year`, e isolamento por `enterprise_id`.
* `app/expense/create.tsx`: Enum `type` corrigido para `'manual' | 'nota_fiscal'` (fim do erro 422), captura de arquivo corrigida para `result.assets[0]` e anexo de `enterprise_id`.
* `app/expense/list.tsx` e `app/income/list.tsx`: Reatividade automática na troca de empresa e envio de `enterprise_id`.
* `app/income/create.tsx`: Inclusão de receita anexando `enterprise_id` da empresa ativa.
* `src/components/ToggleType.tsx`: Ajustado para valores `'manual' | 'nota_fiscal'` e correção do bug visual de estilos ativos.
* `app/Sidebar.tsx`: Adicionado `pointerEvents={visible ? 'auto' : 'none'}` para evitar bloqueio de toques na tela quando fechado.
* `src/styles/index.js`: Remoção de tipagens inválidas Flow/TS em arquivo JS (fim do erro de parsing do ESLint).
* `contexts/AuthContext.tsx`: Removido o delay artificial de 2 segundos no startup.
* `analise_projeto_mei.md`: Relatório e roadmap atualizados.

---

## 4. Decisões Técnicas

1. **Contexto Ativo de Empresa no Frontend**:
   * *Decisão*: Criar uma empresa ativa global em vez de carregar dados misturados de múltiplos clientes.
   * *Motivo*: Atende tanto o MEI individual quanto contadores autônomos que gerenciam dezenas de clientes, mantendo as telas simples e focadas em uma empresa por vez.
2. **Compatibilidade com Contratos da API sem quebrar regras**:
   * *Decisão*: Adequar os formulários e enums do frontend para os formatos esperados pelo Laravel (`manual` e `nota_fiscal` em minúsculas; rota `/das-payments`; upload multipart com `result.assets[0]`).
   * *Motivo*: Evita necessidade de refatorar a API imediatamente para que os fluxos básicos do aplicativo voltem a funcionar.
3. **Persistência da Empresa Ativa**:
   * *Decisão*: Salvar o ID da empresa ativa no `AsyncStorage`.
   * *Motivo*: Quando o usuário fecha e reabre o app, ele continua no mesmo cliente que estava visualizando.
4. **Infraestrutura Online Gratuita (Neon.tech + Render.com + Vercel)**:
   * *Decisão*: Utilizar **Neon.tech (PostgreSQL)** para o banco de dados, **Render.com (Docker com PHP 8.3 + `pdo_pgsql`)** para a API Laravel e **Vercel** para o frontend estático Web + PWA (`npx expo export --platform web` + `vercel.json` com `cleanUrls`).
   * *Motivo*: Após a remoção de chamadas exclusivas de MySQL no backend em favor do ORM padrão do Laravel, tornou-se possível usar o plano gratuito do Neon.tech. Para evitar erro `SQLSTATE[25P02]` nas transações DDL das migrations no Laravel, a variável `DB_URL` no Render deve apontar para a conexão **Direct** do Neon (sem `-pooler` no hostname). Para builds Android opcionais, manter **Expo EAS Build** como alternativa gratuita.
5. **Obrigatoriedade de Empresa em Ambos os Lados (Backend e Frontend)**:
   * *Decisão*: Validar estritamente o vínculo de empresa (`enterprise_id`) tanto no backend Laravel quanto no aplicativo React Native.
   * *Motivo*: O backend atua como autoridade máxima de segurança e integridade referencial do banco de dados (Single Source of Truth), impedindo registros órfãos com `enterprise_id = NULL` que quebrariam os alertas do MEI e os cálculos do termômetro de faturamento. O frontend fornece uma experiência de usuário (UX) excelente e proativa, bloqueando o envio antes da chamada de rede, exibindo banners de aviso com botão de ação rápida para cadastrar empresa e chips visuais informando a qual CNPJ o lançamento pertence.
6. **Distribuição Multiplataforma via Expo Web + PWA (Caminho 1)**:
   * *Decisão*: Adaptar a base atual em Expo/React Native (`react-native-web`) para rodar no navegador como **Web App / PWA (Progressive Web App)** em dispositivos móveis (iOS/Android) e desktop, sem reescrever o projeto do zero.
   * *Motivo*: Eliminar a dependência e burocracia da App Store da Apple (conta paga e revisões de publicação), permitindo instalação direta pela opção *"Adicionar à Tela de Início"* no Safari/Chrome, além de acesso completo pelo navegador no computador aproveitando 100% das telas e componentes já construídos.
   * *Estratégia Visual*: Iniciar pelo **Nível 1** (shell centralizado com `maxWidth` em telas largas no layout raiz, sem alterar estilos internos das telas), podendo evoluir posteriormente para o **Nível 2** (menu lateral fixo e grids em múltiplas colunas no desktop).

---

## 5. Próximos Passos (TODO)

Lista priorizada para as próximas sessões:

### 📌 Fase 2: Telas Faltantes e Recursos Pendentes (Concluída ✅)
- [x] **Notas Fiscais (`app/(tabs)/Invoice.tsx`)**:
  - Implementada tela completa com listagem paginada consumindo `GET /invoices` com filtro por empresa e ano.
  - Modal de cadastro consumindo `POST /invoices` com upload multipart de arquivo PDF/XML.
  - Opção para visualizar/abrir o anexo da nota fiscal e exclusão de notas (`DELETE`).
- [x] **Central de Notificações & Alertas (`app/Notification.tsx`)**:
  - Implementada tela completa consumindo `GET /alerts` com filtros de leitura e tipo.
  - Visualização de avisos de vencimento de DAS e limites de faturamento do MEI (80%, 100%, excedido).
  - Ação de marcar alerta como lido (`PUT /alerts/{id}/read`) individual e em lote.
- [x] **Perfil e Conta (`app/Account.tsx`)**:
  - Exibição de informações do usuário autenticado, empresa ativa, atalhos do sistema e logout seguro.

### 📌 Fase 3: Dashboard e Inteligência de Negócio MEI (Concluída ✅)
- [x] **Termômetro do Limite Anual do MEI (R$ 81.000,00)**:
  - Componente dedicado `MeiThermometer.tsx` na Home exibindo teto fiscal, progresso percentual, margem restante/excedida, avisos de enquadramento tributário e cores dinâmicas (verde, laranja e vermelho).
- [x] **Gráficos Financeiros (`app/(tabs)/Chart.tsx`)**:
  - Dashboard completo consumindo `GET /reports/monthly`, navegação por ano, resumo anual (KPIs), gráfico interativo de barras de 12 meses (Receitas x Despesas) e detalhamento dinâmico por mês selecionado.
- [x] **Edição e Exclusão nas Listagens**:
  - Adicionadas ações de editar (modal interativo com `PUT`) e excluir (confirmação e `DELETE`) nas listagens de Receitas (`income/list.tsx`), Despesas (`expense/list.tsx`) e DAS (`das/list.tsx`).
- [x] **Máscaras de Entrada (`src/utils/masks.ts`)**:
  - Módulo reutilizável com máscaras para CNPJ (`00.000.000/0000-00`), Moeda BRL (`R$ 0,00`), Referência (`MM/AAAA`) e conversão segura para float. Aplicado em todos os cadastros e formulários de edição.

### 📌 Fase 4: Infraestrutura Online & Alinhamento Multi-empresa (Concluída ✅)
- [x] **Banco de Dados & Hospedagem Gratuita**:
  - Banco PostgreSQL configurado no **Neon.tech** (conexão direta via `DB_URL` sem `-pooler` para compatibilidade com migrations do Laravel).
  - Backend Laravel 12 (`mei-api`) publicado via Docker (PHP 8.3 + `pdo_pgsql`) no **Render.com** conectado ao Neon.tech.
- [x] **No repositório Laravel (`mei-api`) - Alinhamento Multi-empresa Concluído ✅**:
  - Alterado `EnterpriseController@index` de `->first()` para `->get()` para listar todas as empresas do usuário.
  - Criada migration adicionando a coluna `enterprise_id` nas tabelas `incomes`, `expenses`, `invoices` e `das_payments`.
  - Criada migration adicionando `enterprise_id` na tabela `alerts`.
  - Atualizado comando `GenerateAlerts` para cálculo de faturamento individual por empresa MEI (eliminando falsos positivos de soma de múltiplos CNPJs) e vinculando alertas de DAS à empresa correspondente.
  - Atualizados os controllers para filtrar queries e validar permissões por `enterprise_id`.
  - Suíte de testes `MultiEnterpriseTest.php` com 12 testes e 59 assertions passando 100%.
- [x] **No Frontend (`mei-app-manager`)**:
  - Configurado `EXPO_PUBLIC_API_URL` apontando para a API publicada no Render (tanto em testes locais quanto no deploy da Vercel).
  - [ ] *(Opcional Mobile Nativo)* Configurar `eas.json` para compilar APKs via EAS Build.
  - [x] Implementada chamada a `POST /logout` em `contexts/AuthContext.tsx` para revogar o token Bearer no Laravel Sanctum ao encerrar a sessão (com limpeza garantida em `finally` e proteção contra loop no interceptor 401).

### 📌 Fase 5: Migração e Compatibilidade Web + PWA (Implementada — Nível 1 ✅)
Objetivo: Permitir acesso pelo navegador no desktop e instalação via PWA no iOS/Android sem depender das lojas de aplicativos, mantendo o código atual do projeto.

- [x] **1. Armazenamento de Sessão Compatível com Web (`src/utils/storage.ts` e `contexts/AuthContext.tsx`)**:
  - Criado adaptador multiplataforma (`getStorageItem`, `setStorageItem`, `deleteStorageItem`) utilizando `localStorage` na Web (com guarda para SSR/export estático) e `expo-secure-store` no iOS/Android.
- [x] **2. Seletor de Data Customizado Compatível com Web (`src/components/DateInput.web.tsx` e `DateInput.tsx`)**:
  - Criado componente `.web.tsx` com campo padronizado (ícone de calendário + `dd/MM/yyyy`) e Modal de Calendário Customizado no Design System do projeto, funcionando igualmente no Desktop e em navegadores Mobile sem depender de `<input type="date">` nativo.
- [x] **3. Upload Multipart de Arquivos e Alertas/Confirmações na Web (`src/utils/platform.ts`, `app/expense/create.tsx`, `app/(tabs)/Invoice.tsx`)**:
  - Criado helper `appendPickedFileToFormData` enviando `file.file` (ou blob via `fetch`) na Web e `{ uri, name, type }` no nativo.
  - Criado helper `confirmAction` (`window.confirm` na Web e `Alert.alert` no nativo) para exclusões e logout; mensagens de erro/sucesso padronizadas 100% via `Toast.show`.
- [x] **4. Tratamento de Foco e Teclado no Desktop (`src/components/KeyboardDismissWrapper.tsx`)**:
  - Wrapper condicional que aplica `TouchableWithoutFeedback` + `Keyboard.dismiss` no nativo e retorna os filhos diretamente na Web (`Platform.OS === 'web'`) nos formulários.
- [x] **5. Responsividade Desktop — Nível 1 (`app/_layout.tsx` e melhorias visuais)**:
  - Adicionado `ResponsiveWebShell` com `useWindowDimensions()` e guarda `mounted` centralizando o app em container `maxWidth: 540` sobre fundo `#e2e8f0` em telas largas (`width > 768`), mantendo 100% da largura no mobile.
  - Implementados `HoverPressable.tsx` (hover exclusivo no Desktop), `AnimatedFilterPanel.tsx` (filtros deslizantes suaves), animação no `MeiThermometer.tsx`, headers compactos (`Header.tsx` / `HeaderSecundary.tsx`) e badge circular perfeito no `BottomTabBar.tsx`.
- [x] **6. Configuração de PWA e Build Estático (`app.json`, `app/+html.tsx`, `public/manifest.json`)**:
  - Configurados metadados PWA no `app.json`, criado `app/+html.tsx` com `useServerDocumentContext()`, tags `apple-mobile-web-app-capable`, `theme-color` e `<ScrollViewStyleReset />`, e adicionados `public/manifest.json` e `public/icon.png`.
  - Validado `config/cors.php` no backend Laravel (`allowed_origins => ['*']`) e gerado build estático com sucesso via `npx expo export --platform web` em `dist/`.

### 📌 Fase 6: Responsividade Desktop — Nível 2 & Experiência Web Avançada (Próximo Passo Planejado 🔜)
Objetivo: Evoluir a versão Web Desktop do shell centralizado (Nível 1) para uma experiência de painel SaaS dedicada em telas largas (`width >= 768` / `>= 1024`), mantendo intacta a experiência Mobile/PWA em telas pequenas.

- [ ] **1. Navegação Lateral Fixa no Desktop (`app/(tabs)/_layout.tsx` + Sidebar Desktop)**:
  - Em telas largas na Web (`Platform.OS === 'web' && width >= 900`), ocultar a `BottomTabBar` inferior e renderizar uma **barra lateral fixa à esquerda** (com logotipo, seletor rápido de empresa ativa, links de *Início*, *Financeiro*, *Notas Fiscais*, *Gráficos*, *Notificações*, *Minha Conta* e *Sair*).
  - Expandir o container principal no desktop (`maxWidth: 1280`–`1440` ou `100%` fluido com padding adequado) no `ResponsiveWebShell` de `app/_layout.tsx`.
- [ ] **2. Grids em Múltiplas Colunas no Desktop**:
  - **Home (`app/(tabs)/index.tsx`)**: Organizar Resumo/Termômetro MEI e grid de KPIs em 2 a 3 colunas no desktop.
  - **Gerenciador Financeiro (`app/(tabs)/Finance.tsx`)**: Exibir os módulos de *Receitas*, *Despesas* e *Guia DAS* lado a lado em 3 colunas no desktop.
  - **Gráficos (`app/(tabs)/Chart.tsx`)**: KPIs em 4 colunas no topo e Gráfico de 12 meses lado a lado com o Detalhamento Mensal.
  - **Listagens (`income/list.tsx`, `expense/list.tsx`, `das/list.tsx`, `Invoice.tsx`)**: Exibir cards em grid de 2 colunas no desktop (ou modo tabela compacta opcional) e painéis de formulário centralizados com `maxWidth: 640`.
- [ ] **3. Melhorias Exclusivas para Web Desktop**:
  - Atalhos de teclado úteis (`Escape` para fechar modais/filtros, `Enter` para submeter formulários).
  - Visualização aprimorada de anexos PDF/XML (abertura em nova aba com `target="_blank"` ou preview modal no desktop).
  - Ajustes finos de scrollbar, estados de foco (`focus-visible`) nos inputs/botões e estados de hover nos cards de listagem e gráficos.

### 📌 Fase 7: Homologação Online Completa — Neon.tech + Render.com + Vercel (Concluída ✅)
Objetivo: Colocar toda a solução no ar em ambiente online gratuito e validar os fluxos em produção.

- [x] **1. Banco de Dados PostgreSQL Gratuito (`Neon.tech`)**:
  - Criado banco PostgreSQL no Neon.tech após ajuste do backend para ORM padrão (sem chamadas específicas de MySQL).
  - Configurada a string de conexão direta (`DB_URL` sem `-pooler`) para compatibilidade com as migrations do Laravel.
- [x] **2. Deploy da API Laravel 12 (`Render.com`)**:
  - Subido o repositório `mei-api` no Render.com utilizando `Dockerfile` (PHP 8.3 + `pdo_pgsql`), variáveis de ambiente configuradas (`APP_KEY`, `APP_URL`, `DB_CONNECTION=pgsql`, `DB_URL`) e execução automática de `php artisan migrate --force`.
- [x] **3. Deploy do Frontend Web + PWA (`Vercel`)**:
  - Publicado o build estático gerado por `npx expo export --platform web` (`dist/`) na Vercel com `EXPO_PUBLIC_API_URL` apontando para a API no Render, `cleanUrls` e HTTPS automático.
- [x] **4. Ajustes pós-deploy online realizados**:
  - Tradução de mensagens de erro da API para pt-BR (`src/utils/errorMessages.ts`), ícone de exibir/ocultar senha (`src/components/Input.tsx`) e favicon com `mei-manager-logo.png`.
- [x] **5. Revogação de Sessão via API (`contexts/AuthContext.tsx`)**:
  - Implementada chamada a `POST /logout` ao encerrar sessão para revogar o token no Laravel Sanctum, garantindo limpeza local no `finally` mesmo sem rede ou com token expirado.

### 📌 Fase 8: Evolução Visual SaaS, Automações via APIs Públicas & Regras Fiscais (Próximos Passos 🔜)
Objetivo: Elevar o nível visual do aplicativo (Mobile e Desktop estilo SaaS), automatizar cadastros via APIs públicas e aprimorar os controles e cálculos de Notas Fiscais e Guias DAS.

- [ ] **1. Redesign Visual Geral & Interface SaaS no Desktop (UI/UX + Paleta de Cores)**:
  - Refatorar todo o estilo visual, UI/UX e paleta de cores (`src/theme/colors.ts`), deixando as versões Mobile e Desktop mais modernas, vivas e com mais estilo.
  - Na versão Web Desktop, consolidar uma interface com estética e ergonomia **SaaS** moderna (em conjunto com o Nível 2 da Fase 6: barra lateral fixa, grids em múltiplas colunas, cards refinados e hierarquia visual profissional).
- [ ] **2. Cadastro Automático da Empresa via CNPJ & CEP (`app/Enterprise.tsx`)**:
  - Integrar busca automática de dados da empresa pelo CNPJ utilizando a API open-source **OpenCNPJ** ([https://opencnpj.org/#api](https://opencnpj.org/#api)) para preencher razão social, endereço e demais dados cadastrais.
  - Integrar API de busca de **estados e cidades** ou preenchimento automático de endereço ao informar o **CEP** no formulário de empresa.
- [ ] **3. Filtros Avançados nas Listagens Financeiras**:
  - Adicionar mais opções de filtros nas telas de listagem (`income/list.tsx`, `expense/list.tsx`, `das/list.tsx`, `Invoice.tsx`): período/intervalo de datas, status (`Recebido`, `Pendente`, `Pago`, `Vencido`, `Isento`), tipo de lançamento e ordenação.
- [ ] **4. Controle, Consulta e Modos de Lançamento de Notas Fiscais (`app/(tabs)/Invoice.tsx`)**:
  - Analisar viabilidade de automatizar o controle e consulta de notas fiscais emitidas com APIs públicas/oficiais (ex: Portal Nacional NFS-e / Sefaz).
  - Adicionar opção de incluir notas de faturamento no modo **Simples** (campos essenciais) ou **Detalhado** (informações completas da NF).
- [ ] **5. Controle de Pagamento da Guia DAS & Impacto nos Cálculos (`app/das/`, Home e `Chart.tsx`)**:
  - Analisar viabilidade de automatizar a consulta/controle de pagamento da guia DAS via API pública.
  - Incluir os registros das **guias DAS lançadas no cálculo como despesas**, revisando e validando os cálculos nos endpoints de relatório do backend, nos dashboards (`app/(tabs)/Chart.tsx`) e nos cards da Home (`app/(tabs)/index.tsx`).


