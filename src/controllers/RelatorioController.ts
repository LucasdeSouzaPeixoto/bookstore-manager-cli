import { RelatorioService } from "../services/RelatorioService";

export class RelatorioController {
    private relatorioService: RelatorioService;

    constructor() {
        this.relatorioService = new RelatorioService();
    }

    async exibirLivrosDisponiveis(): Promise<void> {
        await this.exibir("Livros disponíveis", () => this.relatorioService.livrosDisponiveis());
    }

    async exibirLivrosEmprestados(): Promise<void> {
        await this.exibir("Livros emprestados (ativos)", () => this.relatorioService.livrosEmprestados());
    }

    async exibirLivrosPorAutor(): Promise<void> {
        await this.exibir("Livros cadastrados por autor", () => this.relatorioService.livrosCadastradosPorAutor());
    }

    async exibirEmprestimosPorLivro(): Promise<void> {
        await this.exibir("Quantidade de empréstimos por livro (top 10)", () => this.relatorioService.quantidadeEmprestimosPorLivro());
    }

    async exibirClientesComEmprestimosAtivos(): Promise<void> {
        await this.exibir("Clientes com empréstimos ativos", () => this.relatorioService.clientesComEmprestimosAtivos());
    }

    // Função auxiliar genérica: evita repetir o mesmo try/catch e console.table
    // em cada um dos 5 métodos acima (RF20 - evitar duplicação de código).
    private async exibir(titulo: string, consulta: () => Promise<any[]>): Promise<void> {
        try {
            console.log(`\n=== ${titulo} ===`);
            const dados = await consulta();

            if (dados.length === 0) {
                console.log("Nenhum dado encontrado para este relatório.");
                return;
            }

            console.table(dados);
        } catch (erro) {
            if (erro instanceof Error) {
                console.log("Erro ao gerar relatório:", erro.message);
            } else {
                console.log("Ocorreu um erro inesperado ao gerar o relatório.");
            }
        }
    }
}
