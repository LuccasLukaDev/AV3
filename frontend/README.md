# ✈️ AeroCode

Sistema web de gestão da produção de aeronaves — do cadastro inicial à entrega final.

---

## 📋 Sobre

AeroCode é uma aplicação desenvolvida em **React + TypeScript** para gerenciar o ciclo completo de produção de aeronaves, incluindo controle de etapas, peças, testes, funcionários e geração de relatórios.

---

## 🚀 Tecnologias

**Frontend**
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [React Router DOM](https://reactrouter.com/)
- [Vite](https://vitejs.dev/)

**Backend**
- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [Prisma ORM](https://www.prisma.io/)
- [MySQL](https://www.mysql.com/)

---

## ⚙️ Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [Node.js v20+](https://nodejs.org/)
- [MySQL 8+](https://dev.mysql.com/downloads/mysql/)

---

## 🗄️ 1. Configurar o banco de dados

### Criar o banco no MySQL

Abra o terminal do MySQL (ou um cliente como DBeaver/MySQL Workbench) e execute:

```sql
CREATE DATABASE aerocode;
```

> O nome pode ser diferente, mas lembre de usar o mesmo no `.env`.

---

## 🔧 2. Configurar o Backend

### Acessar a pasta

```bash
cd backend
```

### Instalar dependências

```bash
npm install
```

### Criar o arquivo `.env`

Crie um arquivo chamado `.env` dentro da pasta `backend/` com o seguinte conteúdo:

```env
DATABASE_URL="mysql://USUARIO:SENHA@localhost:3306/aerocode"
PORT=3333
```

Substitua `USUARIO` e `SENHA` pelas suas credenciais do MySQL. Exemplo real:

```env
DATABASE_URL="mysql://root:minhasenha@localhost:3306/aerocode"
PORT=3333
```

### Criar as tabelas no banco

```bash
npm run db:push
```

> Esse comando lê o `schema.prisma` e cria todas as tabelas automaticamente.

### Popular o banco com dados iniciais (seed)

```bash
npm run db:seed
```

> Isso cria o usuário admin padrão e alguns registros de exemplo.

### Rodar o backend em desenvolvimento

```bash
npm run dev
```

> O servidor vai iniciar em `http://localhost:3333`

---

## 💻 3. Configurar o Frontend

Abra um **novo terminal** e acesse a pasta do frontend:

```bash
cd frontend
```

### Instalar dependências

```bash
npm install
```

### Rodar em desenvolvimento

```bash
npm run dev
```

> O frontend vai iniciar em `http://localhost:5173`

---

## ✅ Ordem de inicialização

Sempre suba os serviços nessa ordem:

```
1. MySQL (já rodando como serviço)
2. npm run dev  →  dentro de /backend
3. npm run dev  →  dentro de /frontend
```

---

## 🗂️ Estrutura de Rotas

| Rota | Descrição |
|------|-----------|
| `/aeronaves` | Listagem e detalhe de aeronaves |
| `/etapas` | Listagem e controle de etapas |
| `/pecas` | Listagem e edição de peças |
| `/funcionarios` | Listagem e edição de funcionários |
| `/testes` | Listagem e edição de testes |
| `/relatorio` | Relatório de qualidade da aplicação |

---

## 🔐 Níveis de Acesso

| Nível | Acesso |
|-------|--------|
| **ADM** | Todas as rotas |
| **ENGENHEIRO** | Peças, Etapas e Testes |
| **OPERADOR** | Apenas Peças |

---

## 👨‍💻 Usuário Admin

Usuário admin já vem cadastrado para primeiro acesso:

- **Login:** `dean`
- **Senha:** `123`

---

## 📦 Entidades

### ✈️ Aeronave
- ID único sequencial (`A001`, `A002`...)
- Associação de peças, etapas e testes
- Geração de relatório `.txt`

### 🔧 Peça
- ID único sequencial (`P001`, `P002`...)
- Status: `EM_PRODUCAO` · `EM_TRANSPORTE` · `PRONTA`
- Só pode pertencer a uma aeronave por vez

### 📅 Etapa
- Progressão de status controlada: `PENDENTE → ANDAMENTO → CONCLUÍDA`
- Não pode concluir se houver etapa anterior ainda em andamento
- Associação de funcionários responsáveis

### 🧪 Teste
- Tipos: `ELETRICO` · `HIDRAULICO` · `AERODINAMICO`
- Resultado: `APROVADO` · `REPROVADO`
- Vinculado a uma aeronave específica

### 👤 Funcionário
- Autenticação com username e senha
- Nível de permissão: `ADM` · `ENGENHEIRO` · `OPERADOR`
- Username único por sistema

---

## 📏 Regras de Negócio

- IDs gerados automaticamente em sequência crescente
- Usernames de funcionários não podem se repetir
- Peças, etapas e testes só podem estar associados a uma aeronave por vez
- Etapas seguem progressão linear sem possibilidade de regressão de status
- Senha de funcionário oculta por padrão com toggle de visualização

---

## 🖥️ Compatibilidade

- Windows 10 ou superior
- Linux Ubuntu 24.04.03 ou superior
- Distribuições Linux derivadas do Ubuntu

---

## ❓ Problemas comuns

**Erro de conexão com o banco**
> Verifique se o MySQL está rodando e se as credenciais no `.env` estão corretas.

**Porta 3333 já em uso**
> Troque o valor de `PORT` no `.env` do backend e atualize a URL base no `api.ts` do frontend.

**Tabelas não criadas**
> Rode `npm run db:push` dentro da pasta `backend/` com o banco já criado e o `.env` configurado.

---

## 📄 Licença

Este projeto foi desenvolvido como parte de uma atividade acadêmica — AV3 · 2026.