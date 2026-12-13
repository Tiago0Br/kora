# Kora — Documento de Arquitetura e Análise do Projeto

## Sumário

- [1. Escopo do Projeto](#1-escopo-do-projeto)
- [2. Proposta de Stack Completa](#2-proposta-de-stack-completa)
- [3. Arquitetura Recomendada](#3-arquitetura-recomendada)

---

## 1. Escopo do Projeto

### 1.1 O que é o Kora?

O **Kora** é um Gerenciador de Projetos e Tarefas, inspirado em ferramentas consolidadas do mercado como Jira, Linear e Trello. Ele permite que times (ou indivíduos) organizem seu trabalho em **Workspaces**, criem **Projetos** e gerenciem **Tarefas (Issues)** por meio de um **Kanban Board** interativo — com status, prioridades e atribuição de responsáveis.

### 1.2 Público-Alvo

Embora seja um projeto de estudos, o sistema é projetado para atender a dois perfis:

| Perfil | Descrição |
|---|---|
| **Desenvolvedor Solo** | Quer organizar projetos pessoais com visão Kanban simples |
| **Pequenos Times** | De 2 a 10 membros que precisam de um espaço colaborativo para rastrear tarefas |

### 1.3 Qual problema ele resolve?

O Kora centraliza a gestão de projetos e tarefas em um só lugar, oferecendo:

- **Visibilidade** — quem está fazendo o quê, e em que estado cada tarefa se encontra.
- **Organização** — separação lógica de projetos dentro de workspaces.
- **Fluxo de trabalho** — movimentação visual de tarefas entre colunas de status (Kanban).
- **Priorização** — marcação de urgência/importância em cada tarefa.

### 1.4 Princípios de Design

- **API-First**: O backend é exclusivamente uma API REST. Toda interface é responsabilidade do frontend React.
- **Separação de Responsabilidades**: Backend e Frontend são projetos independentes, comunicando-se via HTTP/JSON.
- **Escalabilidade Progressiva**: MVP enxuto agora; funcionalidades avançadas (cache, uploads S3, notificações real-time) são integradas em fases posteriores.

---

## 2. Proposta de Stack Completa

### 2.1 Tecnologias Obrigatórias (Confirmadas)

| Camada | Tecnologia | Versão Recomendada |
|---|---|---|
| **Backend** | Laravel (API REST) | 13.x |
| **Frontend** | React | 19.x |
| **Banco de Dados** | MySQL | 8.4 |
| **Infraestrutura** | Docker + Docker Compose | Latest |

### 2.2 Tecnologias Complementares — Backend

| Necessidade | Tecnologia | Justificativa |
|---|---|---|
| **Autenticação de API** | **Laravel Sanctum** | Ideal para SPAs. Suporta autenticação via cookie (SPA) e tokens de API. Mais simples que o Passport (OAuth2 completo), que seria overkill para este cenário. |
| **Autorização** | **Laravel Policies + Gates** | Nativo do framework; permite controlar acesso granular (ex: "somente o dono do workspace pode deletá-lo"). |
| **Validação** | **Form Requests** | Padrão do Laravel para validação desacoplada dos controllers. |
| **Transformação de Dados** | **API Resources** | Camada de serialização nativa do Laravel. Controla exatamente o formato JSON retornado, sem expor colunas internas. |
| **Testes** | **Pest PHP** | Framework de testes moderno e expressivo para PHP. Sintaxe mais limpa que o PHPUnit padrão, com suporte completo a Feature e Unit tests. |
| **Documentação da API** | **Scramble** | Gera documentação OpenAPI automaticamente a partir das rotas e Form Requests do Laravel, sem necessidade de anotações manuais. |

### 2.3 Tecnologias Complementares — Frontend

| Necessidade | Tecnologia | Justificativa |
|---|---|---|
| **Bundler / Tooling** | **Vite** | Bundler padrão do ecossistema React moderno. Hot reload instantâneo e build de produção otimizado. |
| **Linguagem** | **TypeScript** | Tipagem estática sobre JavaScript. Reduz bugs, melhora autocompletar e documenta o código pelo próprio tipo. Essencial em projetos médio/grande. |
| **Roteamento** | **React Router v7** | Roteamento client-side declarativo e maduro. Suporte a layouts aninhados, loaders e proteção de rotas. |
| **Gerenciamento de Estado do Servidor** | **TanStack Query (React Query)** | Gerencia cache, revalidação, loading/error states de dados vindos da API. Elimina a necessidade de um estado global complexo para dados do servidor. |
| **Gerenciamento de Estado Local/Global** | **Zustand** | Leve (~1KB), simples e sem boilerplate. Para estado de UI que não vem da API (ex: sidebar aberta/fechada, modais, tema). O Redux seria excessivo para este escopo. |
| **Estilização** | **Styled Components (v6)** | CSS-in-JS com escopo por componente, `ThemeProvider`, `createGlobalStyle` e suporte nativo a TypeScript. Ideal para layout, composição e estilos customizados com *transient props*. |
| **Biblioteca de Componentes** | **Ant Design (v6)** | Biblioteca completa de componentes de UI para React com sistema de design tokens via `ConfigProvider` e suporte nativo ao React 19. |
| **Formulários** | **React Hook Form + Zod** | React Hook Form para gerenciamento performático de forms (integrado aos inputs do Ant Design via `Controller`). Zod para validação de schemas com inferência TypeScript nativa. |
| **Drag & Drop (Kanban)** | **@dnd-kit** | Biblioteca moderna de drag-and-drop para React. Leve, acessível e com suporte a sortable lists — ideal para o Kanban Board. |
| **Cliente HTTP** | **Axios** | Cliente HTTP popular e robusto, com interceptors, cancelamento e tipagem. Será encapsulado em um módulo `api/` para centralizar headers e tratamento de erros. |
| **Ícones** | **Lucide React** | Conjunto de ícones consistente, leve e tree-shakeable, com excelente integração em projetos React + TypeScript. |
| **Testes** | **Vitest + React Testing Library** | Vitest é compatível com Vite e rápido. React Testing Library promove testes que simulam o comportamento do usuário, não detalhes de implementação. |

### 2.4 Tecnologias Complementares — Infraestrutura e DevOps

| Necessidade | Tecnologia | Justificativa |
|---|---|---|
| **Servidor Web** | **Nginx** | Reverse proxy para o backend Laravel e server para servir o frontend em produção (no dev, o Vite cuida disso). |
| **PHP Runtime** | **PHP 8.5 + PHP-FPM** | Versão estável mais recente. FPM é o padrão para servir Laravel via Nginx. |
| **Gerenciamento de Dependências PHP** | **Composer** | Padrão do ecossistema PHP. |
| **Gerenciamento de Dependências JS** | **pnpm** | Mais rápido e eficiente em disco que npm/yarn. Hardlinks em vez de cópias. |

### 2.5 Planejadas para Fases Futuras

| Tecnologia | Uso | Fase |
|---|---|---|
| **Memcached** | Cache de consultas frequentes (listas de tarefas, dashboards) | Pós-MVP |
| **LocalStack** | Simular AWS S3 localmente para uploads de anexos em tarefas | Pós-MVP |
| **Laravel Echo + Pusher/Soketi** | Atualizações em tempo real no Kanban Board (WebSockets) | Pós-MVP |
| **GitHub Actions** | CI/CD para rodar testes e lint automaticamente | Pós-MVP |

---

## 3. Arquitetura Recomendada

### 3.1 Visão Geral da Arquitetura

O sistema segue uma arquitetura **SPA + API REST** com separação total entre Frontend e Backend:

```
┌─────────────────────────────────────────────────────────────────┐
│                        Docker Compose                           │
│                                                                 │
│  ┌──────────────┐   ┌────────────────────┐   ┌──────────────┐  │
│  │              │   │                    │   │              │  │
│  │  Frontend    │   │    Backend         │   │   MySQL      │  │
│  │  (React +   │──▶│    (Laravel API)   │──▶│   8.4        │  │
│  │   Vite)     │   │                    │   │              │  │
│  │  :5173      │   │  Nginx + PHP-FPM   │   │  :3306       │  │
│  │              │   │  :8000             │   │              │  │
│  └──────────────┘   └────────────────────┘   └──────────────┘  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### 3.2 Estrutura de Diretórios do Projeto

```
kora/
├── docker/                    # Configurações Docker
│   ├── nginx/
│   │   └── default.conf       # Config do Nginx (proxy reverso)
│   └── php/
│       └── Dockerfile         # PHP 8.5 + extensões
│
├── backend/                   # Projeto Laravel (API)
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   ├── Requests/      # Form Requests (validação)
│   │   │   ├── Resources/     # API Resources (serialização)
│   │   │   └── Middleware/
│   │   ├── Models/
│   │   ├── Policies/          # Autorização
│   │   └── Services/          # Lógica de negócio
│   ├── database/
│   │   ├── migrations/
│   │   ├── factories/
│   │   └── seeders/
│   ├── routes/
│   │   └── api.php            # Todas as rotas da API
│   └── tests/
│       ├── Feature/
│       └── Unit/
│
├── frontend/                  # Projeto React (SPA)
│   ├── src/
│   │   ├── api/               # Módulo Axios (client HTTP configurado)
│   │   ├── components/        # Componentes reutilizáveis (incluindo wrappers do Ant Design)
│   │   ├── features/          # Módulos por domínio
│   │   │   ├── auth/          #   Login, Register, hooks, api
│   │   │   ├── workspaces/    #   CRUD de workspaces
│   │   │   ├── projects/      #   CRUD de projetos
│   │   │   └── issues/        #   CRUD de tarefas + Kanban
│   │   ├── hooks/             # Hooks globais reutilizáveis
│   │   ├── layouts/           # Layouts da aplicação
│   │   ├── lib/               # Utilitários (formatters, helpers, etc.)
│   │   ├── pages/             # Páginas (mapeadas às rotas)
│   │   ├── stores/            # Zustand stores (estado de UI)
│   │   ├── styles/            # Tema compartilhado (Ant Design + Styled Components) e GlobalStyle
│   │   └── types/             # Tipos TypeScript globais
│   └── tests/
│
├── docker-compose.yml
├── ARCHITECTURE.md            # ← este arquivo
├── ROADMAP.md
└── README.md
```

### 3.3 Comunicação Frontend ↔ Backend

#### Contrato da API

Todas as respostas da API seguem um formato consistente:

```json
// Sucesso (recurso único)
{
  "data": {
    "id": "uuid",
    "name": "Meu Projeto",
    "created_at": "2026-09-12T21:00:00Z"
  }
}

// Sucesso (coleção paginada)
{
  "data": [...],
  "meta": {
    "current_page": 1,
    "last_page": 5,
    "per_page": 20,
    "total": 97
  }
}

// Erro de validação (422)
{
  "message": "The given data was invalid.",
  "errors": {
    "name": ["O campo nome é obrigatório."],
    "email": ["Este e-mail já está em uso."]
  }
}
```

#### Convenções de Endpoint

Os endpoints seguem o padrão RESTful com versionamento por prefixo:

```
Base URL: /api/v1

# Autenticação
POST   /auth/register
POST   /auth/login
POST   /auth/logout
GET    /auth/me

# Workspaces
GET    /workspaces
POST   /workspaces
GET    /workspaces/{workspace}
PUT    /workspaces/{workspace}
DELETE /workspaces/{workspace}

# Membros do Workspace
GET    /workspaces/{workspace}/members
POST   /workspaces/{workspace}/members
DELETE /workspaces/{workspace}/members/{member}

# Projetos (dentro de um workspace)
GET    /workspaces/{workspace}/projects
POST   /workspaces/{workspace}/projects
GET    /workspaces/{workspace}/projects/{project}
PUT    /workspaces/{workspace}/projects/{project}
DELETE /workspaces/{workspace}/projects/{project}

# Tarefas / Issues (dentro de um projeto)
GET    /projects/{project}/issues
POST   /projects/{project}/issues
GET    /issues/{issue}
PUT    /issues/{issue}
PATCH  /issues/{issue}/status         # Atualizar status (Kanban move)
PATCH  /issues/{issue}/assignee       # Atribuir responsável
DELETE /issues/{issue}

# Status (colunas do Kanban por projeto)
GET    /projects/{project}/statuses
POST   /projects/{project}/statuses
PUT    /statuses/{status}
DELETE /statuses/{status}
PATCH  /projects/{project}/statuses/reorder   # Reordenar colunas
```

#### Headers Padrão

```
Content-Type: application/json
Accept: application/json
Authorization: Bearer {token}          # Após login (Sanctum token)
X-Workspace-Id: {workspace_uuid}       # Contexto do workspace ativo
```

### 3.4 Fluxo de Autenticação

O Kora utiliza **Laravel Sanctum** com **tokens de API (Personal Access Tokens)**, que é o fluxo mais adequado para uma SPA servida em domínio/porta diferente do backend.

```mermaid
sequenceDiagram
    participant U as Usuário
    participant F as Frontend (React)
    participant B as Backend (Laravel)
    participant DB as MySQL

    U->>F: Preenche email e senha
    F->>B: POST /api/v1/auth/login {email, password}
    B->>DB: Verifica credenciais
    DB-->>B: Usuário válido
    B->>DB: Cria token (personal_access_tokens)
    DB-->>B: Token criado
    B-->>F: 200 {data: {user, token}}
    F->>F: Armazena token na memória (estado React)
    Note over F: Token é enviado no header<br/>Authorization: Bearer {token}<br/>em todas as requisições subsequentes
    F-->>U: Redireciona para Dashboard
```

**Detalhes importantes:**

- **Armazenamento do token**: O token é mantido em memória (variável de estado via Zustand/React Query) e pode ser persistido em `localStorage` para sobreviver a refreshes de página. Em um cenário de produção, `httpOnly cookies` seriam preferíveis por segurança, mas para o escopo de estudos, `localStorage` + token Bearer é aceitável e didático.
- **Logout**: `POST /api/v1/auth/logout` revoga o token no servidor. O frontend limpa o estado local.
- **Rota protegida**: O middleware `auth:sanctum` protege todas as rotas que exigem autenticação.
- **Verificação de sessão**: `GET /api/v1/auth/me` retorna o usuário autenticado ou `401`, permitindo ao frontend verificar se o token ainda é válido ao carregar a aplicação.

### 3.5 Modelo de Dados (Entidades Principais — MVP)

```mermaid
erDiagram
    users {
        uuid id PK
        string name
        string email UK
        string password
        timestamp created_at
        timestamp updated_at
    }

    workspaces {
        uuid id PK
        string name
        string slug UK
        uuid owner_id FK
        timestamp created_at
        timestamp updated_at
    }

    workspace_members {
        uuid id PK
        uuid workspace_id FK
        uuid user_id FK
        enum role "owner, admin, member"
        timestamp created_at
    }

    projects {
        uuid id PK
        uuid workspace_id FK
        string name
        string identifier "Ex: KOR, PRJ (prefixo de issues)"
        text description
        timestamp created_at
        timestamp updated_at
    }

    statuses {
        uuid id PK
        uuid project_id FK
        string name "Ex: A Fazer, Em Andamento, Concluído"
        string color "Hex color"
        int position "Ordem no board"
        timestamp created_at
    }

    issues {
        uuid id PK
        uuid project_id FK
        uuid status_id FK
        uuid assignee_id FK "nullable"
        uuid reporter_id FK
        string title
        text description "nullable"
        enum priority "none, low, medium, high, urgent"
        int order "Posição dentro da coluna"
        string identifier "Ex: KOR-42"
        timestamp created_at
        timestamp updated_at
    }

    users ||--o{ workspaces : "owns"
    users ||--o{ workspace_members : "belongs to"
    workspaces ||--o{ workspace_members : "has"
    workspaces ||--o{ projects : "contains"
    projects ||--o{ statuses : "has"
    projects ||--o{ issues : "contains"
    statuses ||--o{ issues : "groups"
    users ||--o{ issues : "assigned to"
    users ||--o{ issues : "reported by"
```

### 3.6 Estrutura do Docker Compose

O ambiente de desenvolvimento é composto por **4 containers**:

```yaml
# Visão conceitual do docker-compose.yml

services:
  # 1. PHP-FPM — Executa o código Laravel
  app:
    build: ./docker/php
    volumes:
      - ./backend:/var/www/html
    depends_on:
      - mysql
    networks:
      - kora-network

  # 2. Nginx — Reverse proxy, serve a API
  nginx:
    image: nginx:alpine
    ports:
      - "8000:80"
    volumes:
      - ./backend:/var/www/html
      - ./docker/nginx/default.conf:/etc/nginx/conf.d/default.conf
    depends_on:
      - app
    networks:
      - kora-network

  # 3. MySQL — Banco de dados
  mysql:
    image: mysql:8.4
    ports:
      - "3306:3306"
    environment:
      MYSQL_DATABASE: kora
      MYSQL_ROOT_PASSWORD: secret
      MYSQL_USER: kora_user
      MYSQL_PASSWORD: kora_pass
    volumes:
      - mysql-data:/var/lib/mysql
    networks:
      - kora-network

  # 4. Frontend — React dev server (Vite)
  frontend:
    image: node:22-alpine
    working_dir: /app
    command: pnpm dev --host 0.0.0.0
    ports:
      - "5173:5173"
    volumes:
      - ./frontend:/app
    depends_on:
      - nginx
    networks:
      - kora-network

volumes:
  mysql-data:

networks:
  kora-network:
    driver: bridge
```

**Por que essa estrutura?**

| Container | Responsabilidade |
|---|---|
| `app` | Roda o PHP-FPM. Processa requisições PHP do Laravel recebidas pelo Nginx. |
| `nginx` | Recebe requests HTTP na porta 8000 e encaminha para o PHP-FPM. Serve arquivos estáticos. |
| `mysql` | Banco de dados persistente. Volume nomeado garante que dados sobrevivem a `docker-compose down`. |
| `frontend` | Dev server do Vite com hot reload. Em produção, seria substituído por um build estático servido pelo Nginx. |

### 3.7 Fluxo de uma Requisição Completa

Para ilustrar como tudo se conecta, veja o fluxo de uma ação comum — **mover uma tarefa no Kanban Board**:

```
1. Usuário arrasta card "KOR-42" de "A Fazer" para "Em Andamento"
2. @dnd-kit detecta o drop e dispara callback onDragEnd
3. React atualiza estado local IMEDIATAMENTE (optimistic update)
4. TanStack Query envia: PATCH /api/v1/issues/KOR-42/status
   Body: { "status_id": "uuid-em-andamento", "order": 2 }
   Header: Authorization: Bearer {token}
5. Nginx recebe request na porta 8000 → encaminha para PHP-FPM
6. Laravel Sanctum valida o token → identifica o usuário
7. Policy verifica se o usuário tem permissão neste projeto
8. Controller chama o Service → atualiza status_id e order no MySQL
9. API retorna 200 { data: { issue atualizada } }
10. TanStack Query confirma o optimistic update (ou reverte se erro)
11. Usuário vê o card na nova coluna instantaneamente
```

---

> **Nota:** Este documento é vivo e será atualizado conforme o projeto evolui. Decisões de arquitetura devem ser registradas aqui como referência para consultas futuras.
