import readlineSync from "readline-sync";
import { EmprestimoService } from "../services/EmprestimoService";

export class EmprestimoController {
    private emprestimoService: EmprestimoService;

    constructor() {
        this.emprestimoService = new EmprestimoService();
    }

    async registrar(): Promise<void> {
        try {
            const livroId = Number(readlineSync.question("ID do livro a emprestar: "));
            const clienteId = Number(readlineSync.question("ID do cliente: "));

            const emprestimo = await this.emprestimoService.registrarEmprestimo(livroId, clienteId);
            console.log("Empréstimo registrado com sucesso:", emprestimo);
        } catch (erro) {
            this.tratarErro(erro);
        }
    }

    async listar(): Promise<void> {
        try {
            const emprestimos = await this.emprestimoService.listar();

            if (emprestimos.length === 0) {
                console.log("Nenhum empréstimo registrado ainda.");
                return;
            }

            console.table(emprestimos);
        } catch (erro) {
            this.tratarErro(erro);
        }
    }

    async registrarDevolucao(): Promise<void> {
        try {
            const id = Number(readlineSync.question("ID do empréstimo a devolver: "));
            const emprestimo = await this.emprestimoService.registrarDevolucao(id);
            console.log("Devolução registrada com sucesso:", emprestimo);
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
