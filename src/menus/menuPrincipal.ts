import readlineSync from "readline-sync";
import { AutorController } from "../controllers/AutorController";
import { LivroController } from "../controllers/LivroController";
import { ClienteController } from "../controllers/ClienteController";
import { EmprestimoController } from "../controllers/EmprestimoController";
import { RelatorioController } from "../controllers/RelatorioController";

const autorController = new AutorController();
const livroController = new LivroController();
const clienteController = new ClienteController();
const emprestimoController = new EmprestimoController();
const relatorioController = new RelatorioController();

async function menuAutores(): Promise<void> {
    let voltar = false;

    while (!voltar) {
        console.log("\n--- MENU AUTORES ---");
        console.log("1 - Cadastrar autor");
        console.log("2 - Listar autores");
        console.log("3 - Buscar autor por ID");
        console.log("4 - Atualizar autor");
        console.log("5 - Remover autor");
        console.log("0 - Voltar ao menu principal");

        const opcao = readlineSync.question("Escolha uma opção: ");

        switch (opcao) {
            case "1":
                await autorController.cadastrar();
                break;
            case "2":
                await autorController.listar();
                break;
            case "3":
                await autorController.buscarPorId();
                break;
            case "4":
                await autorController.atualizar();
                break;
            case "5":
                await autorController.remover();
                break;
            case "0":
                voltar = true;
                break;
            default:
                console.log("Opção inválida. Tente novamente.");
        }
    }
}

async function menuLivros(): Promise<void> {
    let voltar = false;

    while (!voltar) {
        console.log("\n--- MENU LIVROS ---");
        console.log("1 - Cadastrar livro");
        console.log("2 - Listar livros");
        console.log("3 - Buscar livro por ID");
        console.log("4 - Atualizar livro");
        console.log("5 - Remover livro");
        console.log("0 - Voltar ao menu principal");

        const opcao = readlineSync.question("Escolha uma opção: ");

        switch (opcao) {
            case "1":
                await livroController.cadastrar();
                break;
            case "2":
                await livroController.listar();
                break;
            case "3":
                await livroController.buscarPorId();
                break;
            case "4":
                await livroController.atualizar();
                break;
            case "5":
                await livroController.remover();
                break;
            case "0":
                voltar = true;
                break;
            default:
                console.log("Opção inválida. Tente novamente.");
        }
    }
}

async function menuClientes(): Promise<void> {
    let voltar = false;

    while (!voltar) {
        console.log("\n--- MENU CLIENTES ---");
        console.log("1 - Cadastrar cliente");
        console.log("2 - Listar clientes");
        console.log("3 - Buscar cliente por ID");
        console.log("4 - Atualizar cliente");
        console.log("5 - Remover cliente");
        console.log("0 - Voltar ao menu principal");

        const opcao = readlineSync.question("Escolha uma opção: ");

        switch (opcao) {
            case "1":
                await clienteController.cadastrar();
                break;
            case "2":
                await clienteController.listar();
                break;
            case "3":
                await clienteController.buscarPorId();
                break;
            case "4":
                await clienteController.atualizar();
                break;
            case "5":
                await clienteController.remover();
                break;
            case "0":
                voltar = true;
                break;
            default:
                console.log("Opção inválida. Tente novamente.");
        }
    }
}

async function menuEmprestimos(): Promise<void> {
    let voltar = false;

    while (!voltar) {
        console.log("\n--- MENU EMPRÉSTIMOS ---");
        console.log("1 - Registrar empréstimo");
        console.log("2 - Listar empréstimos");
        console.log("3 - Registrar devolução");
        console.log("0 - Voltar ao menu principal");

        const opcao = readlineSync.question("Escolha uma opção: ");

        switch (opcao) {
            case "1":
                await emprestimoController.registrar();
                break;
            case "2":
                await emprestimoController.listar();
                break;
            case "3":
                await emprestimoController.registrarDevolucao();
                break;
            case "0":
                voltar = true;
                break;
            default:
                console.log("Opção inválida. Tente novamente.");
        }
    }
}

async function menuRelatorios(): Promise<void> {
    let voltar = false;

    while (!voltar) {
        console.log("\n--- MENU RELATÓRIOS ---");
        console.log("1 - Livros disponíveis");
        console.log("2 - Livros emprestados");
        console.log("3 - Livros cadastrados por autor");
        console.log("4 - Quantidade de empréstimos por livro");
        console.log("5 - Clientes com empréstimos ativos");
        console.log("0 - Voltar ao menu principal");

        const opcao = readlineSync.question("Escolha uma opção: ");

        switch (opcao) {
            case "1":
                await relatorioController.exibirLivrosDisponiveis();
                break;
            case "2":
                await relatorioController.exibirLivrosEmprestados();
                break;
            case "3":
                await relatorioController.exibirLivrosPorAutor();
                break;
            case "4":
                await relatorioController.exibirEmprestimosPorLivro();
                break;
            case "5":
                await relatorioController.exibirClientesComEmprestimosAtivos();
                break;
            case "0":
                voltar = true;
                break;
            default:
                console.log("Opção inválida. Tente novamente.");
        }
    }
}

export async function iniciarMenuPrincipal(): Promise<void> {
    let encerrar = false;

    while (!encerrar) {
        console.log("\n===== BOOKSTORE MANAGER CLI =====");
        console.log("1 - Autores");
        console.log("2 - Livros");
        console.log("3 - Clientes");
        console.log("4 - Empréstimos");
        console.log("5 - Relatórios");
        console.log("0 - Encerrar aplicação");

        const opcao = readlineSync.question("Escolha uma opção: ");

        switch (opcao) {
            case "1":
                await menuAutores();
                break;
            case "2":
                await menuLivros();
                break;
            case "3":
                await menuClientes();
                break;
            case "4":
                await menuEmprestimos();
                break;
            case "5":
                await menuRelatorios();
                break;
            case "0":
                encerrar = true;
                console.log("Encerrando a aplicação...");
                break;
            default:
                console.log("Opção inválida. Tente novamente.");
        }
    }
}
