# 📱💻 MEI App Manager (Mobile + Web + PWA)

<div align="center">

![React Native](https://img.shields.io/badge/React_Native-0.88.1-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Expo](https://img.shields.io/badge/Expo_SDK-58-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Expo Router](https://img.shields.io/badge/Expo_Router-v6-black?style=for-the-badge&logo=expo&logoColor=white)
![PWA Ready](https://img.shields.io/badge/Web_%26_PWA-Ready-2979FF?style=for-the-badge&logo=pwa&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)

<p align="center">
  <strong>Sistema inteligente de gestão financeira, fiscal, emissão de notas e monitoramento do teto para Microempreendedores Individuais (MEI) e Contadores Autônomos — acessível via Mobile (App/PWA) e Desktop (Web).</strong>
</p>

</div>

---

## 📌 Sobre o Projeto

O **MEI App Manager** é uma aplicação multiplataforma desenvolvida em **React Native + React Native Web** com **Expo SDK 58**, projetada para simplificar e profissionalizar a rotina fiscal e financeira do Microempreendedor Individual (MEI) e de contadores autônomos que gerenciam múltiplos clientes.

Para eliminar a dependência e burocracia de publicação nas lojas de aplicativo (especialmente a App Store do iOS), o projeto foi adaptado para rodar também como **Web App + PWA (Progressive Web App)**, permitindo acesso direto pelo navegador no **Desktop** e instalação na tela inicial de smartphones **iOS (Safari)** e **Android (Chrome)** utilizando a mesma base de código.

O aplicativo resolve as principais dores do microempreendedor:
* **Termômetro MEI Animado em Tempo Real**: Controle do teto fiscal anual de R$ 81.000,00 com barra animada suave (progressão e regressão), cálculo de margem disponível, alertas preventivos em 80% e avisos de migração para Microempresa (ME).
* **BI Financeiro e Gráficos**: Gráficos de barras interativos mensais de 12 meses (Receitas vs Despesas), cálculo automático de margem de lucro e detalhamento por mês.
* **Gestão Multi-Cliente (Multi-tenant Reativo)**: Troca instantânea de empresa ativa no cabeçalho compacto, mantendo receitas, despesas, DAS, notas fiscais e relatórios 100% isolados por CNPJ (com validação obrigatória de empresa no frontend e backend).
* **CRUD Financeiro Completo & Fluído**: Criação, edição interativa via modal, exclusão confirmada e painéis de filtros expansíveis animados para Receitas, Despesas e Guias DAS.
* **Organização de Notas Fiscais**: Registro de faturamento por NF com upload multipart (Web e Mobile) de anexos em **PDF** ou **XML** e visualização direta.
* **Central de Notificações**: Alertas de vencimento de DAS, guias atrasadas e limites tributários por cliente ou visão consolidada.

> 🔗 **Backend (API REST em Laravel 11):**  
> O aplicativo consome os serviços da API oficial do projeto: [Felipe-Cjesus/mei-api](https://github.com/Felipe-Cjesus/mei-api).

---

## 🚀 Principais Funcionalidades

### 🌐 1. Compatibilidade Web + PWA & Responsividade (Nível 1)
* **PWA Instalável**: Configurado com `app/+html.tsx` (`useServerDocumentContext()`), `public/manifest.json` e metadados Apple/Android para instalação em tela cheia (*"Adicionar à Tela de Início"*).
* **Shell Centralizado no Desktop (`ResponsiveWebShell`)**: Em telas largas (`width > 768`), o app é apresentado em um shell centralizado elegante (`maxWidth: 540`) com borda e sombra sutil, preservando 100% da largura em dispositivos móveis.
* **Interações Exclusivas de Desktop**: Componente `HoverPressable` e `Button` com animação de hover (`translateY`, `scale` e destaque visual) ativa apenas em ponteiros desktop (`(hover: hover)`).
* **Seletor de Datas Customizado**: Na Web (desktop e navegadores mobile), `DateInput.web.tsx` renderiza um modal de calendário próprio no Design System do app, substituindo inputs nativos inconsistentes do navegador.
* **Padronização de Feedback via Toast**: Todas as notificações de erro, sucesso e alerta usam `CustomToast` responsivo, sem popups nativos travando o fluxo nem overlays de código no console.

### 🏢 2. Seletor Global de Empresas (Multi-tenant Reativo)
* **Header Compacto e Padronizado**: Exibe nome da empresa e CNPJ no topo com chevron para troca rápida; informações detalhadas (cidade, UF e endereço) são apresentadas nos cards do modal de seleção (`EnterprisePickerModal`).
* **Persistência Inteligente**: Memoriza a empresa ativa via `@react-native-async-storage/async-storage` e recarrega todos os dashboards, gráficos e listagens reativamente.
* **Validação Estrita**: Bloqueio preventivo no frontend e validação HTTP 422 no backend impedindo lançamentos sem empresa vinculada.

### 🌡️ 3. Termômetro do Limite Anual do MEI (R$ 81.000,00)
* **Barra de Progresso Animada**: Transição suave de progressão e regressão ao alternar anos ou empresas.
* **Status Dinâmico com Badges**:
  * 🟢 **Limite Seguro** (< 65% / < 80%): Informa a margem em reais ainda disponível no ano.
  * 🟠 **Atenção aos Gastos / 80%** (65% a 99.9%): Destaque preventivo ao se aproximar do teto.
  * 🔴 **Limite Ultrapassado!** (≥ 100%): Informa o valor excedido e orientações sobre transição para ME.

### 📈 4. Central de Gráficos & BI Financeiro (`Chart.tsx`)
* **Navegação Anual**: Setas rápidas para consultar qualquer ano fiscal.
* **Resumo de KPIs Anuais**: Receitas, Despesas + DAS, Resultado Líquido, Margem de Lucro (%) e Notas Fiscais emitidas.
* **Gráfico de Barras Mensais (12 meses)** e **Detalhamento Interativo por Mês**.

### 💰 5. Hub Financeiro & Listagens Modernas
* **Hub Executivo (`Finance.tsx`)**: Módulos temáticos para **Receitas** (verde esmeralda), **Despesas** (laranja coral) e **Guia DAS** (azul cobalto).
* **Listagens com Painel de Filtros Animado**: `AnimatedFilterPanel` com expansão/recolhimento suave, busca textual, filtro por data/referência, paginação e modais de edição.
* **Upload Multipart Multiplataforma**: Envio de comprovantes (PDF, XML, JPG, PNG) funcionando tanto via `File`/`Blob` na Web quanto via URI nativa no iOS/Android.

### 📄 6. Guias DAS, Notas Fiscais, Notificações e Máscaras
* **Guias DAS**: Controle de competência (`MM/AAAA`), vencimento, pagamento e status (`Pago`, `Pendente`, `Vencido`, `Isento`).
* **Notas Fiscais**: Listagem anual, total faturado, upload de PDF/XML e abertura direta do anexo.
* **Notificações**: Filtros por leitura e categoria, com marcação individual e em lote.
* **Máscaras (`masks.ts`)**: `maskCnpj`, `maskCurrency`, `maskReference` e `maskDate`.

---

## 🛠️ Tecnologias Utilizadas

### Frontend (Mobile, Web & PWA)
* **Core**: [React Native](https://reactnative.dev/) `0.88.1`, [React](https://react.dev/) `19.3.0`, [React Native Web](https://necolas.github.io/react-native-web/) `^0.21.4`
* **Framework**: [Expo SDK](https://expo.dev/) `58.0.26`
* **Roteamento**: [Expo Router](https://docs.expo.dev/router/introduction/) `v6` (baseado em arquivos + Static Rendering Web)
* **Tipagem**: [TypeScript](https://www.typescriptlang.org/) `~6.0.3`
* **Requisições HTTP**: [Axios](https://axios-http.com/) com `EXPO_PUBLIC_API_URL`
* **Armazenamento Seguro e Cache**:
  * Adaptador multiplataforma (`src/utils/storage.ts`): `expo-secure-store` no nativo e `localStorage` na Web
  * `@react-native-async-storage/async-storage`: Persistência da empresa ativa
* **Manipulação de Datas & Documentos**: `date-fns` `v4`, `expo-document-picker`, `expo-linking`
* **Feedback Visual & Ícones**: `react-native-toast-message`, `@expo/vector-icons` (Feather e Ionicons)

### Backend Integrado
* **Linguagem & Framework**: PHP 8.2+ / [Laravel 11](https://laravel.com/)
* **Autenticação**: Laravel Sanctum (Tokens Bearer)
* **Arquitetura**: Multitenancy por `enterprise_id` com validação estrita e CORS liberado (`config/cors.php`)
* **Banco de Dados**: MySQL 8.0 (compatível com Laragon local e Aiven.io online)

---

## 📂 Estrutura de Pastas

```text
mei-app-manager/
├── app/                              # Rotas e telas (Expo Router)
│   ├── (auth)/                       # Login e Registro
│   ├── (tabs)/                       # Navegação principal em abas
│   │   ├── _layout.tsx
│   │   ├── index.tsx                 # Home com Termômetro MEI e Resumo Anual
│   │   ├── Finance.tsx               # Hub Executivo Financeiro
│   │   ├── Invoice.tsx               # Módulo de Notas Fiscais e Upload
│   │   └── Chart.tsx                 # BI Financeiro e Gráficos de 12 meses
│   ├── das/                          # Fluxo de Guias DAS (create, list)
│   ├── expense/                      # Fluxo de Despesas (create, list)
│   ├── income/                       # Fluxo de Receitas (create, list)
│   ├── +html.tsx                     # Root HTML Web/PWA com useServerDocumentContext
│   ├── Account.tsx                   # Perfil do usuário e configurações
│   ├── Enterprise.tsx                # Gestão e cadastro de empresas/clientes
│   ├── Notification.tsx              # Central de notificações e alertas
│   ├── Sidebar.tsx                   # Menu lateral deslizante animado
│   └── _layout.tsx                   # Layout raiz (Providers + ResponsiveWebShell + Toast)
├── contexts/                         # Contextos globais
│   ├── AuthContext.tsx               # Sessão do usuário e tokens Sanctum
│   └── EnterpriseContext.tsx         # Contexto multi-tenant da empresa ativa
├── public/                           # Assets estáticos servidos na raiz Web/PWA
│   ├── manifest.json                 # Manifesto PWA
│   └── icon.png                      # Ícone PWA
├── services/
│   └── api.ts                        # Cliente Axios configurado para a API
├── src/
│   ├── components/                   # Componentes modulares e reutilizáveis
│   │   ├── AnimatedFilterPanel.tsx   # Painel expansível animado para filtros
│   │   ├── BottomTabBar.tsx          # Barra inferior com badge circular
│   │   ├── Button.tsx                # Botão com suporte a hover no Desktop
│   │   ├── CustomToast.tsx           # Toast flutuante responsivo
│   │   ├── DateInput.tsx             # Seletor de data nativo (iOS/Android)
│   │   ├── DateInput.web.tsx         # Calendário customizado para Web/PWA
│   │   ├── EnterprisePickerModal.tsx # Modal de troca rápida de empresa
│   │   ├── Header.tsx                # Cabeçalho principal compacto
│   │   ├── HeaderSecundary.tsx       # Cabeçalho secundário padronizado
│   │   ├── HoverPressable.tsx        # Wrapper com animação hover apenas no Desktop
│   │   ├── Input.tsx
│   │   ├── KeyboardDismissWrapper.tsx# Gerenciamento de teclado apenas no Mobile
│   │   ├── MeiThermometer.tsx        # Termômetro animado do teto MEI
│   │   ├── Splash.tsx
│   │   ├── TogglePaymentStatus.tsx
│   │   ├── ToggleRecebido.tsx
│   │   └── ToggleType.tsx
│   ├── theme/
│   │   └── colors.ts                 # Paleta de cores centralizada
│   └── utils/
│       ├── masks.ts                  # Máscaras (CNPJ, Moeda BRL, Data, Competência)
│       ├── platform.ts               # Helpers Web/Nativo (confirmAction, FormData)
│       └── storage.ts                # Adaptador SecureStore / localStorage
├── GEMINI.md                         # Memória técnica persistente do projeto
└── package.json
```

---

## ⚡ Como Executar o Projeto

### Pré-requisitos
* [Node.js](https://nodejs.org/) (versão LTS 18 ou superior)
* [Git](https://git-scm.com/)
* Backend Laravel ([mei-api](https://github.com/Felipe-Cjesus/mei-api)) rodando localmente (ex.: Laragon) ou em servidor online
* Opcional para app nativo: aplicativo **Expo Go** no celular ou emulador Android/iOS

### 1. Clonar e instalar dependências
```bash
git clone https://github.com/Felipe-Cjesus/mei-app-manager.git
cd mei-app-manager
npm install
```

### 2. Subir o Backend Laravel (Laragon)
No diretório da API (`mei-api`):
```bash
# Para testar apenas no navegador do computador:
php artisan serve

# Para testar no computador E no celular (Expo Go ou navegador via Wi-Fi):
php artisan serve --host=0.0.0.0 --port=8000
```

### 3. Configurar a URL da API no `.env`
Crie/edite o arquivo `.env` na raiz do frontend:

```env
# Usando no mesmo computador (Web Desktop):
EXPO_PUBLIC_API_URL=http://127.0.0.1:8000/api

# OU usando IP da rede local para funcionar no Desktop + Celular (Wi-Fi / Expo Go):
EXPO_PUBLIC_API_URL=http://192.168.0.X:8000/api
```

> Sempre que alterar o `.env`, reinicie o Expo com `-c` para limpar o cache do Metro.

### 4. Executar em Desenvolvimento

* **Web (Desktop ou Navegador do Celular na rede Wi-Fi)**:
  ```bash
  npx expo start --web -c
  ```
  * No computador: acesse `http://localhost:8081`
  * No celular (mesmo Wi-Fi): acesse `http://<IP-DO-SEU-PC>:8081`

* **Mobile Nativo (Expo Go / Emulador)**:
  ```bash
  npx expo start -c
  ```
  * Leia o **QR Code** com o app **Expo Go**, pressione `a` (Android) ou `i` (iOS).

### 5. Gerar e Testar o Build Estático (Web + PWA)
```bash
# Exporta os bundles estáticos e manifesto PWA para a pasta dist/
npx expo export --platform web

# Sobe um servidor local estático para testar o pacote final
npx serve dist
```

---

## 🧪 Qualidade de Código e Verificação

```bash
# Verificação estrita de tipos TypeScript
node ./node_modules/typescript/bin/tsc --noEmit

# Análise estática com ESLint
node ./node_modules/eslint/bin/eslint.js . --ext .js,.jsx,.ts,.tsx
```

---

## 🗺️ Roadmap e Próximos Passos

* ✅ **Fases 1 a 4 (Backend Multi-tenant + Telas Financeiras + BI + Termômetro MEI)** concluídas.
* ✅ **Fase 5 — Compatibilidade Web + PWA (Nível 1)** concluída (shell responsivo centralizado, calendário Web customizado, storage/uploads multiplataforma, Toast padrão e animações).
* 🔜 **Fase 6 — Responsividade Desktop (Nível 2 — Experiência Web Dedicada)**:
  * Menu lateral fixo no desktop (`Sidebar` permanente à esquerda em telas largas) substituindo a barra inferior.
  * Grids em múltiplas colunas para Dashboard, Gráficos, Hub Financeiro e Listagens no desktop.
  * Melhorias exclusivas de usabilidade desktop (atalhos de teclado, modais otimizados e preview de anexos).
* 🔜 **Fase 7 — Homologação & Deploy Online Gratuito**:
  * Banco MySQL 8.0 gratuito no **Aiven.io**.
  * API Laravel 11 gratuita no **Render.com**.
  * Frontend Web + PWA com HTTPS automático na **Vercel**, **Netlify** ou **Cloudflare Pages**, validando instalação PWA no iOS/Android e acesso desktop em produção.

---

## 👨‍💻 Autor

Desenvolvido por **Felipe Costa de Jesus**  
* 💼 LinkedIn: [linkedin.com/in/Felipe-Cjesus](https://www.linkedin.com/in/Felipe-Cjesus)  
* 🐙 GitHub: [@Felipe-Cjesus](https://github.com/Felipe-Cjesus)  
* 📧 Contato: `felipecosta.developer@gmail.com`

---

## 📄 Licença

Este projeto está sob a licença [MIT](LICENSE).
