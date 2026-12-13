# Kora — Roadmap de Desenvolvimento (MVP)

> **Objetivo:** Definir as fases de desenvolvimento para atingir o MVP (Minimum Viable Product) do Kora.
> Cada fase lista as funcionalidades, os critérios de conclusão e as entregas esperadas.

---

## Visão Geral das Fases

```mermaid
gantt
    title Roadmap Kora — MVP
    dateFormat  YYYY-MM-DD
    axisFormat  %b %d

    section Fase 0
    Infraestrutura Docker + Setup       :f0, 2026-09-15, 5d

    section Fase 1
    Autenticação (API + Frontend)       :f1, after f0, 7d

    section Fase 2
    Workspaces + Membros                :f2, after f1, 7d

    section Fase 3
    Projetos + Status                   :f3, after f2, 7d

    section Fase 4
    Issues + CRUD Completo              :f4, after f3, 10d

    section Fase 5
    Kanban Board Interativo             :f5, after f4, 10d

    section Fase 6
    Polish + Testes + Docs              :f6, after f5, 7d
```

> **Estimativa total: ~7-8 semanas** (em ritmo de projeto pessoal, ~2-3h/dia)

---

## Fase 0 — Infraestrutura e Setup do Projeto

**Objetivo:** Ter o ambiente de desenvolvimento 100% funcional com um único comando (`docker-compose up`).

### Backend

- [X] Criar `docker-compose.yml` com containers: PHP-FPM, Nginx, MySQL, Frontend
- [X] Criar `Dockerfile` para PHP 8.5 com extensões necessárias (pdo_mysql, mbstring, etc.)
- [X] Configurar `Nginx` como reverse proxy para PHP-FPM
- [X] Instalar Laravel 13 dentro de `backend/`
- [X] Configurar `.env` com conexão ao MySQL containerizado
- [X] Rodar `php artisan migrate` com sucesso via container
- [X] Instalar e configurar **Sanctum**
- [X] Instalar e configurar **Pest PHP** para testes
- [X] Instalar e configurar **Scramble** para documentação da API

### Frontend

- [X] Criar projeto React com Vite + TypeScript dentro de `frontend/`
- [X] Instalar dependências base: Styled Components, Ant Design, Lucide React, React Router v7, TanStack Query, Zustand, Axios
- [X] Configurar Axios com `baseURL` apontando para `http://localhost:8000/api/v1`
- [X] Criar página de teste "Hello Kora" para validar o setup

### Critérios de Conclusão

- `docker-compose up` sobe todos os 4 containers sem erros
- `GET http://localhost:8000/api/v1/health` retorna `200 { "status": "ok" }`
- `http://localhost:5173` exibe a página de teste do React
- `php artisan test` roda sem erros dentro do container

---

## Fase 1 — Autenticação

**Objetivo:** Permitir que usuários se registrem, façam login e acessem rotas protegidas da API.

### Backend (API)

- [ ] Criar migration e model `User` (com UUID como PK)
- [ ] Criar `AuthController` com endpoints:
  - `POST /api/v1/auth/register` — Cadastro com name, email, password
  - `POST /api/v1/auth/login` — Login, retorna token Sanctum
  - `POST /api/v1/auth/logout` — Revoga token atual
  - `GET  /api/v1/auth/me` — Retorna dados do usuário autenticado
- [ ] Criar `RegisterRequest` e `LoginRequest` (Form Requests de validação)
- [ ] Criar `UserResource` (API Resource)
- [ ] Proteger rotas com middleware `auth:sanctum`
- [ ] Escrever testes Feature para todos os endpoints de auth

### Frontend

- [ ] Configurar interceptor Axios para injetar header `Authorization: Bearer {token}`
- [ ] Configurar interceptor para redirecionar ao login em caso de `401`
- [ ] Criar store Zustand para gerenciar o token de autenticação
- [ ] Criar telas:
  - Página de **Registro** (formulário com validação Zod)
  - Página de **Login** (formulário com validação Zod)
- [ ] Criar hook `useAuth` com TanStack Query para `GET /auth/me`
- [ ] Criar componente `ProtectedRoute` — redireciona para login se não autenticado
- [ ] Implementar layout base da aplicação (sidebar + header + conteúdo)

### Critérios de Conclusão

- Usuário consegue se registrar, fazer login e ver a dashboard (vazia por enquanto)
- Acessar uma rota protegida sem token retorna `401`
- Logout revoga o token e redireciona para login
- Refresh da página mantém o usuário logado (token em localStorage)

---

## Fase 2 — Workspaces e Membros

**Objetivo:** Permitir que o usuário crie workspaces e convide membros.

### Backend (API)

- [ ] Criar migration e model `Workspace` (UUID, name, slug, owner_id)
- [ ] Criar migration e model `WorkspaceMember` (workspace_id, user_id, role)
- [ ] Criar `WorkspaceController` com CRUD:
  - `GET    /api/v1/workspaces` — Listar workspaces do usuário
  - `POST   /api/v1/workspaces` — Criar workspace (creator vira owner)
  - `GET    /api/v1/workspaces/{workspace}` — Detalhes
  - `PUT    /api/v1/workspaces/{workspace}` — Atualizar
  - `DELETE /api/v1/workspaces/{workspace}` — Deletar (somente owner)
- [ ] Criar `WorkspaceMemberController`:
  - `GET    /api/v1/workspaces/{workspace}/members` — Listar membros
  - `POST   /api/v1/workspaces/{workspace}/members` — Adicionar membro (por email)
  - `DELETE /api/v1/workspaces/{workspace}/members/{member}` — Remover membro
- [ ] Criar `WorkspacePolicy` para autorização
- [ ] Criar Form Requests, API Resources
- [ ] Ao criar um workspace, gerar `slug` único a partir do nome
- [ ] Escrever testes Feature

### Frontend

- [ ] Criar tela **Seleção de Workspace** (exibida ao logar pela primeira vez ou sem workspace ativo)
- [ ] Criar modal **Criar Workspace**
- [ ] Criar tela **Configurações do Workspace** (editar nome, gerenciar membros)
- [ ] Implementar `WorkspaceProvider` (contexto React com workspace ativo)
- [ ] Criar seletor de workspace no sidebar (trocar entre workspaces)
- [ ] Criar tela de **Membros** (listar, adicionar por email, remover)

### Critérios de Conclusão

- Usuário cria um workspace e é automaticamente adicionado como owner
- Pode criar múltiplos workspaces e alternar entre eles
- Pode convidar outro usuário (por email) e removê-lo
- Roles são atribuídas corretamente (owner, admin, member)
- Workspace ativo persiste no contexto da aplicação

---

## Fase 3 — Projetos e Status

**Objetivo:** Permitir a criação de projetos dentro de um workspace e definição de colunas de status (Kanban).

### Backend (API)

- [ ] Criar migration e model `Project` (UUID, workspace_id, name, identifier, description)
- [ ] Criar migration e model `Status` (UUID, project_id, name, color, position)
- [ ] Criar `ProjectController` com CRUD:
  - `GET    /api/v1/workspaces/{workspace}/projects`
  - `POST   /api/v1/workspaces/{workspace}/projects`
  - `GET    /api/v1/workspaces/{workspace}/projects/{project}`
  - `PUT    /api/v1/workspaces/{workspace}/projects/{project}`
  - `DELETE /api/v1/workspaces/{workspace}/projects/{project}`
- [ ] Criar `StatusController`:
  - `GET    /api/v1/projects/{project}/statuses`
  - `POST   /api/v1/projects/{project}/statuses`
  - `PUT    /api/v1/statuses/{status}`
  - `DELETE /api/v1/statuses/{status}`
  - `PATCH  /api/v1/projects/{project}/statuses/reorder`
- [ ] Ao criar um projeto, gerar **status padrão** automaticamente:
  - "Backlog" (cinza), "A Fazer" (azul), "Em Andamento" (amarelo), "Concluído" (verde)
- [ ] Ao criar um projeto, gerar `identifier` a partir do nome (ex: "Projeto Alpha" → "PA")
- [ ] Garantir unicidade do `identifier` dentro do workspace
- [ ] Criar Policies, Form Requests, API Resources
- [ ] Escrever testes Feature

### Frontend

- [ ] Criar tela **Lista de Projetos** do workspace (cards/lista)
- [ ] Criar modal **Criar Projeto** (nome, descrição, identificador)
- [ ] Criar tela **Configurações do Projeto** (editar dados, gerenciar colunas de status)
- [ ] Criar interface para **reordenar status** (drag-and-drop na configuração)
- [ ] Criar interface para **editar cor/nome dos status**
- [ ] Adicionar projetos ao menu lateral (sidebar)

### Critérios de Conclusão

- Projetos aparecem no sidebar quando o workspace está selecionado
- Ao criar um projeto, 4 status padrão são criados automaticamente
- Usuário pode adicionar, renomear, recolorir e reordenar status
- Identificador do projeto é gerado e exibido (ex: "KOR")

---

## Fase 4 — Issues (Tarefas) — CRUD Completo

**Objetivo:** Permitir criar, visualizar, editar e deletar tarefas (issues) dentro de um projeto.

### Backend (API)

- [ ] Criar migration e model `Issue` (UUID, project_id, status_id, assignee_id, reporter_id, title, description, priority, order, identifier)
- [ ] Implementar geração automática de `identifier` sequencial por projeto (ex: KOR-1, KOR-2, KOR-3)
- [ ] Criar `IssueController`:
  - `GET    /api/v1/projects/{project}/issues` — Listar issues (com filtros: status, priority, assignee)
  - `POST   /api/v1/projects/{project}/issues` — Criar issue
  - `GET    /api/v1/issues/{issue}` — Detalhes da issue
  - `PUT    /api/v1/issues/{issue}` — Atualizar issue
  - `PATCH  /api/v1/issues/{issue}/status` — Mover de status
  - `PATCH  /api/v1/issues/{issue}/assignee` — Atribuir responsável
  - `DELETE /api/v1/issues/{issue}` — Deletar issue
- [ ] Implementar filtros na listagem: por `status`, `priority`, `assignee`
- [ ] Implementar ordenação: por `created_at`, `priority`, `order`
- [ ] Criar Policy, Form Requests, API Resources
- [ ] Ao criar issue, colocá-la automaticamente no primeiro status do projeto e na última posição
- [ ] Escrever testes Feature

### Frontend

- [ ] Criar tela de **Lista de Issues** (tabela/lista com filtros)
- [ ] Criar modal/panel **Criar Issue** (título, descrição, prioridade, status, responsável)
- [ ] Criar tela/drawer **Detalhe da Issue** (exibe todos os dados, permite edição inline)
- [ ] Implementar seletor de **Prioridade** (com ícones e cores: 🔴 Urgent, 🟠 High, 🟡 Medium, 🔵 Low, ⚪ None)
- [ ] Implementar seletor de **Responsável** (dropdown com membros do workspace)
- [ ] Implementar seletor de **Status** (dropdown com status do projeto)
- [ ] Adicionar filtros visuais (por status, prioridade, responsável)

### Critérios de Conclusão

- Usuário cria issues com título, descrição, prioridade e responsável
- Identifier sequencial é gerado automaticamente (KOR-1, KOR-2, etc.)
- Issues são listadas com filtros funcionais
- Detalhe da issue permite edição de todos os campos
- Mudanças são persistidas na API e refletidas na UI

---

## Fase 5 — Kanban Board Interativo

**Objetivo:** Exibir as issues em um board Kanban com drag-and-drop funcional.

### Frontend

- [ ] Criar componente `KanbanBoard` — renderiza colunas (status) com cards (issues)
- [ ] Criar componente `KanbanColumn` — uma coluna representando um status
- [ ] Criar componente `KanbanCard` — um card representando uma issue
- [ ] Integrar **@dnd-kit** para:
  - Mover cards entre colunas (alterar status)
  - Reordenar cards dentro da mesma coluna (alterar order)
- [ ] Implementar **Optimistic Updates** via TanStack Query:
  - A UI reflete a mudança imediatamente
  - Se a API retornar erro, a UI reverte para o estado anterior
- [ ] Exibir informações no card: título, identifier, prioridade (ícone), avatar do responsável
- [ ] Criar toggle **Vista Lista** ↔ **Vista Kanban** na tela do projeto
- [ ] Exibir contagem de issues por coluna

### Backend (Ajustes)

- [ ] Garantir que `PATCH /issues/{issue}/status` aceita `order` para posicionar o card
- [ ] Criar endpoint (ou ajustar existente) para **batch reorder** de issues dentro de uma coluna
- [ ] Otimizar query de listagem de issues para incluir `status`, `assignee` com eager loading

### Critérios de Conclusão

- Board Kanban é renderizado com todas as colunas e cards
- Drag-and-drop funciona entre colunas e dentro da mesma coluna
- Mudanças são persistidas na API
- Optimistic update proporciona feedback visual imediato
- Se a API falhar, o card volta para a posição original
- Toggle entre vista lista e Kanban funciona

---

## Fase 6 — Polish, Testes e Documentação

**Objetivo:** Estabilizar o MVP, cobrir cenários críticos com testes e documentar.

### Testes

- [ ] Backend: cobertura de testes Feature para todos os endpoints (mínimo 80%)
- [ ] Backend: testes de Policy (autorização)
- [ ] Frontend: testes de componentes críticos com Vitest + React Testing Library
  - Formulários de auth (validação, submit, error handling)
  - KanbanBoard (renderização correta de colunas e cards)
- [ ] Teste end-to-end de um fluxo completo: Register → Criar Workspace → Criar Projeto → Criar Issue → Mover no Kanban

### UX / UI Polish

- [ ] Loading states em todas as operações assíncronas (skeletons ou spinners)
- [ ] Error states com mensagens amigáveis (toasts para erros de API)
- [ ] Empty states ("Nenhum projeto encontrado", "Crie sua primeira task", etc.)
- [ ] Responsividade básica (desktop-first, funcional em tablet)
- [ ] Feedback visual no drag-and-drop (sombra, placeholder, animação)

### Documentação

- [ ] Completar `README.md` com instruções de setup, rodar e testar
- [ ] Documentar variáveis de ambiente (`.env.example` para backend e frontend)
- [ ] Revisar e atualizar `ARCHITECTURE.md` com decisões tomadas durante o desenvolvimento
- [ ] Verificar que o Scramble gera a documentação da API corretamente

### Critérios de Conclusão

- Testes passam no CI (ou localmente via `docker-compose run`)
- Aplicação é utilizável sem bugs bloqueantes
- Documentação permite que outro dev suba o ambiente do zero
- **MVP está pronto para uso!** 🎉

---

## Pós-MVP — Funcionalidades Futuras

As funcionalidades abaixo estão **fora do escopo do MVP**, mas são o próximo passo natural. Elas estão listadas aqui como referência para planejamento futuro.

### Fase 7 — Comentários e Atividade

- [ ] Adicionar sistema de comentários nas issues
- [ ] Criar log de atividades (audit trail: "João moveu KOR-42 para Em Andamento")
- [ ] Exibir timeline de atividade na tela de detalhe da issue

### Fase 8 — Cache e Performance

- [ ] Integrar **Memcached** como driver de cache no Laravel
- [ ] Cachear listas de projetos e issues por workspace
- [ ] Implementar invalidação de cache em mutations
- [ ] Adicionar paginação infinita na listagem de issues

### Fase 9 — Uploads e Anexos

- [ ] Integrar **LocalStack** para simular S3 no Docker
- [ ] Permitir upload de anexos (imagens, PDFs) em issues
- [ ] Exibir previews de imagem no detalhe da issue
- [ ] Limitar tamanho e tipo de arquivo

### Fase 10 — Real-time e Notificações

- [ ] Integrar **Laravel Echo + Soketi** para WebSockets
- [ ] Atualizar Kanban Board em tempo real quando outro membro mover um card
- [ ] Notificações in-app (atribuição de issue, menção em comentário)

### Fase 11 — Labels, Milestones e Sprints

- [ ] Adicionar Labels customizáveis por projeto
- [ ] Criar Milestones com data de entrega
- [ ] Agrupar issues em Sprints (para quem preferir Scrum sobre Kanban)

### Fase 12 — Dashboard e Métricas

- [ ] Dashboard do workspace com visão geral (issues por status, por membro, etc.)
- [ ] Gráficos de burndown / velocity
- [ ] Estatísticas por projeto

---

> **Lembrete:** O roadmap é flexível. Fases podem ser reordenadas conforme as prioridades de aprendizado mudem. O importante é **entregar o MVP funcional primeiro** e iterar a partir dele.
