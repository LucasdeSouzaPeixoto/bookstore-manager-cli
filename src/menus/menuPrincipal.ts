import readlineSync from "readline-sync";
import { AutorController } from "../controllers/AutorController";
import { LivroController } from "../controllers/LivroController";

const autorController = new AutorController();
const livroController = new LivroController();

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

export async function iniciarMenuPrincipal(): Promise<void> {
    let encerrar = false;

    while (!encerrar) {
        console.log("\n===== BOOKSTORE MANAGER CLI =====");
        console.log("1 - Autores");
        console.log("2 - Livros");
        console.log("3 - Clientes         (em construção)");
        console.log("4 - Empréstimos      (em construção)");
        console.log("5 - Relatórios       (em construção)");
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
            case "4":
            case "5":
                console.log("Módulo ainda não implementado.");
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
