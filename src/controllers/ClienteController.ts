import readlineSync from "readline-sync";
import { ClienteService } from "../services/ClienteService";

export class ClienteController {
    private clienteService: ClienteService;

    constructor() {
        this.clienteService = new ClienteService();
    }

    async cadastrar(): Promise<void> {
        try {
            const nome = readlineSync.question("Nome do cliente: ");
            const email = readlineSync.question("E-mail do cliente: ");

            const cliente = await this.clienteService.cadastrar(nome, email);
            console.log("Cliente cadastrado com sucesso:", cliente);
        } catch (erro) {
            this.tratarErro(erro);
        }
    }

    async listar(): Promise<void> {
        try {
            const clientes = await this.clienteService.listar();

            if (clientes.length === 0) {
                console.log("Nenhum cliente cadastrado ainda.");
                return;
            }

            console.table(clientes);
        } catch (erro) {
            this.tratarErro(erro);
        }
    }

    async buscarPorId(): Promise<void> {
        try {
            const id = Number(readlineSync.question("ID do cliente: "));
            const cliente = await this.clienteService.buscarPorId(id);
            console.table([cliente]);
        } catch (erro) {
            this.tratarErro(erro);
        }
    }

    async atualizar(): Promise<void> {
        try {
            const id = Number(readlineSync.question("ID do cliente a atualizar: "));
            const nome = readlineSync.question("Novo nome: ");
            const email = readlineSync.question("Novo e-mail: ");

            const cliente = await this.clienteService.atualizar(id, nome, email);
            console.log("Cliente atualizado com sucesso:", cliente);
        } catch (erro) {
            this.tratarErro(erro);
        }
    }

    async remover(): Promise<void> {
        try {
            const id = Number(readlineSync.question("ID do cliente a remover: "));
            await this.clienteService.remover(id);
            console.log("Cliente removido com sucesso.");
        } catch (erro) {
            this.tratarErro(erro);
        }
    }

    private tratarErro(erro: unknown): void {
        if (erro instanceof Error) {
            console.log("Erro:", erro.message);
        } else {
            console.log("Ocorreu um erro inesperado.");
        }
    }
}
