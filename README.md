# BookStore Manager CLI

Aplicação de linha de comando (CLI) para gerenciamento de uma pequena livraria, desenvolvida como Projeto Final Avaliativo do Módulo 01 da formação Backend Node.js.

## Descrição do projeto

O BookStore Manager CLI permite administrar autores, livros, clientes e empréstimos de uma livraria diretamente pelo terminal, utilizando o PostgreSQL como banco de dados para persistência das informações. O sistema também disponibiliza relatórios gerenciais obtidos por meio de consultas relacionais ao banco de dados.

## Objetivo

Consolidar os principais conhecimentos desenvolvidos ao longo do módulo, aplicando:

- Node.js e TypeScript no desenvolvimento back-end;
- Programação Orientada a Objetos (classes, interfaces, tipagem estática);
- Programação assíncrona com Promises e async/await;
- Arquitetura em camadas, separando responsabilidades entre Controllers, Services, Repositories, Models, Database e Utils;
- Modelagem de banco de dados relacional com PostgreSQL;
- Consultas SQL, incluindo JOIN, GROUP BY, ORDER BY, LIMIT e funções de agregação.

## Tecnologias utilizadas

- [Node.js](https://nodejs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [PostgreSQL](https://www.postgresql.org/)
- [pg](https://www.npmjs.com/package/pg) — driver de conexão com o PostgreSQL
- [dotenv](https://www.npmjs.com/package/dotenv) — variáveis de ambiente
- [readline-sync](https://www.npmjs.com/package/readline-sync) — leitura de entradas do usuário no terminal
- [ts-node-dev](https://www.npmjs.com/package/ts-node-dev) — execução em ambiente de desenvolvimento

## Requisitos para execução

Antes de instalar o projeto, é necessário ter na máquina:

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [PostgreSQL](https://www.postgresql.org/download/) (versão 14 ou superior), com o pgAdmin ou psql disponível
- [Git](https://git-scm.com/)

## Configuração do banco de dados

1. Crie um banco de dados chamado `bookstore_manager` no seu servidor PostgreSQL:
   ```sql
   CREATE DATABASE bookstore_manager;
   ```
2. Conectado dentro desse banco, execute o script disponível em `src/database/schema.sql`. Ele cria as tabelas `autores`, `livros`, `clientes` e `emprestimos`, já com os relacionamentos (chaves primárias e estrangeiras) configurados.

## Instalação

```bash
# Clone o repositório
git clone https://github.com/LucasdeSouzaPeixoto/bookstore-manager-cli.git

# Acesse a pasta do projeto
cd bookstore-manager-cli

# Instale as dependências
npm install

# Crie o arquivo de variáveis de ambiente a partir do modelo
cp .env.example .env
```

Depois, abra o arquivo `.env` e preencha com os dados reais do seu PostgreSQL local:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=sua_senha_aqui
DB_NAME=bookstore_manager
```

## Execução

```bash
# Modo desenvolvimento (recompila automaticamente ao salvar)
npm run dev

# Gerar a versão compilada (JavaScript) em /dist
npm run build

# Executar a versão já compilada
npm start
```

Se a conexão com o banco for bem-sucedida, a mensagem `Conectado ao PostgreSQL com sucesso!` aparece no terminal, seguida do menu principal da aplicação.

## Arquitetura do projeto

O projeto segue uma arquitetura organizada em camadas, com responsabilidades bem definidas:

| Camada | Responsabilidade |
|---|---|
| **Controllers** | Interação com o usuário via terminal: exibem menus, recebem entradas e chamam os Services. |
| **Services** | Regras de negócio da aplicação: validações, verificações de existência e coordenação das operações. |
| **Repositories** | Comunicação exclusiva com o PostgreSQL, executando os comandos SQL (INSERT, UPDATE, DELETE, SELECT). |
| **Models** | Classes e interfaces que representam as entidades do sistema (Autor, Livro, Cliente, Emprestimo). |
| **Database** | Configuração da conexão com o PostgreSQL e script de criação das tabelas. |
| **Menus** | Organização da navegação entre os módulos da aplicação. |

Fluxo padrão de uma funcionalidade:

```
Usuário → Menu → Controller → Service → Repository → PostgreSQL
```

## Funcionalidades implementadas

- **Autores**: cadastrar, listar, consultar por ID, atualizar e remover.
- **Livros**: cadastrar (com vínculo obrigatório a um autor existente), listar (com nome do autor via JOIN), consultar por ID, atualizar e remover.
- **Clientes**: cadastrar (com validação de e-mail e bloqueio de e-mail duplicado), listar, consultar por ID, atualizar e remover.
- **Empréstimos**: registrar empréstimo (validando existência de livro/cliente e disponibilidade de estoque), listar empréstimos (com dados de livro e cliente via JOIN) e registrar devolução (repondo o estoque automaticamente).
- **Relatórios**: livros disponíveis, livros emprestados, livros cadastrados por autor, quantidade de empréstimos por livro e clientes com empréstimos ativos — todos utilizando JOIN, GROUP BY, ORDER BY e funções de agregação.
- **Tratamento de erros**: validações de autor/livro/cliente/empréstimo inexistente, e-mail duplicado, livro sem disponibilidade e devolução repetida, todas exibindo mensagens claras sem interromper a aplicação.

## Estrutura de pastas

```
bookstore-manager-cli/
├── src/
│   ├── main.ts                 # ponto de entrada da aplicação
│   ├── controllers/            # camada de apresentação (interação via terminal)
│   ├── services/                # regras de negócio
│   ├── repositories/             # acesso ao banco de dados (SQL)
│   ├── models/                    # classes e interfaces das entidades
│   ├── database/
│   │   ├── connection.ts           # conexão com o PostgreSQL
│   │   └── schema.sql                # script de criação do banco
│   └── menus/                          # navegação entre os módulos
├── package.json
├── tsconfig.json
├── .env.example
├── .gitignore
└── README.md
```

## Exemplos de utilização

Ao iniciar a aplicação (`npm run dev`), o menu principal é exibido:

```
===== BOOKSTORE MANAGER CLI =====
1 - Autores
2 - Livros
3 - Clientes
4 - Empréstimos
5 - Relatórios
0 - Encerrar aplicação
Escolha uma opção:
```

Exemplo de fluxo de uso — registrar um empréstimo:

1. Cadastre um autor (menu Autores → opção 1).
2. Cadastre um livro vinculado a esse autor (menu Livros → opção 1).
3. Cadastre um cliente (menu Clientes → opção 1).
4. No menu Empréstimos, escolha "Registrar empréstimo" e informe o ID do livro e do cliente.
5. Consulte o menu Relatórios → "Livros emprestados" para ver o empréstimo refletido no relatório.

## Integrantes da equipe

- Lucas de Souza Peixoto (projeto individual)

## Link do Kanban

[GitHub Projects — BookStore Manager CLI](https://github.com/users/LucasdeSouzaPeixoto/projects/3)
