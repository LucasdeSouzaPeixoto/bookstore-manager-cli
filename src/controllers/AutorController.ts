import readlineSync from "readline-sync";
import { AutorService } from "../services/AutorService";

export class AutorController {
    private autorService: AutorService;

    constructor() {
        this.autorService = new AutorService();
    }

    async cadastrar(): Promise<void> {
        try {
            const nome = readlineSync.question("Nome do autor: ");
            const nacionalidade = readlineSync.question("Nacionalidade (opcional): ");

            const autor = await this.autorService.cadastrar(nome, nacionalidade || undefined);
            console.log("Autor cadastrado com sucesso:", autor);
        } catch (erro) {
            this.tratarErro(erro);
        }
    }

    async listar(): Promise<void> {
        try {
            const autores = await this.autorService.listar();

            if (autores.length === 0) {
                console.log("Nenhum autor cadastrado ainda.");
                return;
            }

            console.table(autores);
        } catch (erro) {
            this.tratarErro(erro);
        }
    }

    async buscarPorId(): Promise<void> {
        try {
            const id = Number(readlineSync.question("ID do autor: "));
            const autor = await this.autorService.buscarPorId(id);
            console.table([autor]);
        } catch (erro) {
            this.tratarErro(erro);
        }
    }

    async atualizar(): Promise<void> {
        try {
            const id = Number(readlineSync.question("ID do autor a atualizar: "));
            const nome = readlineSync.question("Novo nome: ");
            const nacionalidade = readlineSync.question("Nova nacionalidade (opcional): ");

            const autor = await this.autorService.atualizar(id, nome, nacionalidade || undefined);
            console.log("Autor atualizado com sucesso:", autor);
        } catch (erro) {
            this.tratarErro(erro);
        }
    }

    async remover(): Promise<void> {
        try {
            const id = Number(readlineSync.question("ID do autor a remover: "));
            await this.autorService.remover(id);
            console.log("Autor removido com sucesso.");
        } catch (erro) {
            this.tratarErro(erro);
        }
    }

    // RF13/RF15: mensagem clara ao usuário, sem quebrar a aplicação.
    private tratarErro(erro: unknown): void {
        if (erro instanceof Error) {
            console.log("Erro:", erro.message);
        } else {
            console.log("Ocorreu um erro inesperado.");
        }
    }
}
